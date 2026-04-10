import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexus-admin.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/pricing",
          "/auth-variants",
          "/coming-soon",
          "/maintenance",
          "/forbidden",
          "/error-500",
          "/login",
          "/login-split",
          "/login-minimal",
          "/register",
          "/register-split",
          "/forgot-password",
          "/verify-otp",
        ],
        disallow: [
          "/dashboard",
          "/analytics",
          "/reports",
          "/users",
          "/products",
          "/orders",
          "/messages",
          "/notifications",
          "/invoices",
          "/transactions",
          "/calendar",
          "/kanban",
          "/file-manager",
          "/profile",
          "/settings",
          "/chat",
          "/marketplace",
          "/coding-agent",
          "/inbox",
        ],
      },
      // Allow Googlebot full access to public routes for indexing
      {
        userAgent: "Googlebot",
        allow: ["/"],
        disallow: ["/dashboard", "/settings", "/profile"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
