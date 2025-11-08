# Add Blogs (EN/AR) and Show Them on the Frontend

This guide explains how to create blog posts in Strapi (with English and Arabic locales) and view them on your frontend.

## Prerequisites
- Strapi is running at `http://localhost:1337` with your Supabase Postgres.
- Public role allows Blog read access (Settings → Users & Permissions → Roles → Public → Blog: enable `find`, `findOne`).
- Frontend env set: `NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337/api`.

## Create Blog Posts (Strapi Admin)
1. Open Strapi Admin: `http://localhost:1337/admin`.
2. Go to Content Manager → Blog → Create new.
3. Fill fields:
   - Title (required)
   - Slug (auto from title, can edit)
   - Excerpt (optional)
   - Content (rich text)
   - Cover (image, stored in Supabase Storage if configured)
   - Tags (optional)
4. Click Publish.

### Add Arabic Translation
1. In the top-right locale selector, choose `ar`.
2. Translate Title, Excerpt, Content, and upload Arabic-specific cover if desired.
3. Publish the Arabic version.

## Verify via API
- List (English):
```
GET http://localhost:1337/api/blogs?locale=en&populate=*
```
- List (Arabic):
```
GET http://localhost:1337/api/blogs?locale=ar&populate=*
```
- Single by slug (English):
```
GET http://localhost:1337/api/blogs?filters[slug][$eq]=your-slug&locale=en&populate=*
```
- Single by slug (Arabic):
```
GET http://localhost:1337/api/blogs?filters[slug][$eq]=your-slug&locale=ar&populate=*
```

## View on the Frontend
Routes (App Router):
- Blog list (English): `/en/blog`
- Blog list (Arabic): `/ar/blog`
- Blog detail: `/{locale}/blog/{slug}` (e.g., `/en/blog/my-first-post`)

Ensure your Next.js app is running and has `NEXT_PUBLIC_STRAPI_API_URL` pointing to your Strapi server.

## Troubleshooting
- 403/404 on blogs:
  - Check Public role permissions for Blog (`find`, `findOne`).
- No Arabic content showing:
  - Confirm you created and published the `ar` locale entry.
  - Ensure your URL has `/ar/` and requests include `?locale=ar` (frontend helpers do).
- Images not visible:
  - If using Supabase Storage, confirm bucket exists and CSP allows your Supabase URL (configured in `config/middlewares.ts`).
  - In Next.js, `next.config.ts` allows https hostnames; restart dev server after changes.

## Notes
- You can add more fields to Blog later (author, SEO, etc.).
- For draft content, enable Draft & Publish; published items will be visible to public. 

