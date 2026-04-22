import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import * as db from "./db";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

// Client-only procedure
const clientProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user.role !== 'client' && ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Client access required' });
  }
  
  const client = await db.getClientByUserId(ctx.user.id);
  if (!client && ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'NOT_FOUND', message: 'Client profile not found' });
  }
  
  return next({ ctx: { ...ctx, client } });
});

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Client management
  clients: router({
    // Create new client profile
    create: protectedProcedure
      .input(z.object({
        businessName: z.string(),
        subdomain: z.string(),
        planType: z.enum(['basic', 'plus']),
        billingCycle: z.enum(['monthly', 'annual']),
      }))
      .mutation(async ({ ctx, input }) => {
        // Check if client already exists
        const existing = await db.getClientByUserId(ctx.user.id);
        if (existing) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Client profile already exists' });
        }

        // Check if subdomain is taken
        const subdomainTaken = await db.getClientBySubdomain(input.subdomain);
        if (subdomainTaken) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Subdomain already taken' });
        }

        await db.createClient({
          userId: ctx.user.id,
          businessName: input.businessName,
          subdomain: input.subdomain,
          planType: input.planType,
          billingCycle: input.billingCycle,
          status: 'pending',
        });

        return { success: true };
      }),

    // Get current client profile
    me: protectedProcedure.query(async ({ ctx }) => {
      const client = await db.getClientByUserId(ctx.user.id);
      return client || null;
    }),

    // Get client by subdomain (public)
    getBySubdomain: publicProcedure
      .input(z.object({ subdomain: z.string() }))
      .query(async ({ input }) => {
        return await db.getClientBySubdomain(input.subdomain);
      }),

    // Get all clients (admin only)
    list: adminProcedure.query(async () => {
      return await db.getAllClients();
    }),

    // Update client
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          status: z.enum(['active', 'cancelled', 'suspended', 'pending']).optional(),
          planType: z.enum(['basic', 'plus']).optional(),
          billingCycle: z.enum(['monthly', 'annual']).optional(),
          stripeCustomerId: z.string().optional(),
          stripeSubscriptionId: z.string().optional(),
        }),
      }))
      .mutation(async ({ input }) => {
        await db.updateClient(input.id, input.data);
        return { success: true };
      }),
  }),

  // Website management
  websites: router({
    // Create website
    create: clientProcedure
      .input(z.object({
        templateId: z.number().min(1).max(3),
        businessName: z.string(),
        businessDescription: z.string().optional(),
        industry: z.string().optional(),
        tagline: z.string().optional(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        address: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        zip: z.string().optional(),
        country: z.string().optional(),
        businessHours: z.any().optional(),
        facebookUrl: z.string().optional(),
        instagramUrl: z.string().optional(),
        twitterUrl: z.string().optional(),
        linkedinUrl: z.string().optional(),
        ctaText: z.string().optional(),
        ctaButtonText: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.client) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Client profile required' });
        }

        await db.createWebsite({
          clientId: ctx.client.id,
          ...input,
          status: 'published',
        });

        return { success: true };
      }),

    // Get current user's website
    me: protectedProcedure.query(async ({ ctx }) => {
      const client = await db.getClientByUserId(ctx.user.id);
      if (!client) return null;
      const website = await db.getWebsiteByClientId(client.id);
      if (!website) return null;
      return { ...website, subdomain: client.subdomain };
    }),

    // Get website by client ID
    getByClientId: adminProcedure
      .input(z.object({ clientId: z.number() }))
      .query(async ({ input }) => {
        return await db.getWebsiteByClientId(input.clientId);
      }),
    
    // Get website by ID
    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getWebsiteById(input.id);
      }),

    // Get website by subdomain (public)
    getBySubdomain: publicProcedure
      .input(z.object({ subdomain: z.string() }))
      .query(async ({ input }) => {
        const client = await db.getClientBySubdomain(input.subdomain);
        if (!client) return null;

        const website = await db.getWebsiteByClientId(client.id);
        if (!website || website.status !== 'published') return null;

        const images = await db.getWebsiteImages(website.id);
        return { ...website, images };
      }),

    // Get pending websites (admin only)
    pending: adminProcedure.query(async () => {
      return await db.getWebsitesByStatus('pending_approval');
    }),

    // Get all websites (admin only)
    list: adminProcedure.query(async () => {
      return await db.getAllWebsites();
    }),

    // Update website
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          templateId: z.number().min(1).max(3).optional(),
          businessName: z.string().optional(),
          businessDescription: z.string().optional(),
          valueStory: z.string().optional(),
          industry: z.string().optional(),
          tagline: z.string().optional(),
          email: z.string().optional(),
          phone: z.string().optional(),
          address: z.string().optional(),
          city: z.string().optional(),
          state: z.string().optional(),
          zip: z.string().optional(),
          country: z.string().optional(),
          businessHours: z.any().optional(),
          facebookUrl: z.string().optional(),
          instagramUrl: z.string().optional(),
          twitterUrl: z.string().optional(),
          linkedinUrl: z.string().optional(),
          youtubeUrl: z.string().optional(),
          tiktokUrl: z.string().optional(),
          otherSocialMedia: z.any().optional(),
          ctaText: z.string().optional(),
          ctaButtonText: z.string().optional(),
          primaryColor: z.string().optional(),
          secondaryColor: z.string().optional(),
          backgroundColor: z.string().optional(),
          fontFamily: z.string().optional(),
          metaTitle: z.string().optional(),
          metaDescription: z.string().optional(),
          customTrackingCode: z.string().optional(),
          contactFormEmail: z.string().optional(),
          instagramHandle: z.string().optional(),
          reviewWidgetCode: z.string().optional(),
          googleAnalyticsId: z.string().optional(),
        }),
      }))
      .mutation(async ({ input }) => {
        await db.updateWebsite(input.id, input.data);
        return { success: true };
      }),

    // Approve website (admin only)
    approve: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.updateWebsite(input.id, {
          status: 'published',
          publishedAt: new Date(),
        });
        return { success: true };
      }),

    // Reject website (admin only)
    reject: adminProcedure
      .input(z.object({ id: z.number(), reason: z.string().optional() }))
      .mutation(async ({ input }) => {
        await db.updateWebsite(input.id, {
          status: 'draft',
        });
        // TODO: Send notification to client with reason
        return { success: true };
      }),
  }),

  // File uploads
  uploads: router({    
    // Upload image with optimization
    uploadImage: protectedProcedure
      .input(z.object({
        fileData: z.string(), // base64 encoded
        fileName: z.string(),
        imageType: z.enum(['logo', 'hero', 'gallery']),
      }))
      .mutation(async ({ ctx, input }) => {
        const { uploadAndOptimizeImage } = await import('./fileUpload');
        
        // Decode base64
        const fileBuffer = Buffer.from(input.fileData, 'base64');
        
        // Upload and optimize
        const result = await uploadAndOptimizeImage({
          fileBuffer,
          fileName: input.fileName,
          userId: ctx.user.id,
          imageType: input.imageType,
        });
        
        return result;
      }),
  }),

  // Website images
  images: router({
    // Upload image
    create: protectedProcedure
      .input(z.object({
        websiteId: z.number(),
        imageType: z.enum(['logo', 'hero', 'gallery']),
        fileUrl: z.string(),
        fileName: z.string(),
        fileSize: z.number(),
        displayOrder: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.createWebsiteImage(input);
        return { success: true };
      }),

    // Get images for website
    list: publicProcedure
      .input(z.object({ websiteId: z.number() }))
      .query(async ({ input }) => {
        return await db.getWebsiteImages(input.websiteId);
      }),

    // Delete image
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteWebsiteImage(input.id);
        return { success: true };
      }),
  }),

  // Support tickets
  support: router({
    // Create ticket
    create: clientProcedure
      .input(z.object({
        subject: z.string(),
        description: z.string(),
        priority: z.enum(['low', 'normal', 'high']).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.client) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Client profile required' });
        }

        await db.createSupportTicket({
          clientId: ctx.client.id,
          subject: input.subject,
          description: input.description,
          priority: input.priority || 'normal',
          status: 'open',
        });

        return { success: true };
      }),

    // Get client's tickets
    myTickets: clientProcedure.query(async ({ ctx }) => {
      if (!ctx.client) return [];
      return await db.getSupportTicketsByClientId(ctx.client.id);
    }),

    // Get all tickets (admin only)
    list: adminProcedure.query(async () => {
      return await db.getAllSupportTickets();
    }),

    // Get ticket by ID
    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getSupportTicketById(input.id);
      }),

    // Update ticket status
    updateStatus: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['open', 'in_progress', 'resolved', 'closed']),
      }))
      .mutation(async ({ input }) => {
        const updateData: any = { status: input.status };
        if (input.status === 'resolved' || input.status === 'closed') {
          updateData.resolvedAt = new Date();
        }
        await db.updateSupportTicket(input.id, updateData);
        return { success: true };
      }),

    // Add message to ticket
    addMessage: protectedProcedure
      .input(z.object({
        ticketId: z.number(),
        message: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        const isAdmin = ctx.user.role === 'admin';
        
        await db.createTicketMessage({
          ticketId: input.ticketId,
          userId: ctx.user.id,
          message: input.message,
          isAdmin,
        });

        return { success: true };
      }),

    // Get ticket messages
    getMessages: protectedProcedure
      .input(z.object({ ticketId: z.number() }))
      .query(async ({ input }) => {
        return await db.getTicketMessages(input.ticketId);
      }),
  }),

  // Payments
  payments: router({
    // Create payment record
    create: protectedProcedure
      .input(z.object({
        clientId: z.number(),
        amount: z.number(),
        paymentType: z.enum(['setup_fee', 'monthly', 'annual']),
        stripePaymentIntentId: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.createPayment({
          ...input,
          status: 'pending',
        });

        return { success: true };
      }),

    // Get client's payments
    myPayments: clientProcedure.query(async ({ ctx }) => {
      if (!ctx.client) return [];
      return await db.getPaymentsByClientId(ctx.client.id);
    }),

    // Update payment status
    updateStatus: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['pending', 'succeeded', 'failed']),
        invoiceUrl: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.updatePayment(input.id, {
          status: input.status,
          invoiceUrl: input.invoiceUrl,
        });
        return { success: true };
      }),
  }),

  // Analytics
  analytics: router({
    // Track page view
    trackView: publicProcedure
      .input(z.object({
        websiteId: z.number(),
      }))
      .mutation(async ({ input }) => {
        await db.createOrUpdateAnalytics({
          websiteId: input.websiteId,
          date: new Date(),
          pageViews: 1,
          uniqueVisitors: 0, // TODO: Track unique visitors with cookies/IP
          ctaClicks: 0,
        });
        return { success: true };
      }),

    // Get analytics by website ID
    getByWebsiteId: publicProcedure
      .input(z.object({
        websiteId: z.number(),
      }))
      .query(async ({ input }) => {
        return await db.getAnalyticsByWebsiteId(input.websiteId);
      }),

    // Get website analytics
    getWebsiteStats: protectedProcedure
      .input(z.object({
        websiteId: z.number(),
        days: z.number().optional(),
      }))
      .query(async ({ input }) => {
        return await db.getWebsiteAnalytics(input.websiteId, input.days || 30);
      }),
  }),

  // Onboarding
  onboarding: router({
    // Save onboarding responses
    save: clientProcedure
      .input(z.object({
        responses: z.any(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.client) {
          throw new TRPCError({ code: 'BAD_REQUEST', message: 'Client profile required' });
        }

        await db.createOnboardingResponse({
          clientId: ctx.client.id,
          responses: input.responses,
          completedAt: new Date(),
        });

        return { success: true };
      }),

    // Get onboarding responses
    get: clientProcedure.query(async ({ ctx }) => {
      if (!ctx.client) return null;
      return await db.getOnboardingResponseByClientId(ctx.client.id);
    }),
  }),

  // Contact form submissions
  contact: router({
    // Submit contact form (public)
    submit: publicProcedure
      .input(z.object({
        websiteId: z.number(),
        name: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
        message: z.string(),
      }))
      .mutation(async ({ input }) => {
        // Store contact submission in database
        await db.createContactSubmission(input);
        
        // TODO: Send email notification to website owner
        // const website = await db.getWebsiteById(input.websiteId);
        // Send email to website.email with contact details
        
        return { success: true };
      }),
  }),

  // Admin
  admin: router({
    // Get all clients
    getAllClients: adminProcedure.query(async () => {
      return await db.getAllClients();
    }),
    
    // Update client subscription
    updateClient: adminProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          planType: z.enum(["basic", "plus"]).optional(),
          billingCycle: z.enum(["monthly", "annual"]).optional(),
          status: z.enum(["active", "cancelled", "suspended", "pending"]).optional(),
        }),
      }))
      .mutation(async ({ input }) => {
        await db.updateClient(input.id, input.data as any);
        return { success: true };
      }),
    
    // Get dashboard stats
    getStats: adminProcedure.query(async () => {
      const [totalClients, activeWebsites, recentClients, allClients] = await Promise.all([
        db.getTotalClientsCount(),
        db.getActiveWebsitesCount(),
        db.getRecentClients(5),
        db.getAllClients(),
      ]);
      
      const basicPlanCount = allClients.filter((c: any) => c.planType === 'basic').length;
      const plusPlanCount = allClients.filter((c: any) => c.planType === 'plus').length;
      const monthlyRevenue = (basicPlanCount * 18.25) + (plusPlanCount * 30.50);
      const pendingApprovals = await db.getPendingWebsitesCount();
      
      return {
        totalClients,
        activeWebsites,
        monthlyRevenue: monthlyRevenue.toFixed(2),
        pendingApprovals,
        basicPlanCount,
        plusPlanCount,
        recentClients,
      };
    }),

    // Get setting
    getSetting: adminProcedure
      .input(z.object({ key: z.string() }))
      .query(async ({ input }) => {
        return await db.getAdminSetting(input.key);
      }),

    // Set setting
    setSetting: adminProcedure
      .input(z.object({
        key: z.string(),
        value: z.string(),
      }))
      .mutation(async ({ input }) => {
        await db.setAdminSetting(input.key, input.value);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;

