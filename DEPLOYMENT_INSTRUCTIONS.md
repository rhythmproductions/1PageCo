# 1PageCo Platform - Manus Deployment Instructions

## How to Deploy to Manus

Your 1PageCo platform is ready to deploy! Follow these steps to get your clean `manus.space` URL with OAuth automatically configured.

### Step 1: Start a New Manus Task

1. Go to [manus.im](https://manus.im)
2. Start a new task/chat
3. Upload the project ZIP file (I'll create this for you)

### Step 2: Deploy the Application

In the new Manus chat, use this prompt:

```
Please deploy this web application to Manus. It's a full-stack Node.js app with:
- Express backend with tRPC
- React frontend with Vite
- MySQL database
- File storage for images

The project already has vite-plugin-manus-runtime configured.

Please:
1. Set up the MySQL database
2. Run the database migrations (pnpm db:push)
3. Seed the discount code (pnpm exec tsx seed-discount.ts)
4. Build and deploy the application
5. Give me the manus.space URL

The app needs these environment variables (Manus should provide them automatically):
- VITE_APP_ID
- OAUTH_SERVER_URL
- VITE_OAUTH_PORTAL_URL
- OWNER_OPEN_ID
- BUILT_IN_FORGE_API_URL
- BUILT_IN_FORGE_API_KEY
- DATABASE_URL
- JWT_SECRET (can be any secure random string)
```

### Step 3: What You'll Get

After deployment, you'll receive:
- ✅ Clean URL like: `https://1pageco-xxxxx.manus.space/`
- ✅ OAuth automatically configured and working
- ✅ File storage automatically configured
- ✅ Database set up and migrated
- ✅ SSL certificate (HTTPS)

### Step 4: Forward Your Domain

Once deployed, you can forward `1pageco.com` to your `manus.space` URL:

**In Namespro (your DNS provider):**
1. Log into Namespro
2. Go to domain settings for `1pageco.com`
3. Set up a CNAME record:
   - Host: `@` (or `www`)
   - Points to: `your-app-xxxxx.manus.space`
   - TTL: 3600

Or use URL forwarding/redirect if CNAME isn't available.

---

## Project Structure

```
1pageco-platform/
├── client/          # React frontend
├── server/          # Express backend
├── drizzle/         # Database schemas
├── shared/          # Shared types
├── package.json     # Dependencies
└── vite.config.ts   # Build configuration
```

## Key Features

- **Landing Page**: Full sales page with pricing
- **Client Onboarding**: Multi-step form for new businesses
- **Website Builder**: 3 templates (Professional, Bold, Classic)
- **Admin Dashboard**: Manage clients and websites
- **Client Dashboard**: Edit websites, manage images, settings
- **Contact Forms**: Working contact form submissions
- **Discount Codes**: Test code "test" for 100% off

## Database

The app uses MySQL with these tables:
- users
- clients
- websites
- websiteImages
- onboardingResponses
- contactSubmissions
- payments
- supportTickets
- ticketMessages
- websiteAnalytics
- adminSettings
- discountCodes

## Environment Variables

When Manus deploys your app, it will automatically provide:

- `VITE_APP_ID` - Your Manus app ID
- `OAUTH_SERVER_URL` - Manus OAuth server
- `VITE_OAUTH_PORTAL_URL` - Manus OAuth portal
- `OWNER_OPEN_ID` - Your Manus user ID
- `BUILT_IN_FORGE_API_URL` - Manus storage API
- `BUILT_IN_FORGE_API_KEY` - Storage API key
- `DATABASE_URL` - MySQL connection string

You only need to set:
- `JWT_SECRET` - A secure random string for session tokens

## Testing After Deployment

1. Visit your `manus.space` URL
2. Click "Get Started" or "Sign In"
3. Complete the OAuth flow
4. Go through the onboarding process
5. Create a test website
6. View it at `/view?subdomain=yoursubdomain`

## Support

If you encounter any issues during deployment, check:
- Database migrations ran successfully
- All environment variables are set
- Build completed without errors
- Server is listening on the correct port

---

**Ready to deploy?** Upload the ZIP file to a new Manus task and use the deployment prompt above!
