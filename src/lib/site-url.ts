// Vercel sets this automatically and switches it to the custom domain once one is added.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = productionHost ? `https://${productionHost}` : "http://localhost:3000";
