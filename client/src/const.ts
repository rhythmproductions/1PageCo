export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "1PageCo";

export const APP_LOGO = "/1pageco-logo.png";

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa('/auth-redirect');

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};

// Pricing constants - Launch Special Pricing
export const PRICING = {
  basic: {
    monthly: {
      regular: 19.99,
      launch: 14.99,
      dailyRegular: 0.66,
      dailyLaunch: 0.49,
    },
    annual: {
      regular: 199,
      launch: 149,
      dailyRegular: 0.54,
      dailyLaunch: 0.41,
    },
    setupFee: {
      regular: 99,
      launch: 49,
    },
    firstYearTotal: {
      monthlyRegular: 339,
      monthlyLaunch: 229,
      annualRegular: 298,
      annualLaunch: 198,
    },
    renewal: {
      monthlyRegular: 240,
      monthlyLaunch: 180,
      annualRegular: 199,
      annualLaunch: 149,
    },
  },
} as const;

// Brand colors from logo
export const BRAND_COLORS = {
  teal: '#00A896',
  grey: '#A8AAAD',
} as const;