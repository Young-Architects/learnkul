import { localProvider } from "./local";
import { strapiProvider } from "./strapi";

/**
 * The ONLY import pages/components should use for content:
 *     import { cms } from "@/lib/cms";
 *     const courses = await cms.getCourses();
 *
 * Switch source with CMS_PROVIDER=local | strapi — no UI code changes.
 * Shapes returned by every provider are documented in ./types.js.
 */
export const cms = process.env.CMS_PROVIDER === "strapi" ? strapiProvider : localProvider;
