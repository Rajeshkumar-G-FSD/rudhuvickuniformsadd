# Ridhvick Uniforms Catalogue

A React + Vite product catalogue intended to be deployed under:

`https://ridhvickapparels.in/uniforms/`

The parent Ridhvick Apparels website should link its **Ridhvick Uniforms** brand tile/navigation item to that URL. This app does not replace the parent website.

## Product structure

- **Knitted Range:** T-Shirts & Polo Shirts; Sports Uniforms; Tracksuits; House Uniforms; Knitted Skirts & Trousers; Sweatshirts & Activewear.
- **Woven & Other Uniforms:** Shirts; Bottoms; Pinafores; Salwar & Churidar; Blazers; Waistcoats; Lab Coats; Ties & Belts; Sweaters & Winter Wear; Customised School Uniforms.

Products are records in Supabase. Add as many records as needed; visitors can filter by range/category and search product names/descriptions. The admin page is `/uniforms/admin`.

## 1. Requirements

- Node.js 20 or later
- A Supabase project
- A web host that can serve a Vite SPA under `/uniforms/`

## 2. Install and run locally

```bash
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, copy the environment file with:

```powershell
Copy-Item .env.example .env
```

Fill `.env` with your Supabase Project URL and anon/publishable key. Never put a Supabase `service_role` key in browser code.

## 3. Configure Supabase

1. Open the Supabase project SQL Editor.
2. Run `supabase/schema.sql`.
3. In Authentication, create the administrator user with your business email.
4. Give that user the following **app_metadata** claim using a trusted admin method (Supabase Dashboard user editor if available, or the Supabase Admin API from a secure server):

```json
{"role":"admin"}
```

Do not set this claim from the browser/client. The SQL policies only allow users with this trusted claim to create, edit or delete catalogue records and upload images.
5. Copy the Project URL and anon/publishable key into `.env`.

## 4. Add products

1. Open `/uniforms/admin` on the deployed site.
2. Sign in with the administrator account.
3. Choose Knitted or Woven, select the matching category, add the product name and description, provide a public image URL, and publish.
4. Use Edit or Delete in the product list to maintain the catalogue.

The admin form accepts either a public image URL or a direct image upload (JPG, PNG or WebP, up to 5 MB). Uploaded images are stored in the Supabase `uniform-products` bucket.

## 5. Build and deploy

```bash
npm run build
```

Upload the contents of `dist/` to the `/uniforms/` deployment path on your hosting provider. Configure the host to rewrite `/uniforms/*` routes to `/uniforms/index.html` so direct links and refreshes work. The Vite base path is set to `/uniforms/` in `vite.config.js`.

For Apache hosting, a sample `.htaccess` is included. Confirm with the current hosting provider before changing the live root website or DNS. Deploy to a staging path first.

## 6. Parent website redirect/link

Use this link on the parent Ridhvick Apparels website:

```html
<a href="/uniforms/">Ridhvick Uniforms</a>
```

If the parent website is on another host, use the full URL `https://ridhvickapparels.in/uniforms/`.

## Notes

- Demo products and stock image URLs are only placeholders. Replace them with actual approved Ridhvick product photography before launch.
- The catalogue is enquiry-led; no prices or checkout are included.
- Email and WhatsApp enquiry actions are configured from `.env` values.
- The app is a separate deployable route and should be integrated with the parent site's existing navigation and design system after its framework/hosting setup is confirmed.
