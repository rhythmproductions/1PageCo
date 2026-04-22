# 1PageCo Platform TODO

## Phase 1: Database Schema & Core Setup ✅
- [x] Update database schema with all required tables
- [x] Create database helper functions
- [ ] Set up Stripe integration
- [x] Configure file storage for images/logos (S3)

## Phase 2: Authentication & User Management ✅
- [x] Implement role-based access (admin vs client)
- [x] Create admin middleware/procedure
- [x] Set up user registration flow (OAuth)

## Phase 3: Client Onboarding Flow ✅
- [x] Create multi-step onboarding form
- [x] Implement business questions based on Making Websites Win framework
- [x] Build logo upload functionality
- [x] Build image upload functionality (3 for BASIC, 6 for PLUS)
- [x] Create plan selection page
- [x] Fix onboarding to automatically create website when completing setup
- [ ] Integrate Stripe payment for setup fee + first month

## Phase 4: Website Templates ✅
- [x] Design Template 1: Professional (clean, modern - for consultants, lawyers, coaches)
- [x] Design Template 2: Bold (eye-catching, colorful - for restaurants, gyms, salons)
- [x] Design Template 3: Classic (traditional, trustworthy - for medical, legal, real estate)
- [x] Implement template rendering system with dynamic content
- [x] Add template preview functionality at /templates
- [x] Add color customization (primary/secondary/background colors)
- [x] Add font selector (10 Google Fonts)
- [x] Create public website viewer at /view?subdomain=clientname
- [x] Build website editor in client dashboard
- [x] Fix "See Examples" button to navigate to /templates
- [x] Add home button to templates page

## Phase 5: Website Generation ✅
- [x] Create website generation logic
- [x] Implement image optimization
- [x] Build website preview system
- [x] Implement subdomain routing (ready for production deployment)
- [x] Deploy websites to subdomains (documented in SUBDOMAIN_SETUP.md)
- [x] Create approval workflow for admin (SKIPPED - auto-publish instead)

## Phase 6: Client Dashboard ✅
- [x] Build client dashboard layout
- [x] Implement website editor (text, images, colors, fonts)
- [x] Add SEO settings editor
- [x] Add custom tracking code input
- [x] Create analytics display
- [x] Build billing/invoices section
- [x] Implement plan upgrade flow (BASIC to PLUS)
- [x] Add subscription cancellation
- [x] Create Settings page (Business, Account, Notifications, Security)
- [x] Add social media profile management (Facebook, Instagram, Twitter/X, LinkedIn, YouTube, TikTok, + Other custom platforms)
- [x] Fix "My Website" navigation link in sidebar
- [x] Fix preview button to use correct subdomain
- [x] Add second "Save Changes" button at bottom of website editor

