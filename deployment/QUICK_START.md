# Quick Start - Deploy 1PageCo to Manus

## 📦 What's in this package?

Your complete 1PageCo platform ready for deployment:
- Full-stack web application (React + Express + tRPC)
- MySQL database with all schemas
- OAuth authentication (auto-configured by Manus)
- File storage for logos and images
- 3 professional website templates
- Admin and client dashboards

## 🚀 Deploy in 3 Steps

### Step 1: Open a New Manus Task
1. Go to https://manus.im
2. Click to start a new task/chat
3. Upload the `1pageco-platform-deployment.zip` file

### Step 2: Use This Deployment Prompt

Copy and paste this into the Manus chat:

```
Please deploy this 1PageCo web application to get a manus.space URL with OAuth working.

This is a full-stack Node.js application with:
- Express + tRPC backend
- React + Vite frontend  
- MySQL database
- vite-plugin-manus-runtime already configured

Steps needed:
1. Install dependencies: pnpm install
2. Set up MySQL database
3. Run migrations: pnpm db:push
4. Seed discount code: pnpm exec tsx seed-discount.ts
5. Build: pnpm build
6. Deploy and give me the manus.space URL

Environment variables needed (Manus should auto-provide):
- VITE_APP_ID, OAUTH_SERVER_URL, VITE_OAUTH_PORTAL_URL
- BUILT_IN_FORGE_API_URL, BUILT_IN_FORGE_API_KEY
- DATABASE_URL
- JWT_SECRET (generate a secure random string)

The app should run on port 3000 in production mode.
```

### Step 3: Get Your URL

Manus will:
- ✅ Set up everything automatically
- ✅ Give you a clean URL like: `https://1pageco-xxxxx.manus.space/`
- ✅ Configure OAuth so sign-in works
- ✅ Set up file storage for images

## 🎯 After Deployment

### Test Your Platform
1. Visit your new `manus.space` URL
2. Click "Get Started"
3. Sign in with Manus OAuth
4. Complete the onboarding flow
5. Create your first website!

### Forward Your Domain
In Namespro (your DNS provider):
1. Add a CNAME record for `1pageco.com`
2. Point it to: `your-app-xxxxx.manus.space`
3. Wait 5-10 minutes for DNS propagation

## 🔑 Test Account

Use discount code: **test** (100% off for testing)

## 📧 Need Help?

If deployment fails, check:
- All files uploaded correctly
- Database migrations completed
- Environment variables are set
- Build succeeded without errors

---

**Ready?** Upload the ZIP to Manus and use the deployment prompt above! 🚀