## Phase 7: Admin Dashboard ✅
- [x] Build admin dashboard layout with navigation
- [x] Build overview page with key metrics (clients, websites, revenue, recent signups)
- [x] Create client list view with search/filter
- [x] Implement manual website editor (admin can edit any client's website)
- [x] Create revenue reports page
- [x] Build subscription management interface
- [ ] Add system settings page (future enhancement)

## Phase 8: Support Ticket System
- [ ] Create ticket submission form
- [ ] Build ticket list view
- [ ] Implement ticket messaging
- [ ] Add email notifications for tickets
- [ ] Create admin ticket management interface

## Phase 9: 1PageCo Landing Page ✅
- [x] Implement 16-Word Sales Letter framework
- [x] Design hero section (Q1: How is this different?)
- [x] Create benefits section (Q2: What's in it for me?)
- [x] Add social proof section (Q3: How do I know this is real?)
- [x] Build problem identification (Q4 & Q5)
- [x] Add urgency section (Q6: Why now?)
- [x] Create trust indicators (Q7: Why should I trust you?)
- [x] Build "How it works" section (Q8)
- [x] Design pricing section with CTA (Q9: How can I get started?)
- [x] Add guarantee/risk reversal (Q10: What do I have to lose?)

## Phase 10: Payment Integration
- [ ] Set up Stripe webhooks
- [ ] Handle successful payments
- [ ] Handle failed payments
- [ ] Implement subscription renewals
- [ ] Create invoice generation
- [ ] Build payment history view

## Phase 11: Additional Features (PLUS Plan)
- [ ] Implement contact forms with reCAPTCHA
- [ ] Add Google Maps integration
- [ ] Build review widget
- [ ] Build Instagram feed widget
- [ ] Add Google Analytics integration

## Phase 12: Testing & Debugging
- [ ] Test complete onboarding flow
- [ ] Test payment processing
- [ ] Test website generation
- [ ] Test client dashboard functionality
- [ ] Test admin dashboard functionality
- [ ] Test support ticket system
- [ ] Test all BASIC plan features
- [ ] Test all PLUS plan features
- [ ] Mobile responsiveness testing
- [ ] Cross-browser testing

## Phase 13: Deployment & Launch
- [ ] Deploy to production
- [ ] Configure environment variables
- [ ] Set up production database
- [ ] Test production deployment
- [ ] Create user documentation
- [ ] Prepare for beta launch
- [ ] Beta testing
- [ ] Soft launch
- [ ] Full launch

## Recent Completed Features
- [x] Fixed OAuth redirect flow
- [x] Added discount code system with "test" code for 100% off
- [x] Fixed clients.me and websites.me queries
- [x] Fixed nested anchor tags in ClientDashboardLayout
- [x] Created migration script for existing clients without websites
- [x] Added background color picker
- [x] Added font selector with 10 Google Fonts
- [x] Fixed "See Examples" and "My Website" navigation
- [x] Built comprehensive Settings page
- [x] Added social media profile management

## Current Priority: Complete Phase 7 - Admin Dashboard
- [ ] Create client list view with search/filter
- [ ] Implement manual website editor for admin
- [ ] Create revenue reports page
- [ ] Build subscription management interface

## Known Issues
(No critical issues at this time)

## Future Enhancements
- [ ] Add live preview of color/font changes
- [ ] Implement drag-and-drop image upload
- [ ] Add website templates 4-6
- [ ] Build custom domain setup wizard
- [ ] Add email marketing integration
- [ ] Create mobile app for website management



## Current Work: Complete Phase 7 - Admin Dashboard
- [x] Create client list view with search/filter functionality
- [x] Implement manual website editor (admin can edit any client's website)
- [x] Create revenue reports page with charts and metrics
- [x] Build subscription management interface (view/edit client subscriptions)



## Current Task
- [x] Add 1PageCo logo to website (replace placeholder logo throughout platform)


- [x] Fix ViewWebsite subdomain parsing error (getBySubdomain returning undefined)


- [x] Crop 1PageCo logo to remove white space and make it more visible


- [x] Fix logo - use original uncropped version with larger display size



- [x] Update pricing structure: BASIC Monthly $19.99/mo ($14.99 launch), Annual $199/yr ($149 launch), Setup $99 ($49 launch)


- [x] Remove daily cost breakdown and add locked-in legacy pricing FOMO messaging


- [x] Add launch special urgency banner above pricing (first 100 businesses)
- [x] Add countdown timer showing spots left (starts at 39, counts down 1/day, resets monthly)
- [x] Update guarantee from 30-day to 14-day
- [x] Add FAQ section with 6 common questions


- [x] Fix percentage in launch special banner (not 50% off)
- [x] Fix Examples link in footer to go to templates page
- [x] Check if roadmap/features page exists, remove link if not


- [x] Redesign template page - remove top buttons, make template cards clickable for navigation


- [x] Add 2-3 simple onboarding questions: "Who do you serve?", "What's their biggest challenge?", "What makes you different?"
- [x] Make street address optional in onboarding with "(optional)" label
- [x] Add "I don't have a physical location" checkbox to hide address
- [x] Add "Multiple locations coming soon!" note to address section
- [ ] Add storyContent field to database
- [ ] Generate AI story paragraph from onboarding answers (no title, flows naturally)
- [ ] Add story section to all 3 templates below tagline



## Bug Fixes Needed
- [x] Add "I'm not sure" option to all onboarding questions (can update later)
- [x] Change photo upload from "up to 6" to "up to 3" (BASIC plan only)
- [x] Add visual template previews to template selection step
- [x] Allow template changes in dashboard/website editor (noted in onboarding)
- [x] Remove background color selector from onboarding template step (kept in colors section)
- [ ] Fix website preview URL (currently references 1pageco.com instead of client subdomain)
- [x] Add visual font samples to typography selector in dashboard
- [x] Remove all "waiting approval" references from dashboard (no approval process)


- [ ] Remove "Manus" branding from sign-in button (change to "Sign In" or "Get Started")



## Critical Bugs to Fix
- [x] Create template preview screenshots and add to onboarding template selection
- [x] Websites being created with "pending" status instead of "published" (change default status in createWebsite mutation)


- [x] Remove font selector from website editor (visual preview not working, breaks website)
- [x] Fix website display issues caused by font changes (removed fontFamily entirely)




## New Feature Requests - Current Session
- [x] Add template switcher to client dashboard (allow changing templates and regenerate website)
- [x] Expand value proposition questions to 3 sentences each (currently brief format)
- [x] Add website preview at end of onboarding with "Go to Dashboard" button




## New Feature Requests - Image Management & Value Story
- [x] Add image management to dashboard - clients can view, delete, and upload new images (up to 6 total)
- [x] Increase photo upload limit from 3 to 6 in onboarding
- [x] Take unique screenshots of Professional, Bold, and Classic templates from /templates page
- [x] Replace template preview images with unique screenshots for each template
- [x] Add "Value Story" text field to website editor (simple textarea, no AI generation for now)
- [x] Simplify website editor to: Business Name, Tagline, Description, Value Story




## Bug Fixes - Critical Issues
- [x] Fix photo upload dialog appearing when clicking Value Story field
- [x] Fix photo upload dialog appearing when clicking Save button
- [x] Fix photo upload dialog appearing when clicking Preview button
- [x] Fix photo upload dialog appearing when clicking navigation items
- [x] Fix template switcher not actually updating the website when changed
- [x] Replace Professional template screenshot (currently showing Rhythm Productions, should show unique Professional template)




## Template Review & Fixes
- [x] Review Template 1 (Professional) - check all data placement and formatting
- [x] Review Template 2 (Bold) - check all data placement and formatting
- [x] Review Template 3 (Classic) - check all data placement and formatting
- [x] Fix call button positioning if in weird places
- [ ] Verify contact form exists or add if missing
- [x] Ensure all templates display: business name, tagline, description, contact info, photos, social links, business hours

## New Bugs & Features - Image Upload & Contact Forms
- [x] Implement backend API for image upload (photos and logo)
- [x] Connect frontend image upload to backend API in dashboard
- [x] Add logo upload/change functionality to dashboard
- [x] Add Value Story display to Template 1 (Professional)
- [x] Add Value Story display to Template 2 (Bold)
- [x] Add Value Story display to Template 3 (Classic)
- [x] Fix CTA Text not displaying on Bold template
- [x] Add working contact form to Template 1 (Professional)
- [x] Add working contact form to Template 2 (Bold)
- [x] Add working contact form to Template 3 (Classic)
- [x] Remove standalone CTA buttons from all templates (replace with contact form)
- [x] Implement backend API to handle contact form submissions (email notifications)
- [x] Fix Bold template contact info alignment (email/phone/location not centered)
- [ ] Test contact forms on actual websites




## Template Fixes - Logo & Photo Gallery
- [x] Move logo from photo gallery to header in Template 1 (Professional)
- [x] Move logo from photo gallery to header in Template 2 (Bold)
- [x] Move logo from photo gallery to header in Template 3 (Classic)
- [x] Update photo gallery in Template 1 to display up to 6 photos (currently shows 3)
- [x] Update photo gallery in Template 2 to display up to 6 photos (currently shows 3)
- [x] Update photo gallery in Template 3 to display up to 6 photos (currently shows 3)
- [x] Fix contact form submission not working - debug and test on all templates

