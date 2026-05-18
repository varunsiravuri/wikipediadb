# WardrobeWiki

WardrobeWiki is a personal Wikipedia for your closet. Add clothing photos, storage locations, weather fit, occasions, and notes; the app turns that into searchable wiki pages and outfit recommendations.

## HydraDB Use

The app uses HydraDB memories from server-side API routes:

- `src/app/api/hydra/memory/route.ts` stores wardrobe items with `/memories/add_memory`
- `src/app/api/hydra/recall/route.ts` recalls outfit context with `/recall/recall_preferences`

If `HYDRA_DB_API_KEY` is missing, the app still works in local demo mode so the video never blocks.

## Image Storage

Reviewer uploads can be stored in Cloudinary. Create an unsigned upload preset in Cloudinary and set:

```bash
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=...
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=...
```

If those variables are missing, uploaded images fall back to browser localStorage for demo mode.

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Pages

- `/` - visual landing page and project pitch
- `/add` - capture wardrobe memories
- `/wiki` - generated wardrobe encyclopedia
- `/ask` - outfit recall demo

## HydraDB Tenant

Create a tenant once before the live demo:

```bash
curl -X POST 'https://api.hydradb.com/tenants/create' \
  -H "Authorization: Bearer $HYDRA_DB_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"tenant_id": "wardrobe_wiki"}'
```

Then add these environment variables locally or in Vercel:

```bash
HYDRA_DB_API_KEY=...
HYDRADB_TENANT_ID=wardrobe_wiki
HYDRADB_SUB_TENANT_ID=demo_user
```

## Deploy

Fast path:

```bash
npm run build
npx vercel
```

Add the same environment variables in the Vercel project settings.

## 60 Second Video Script

1. "WardrobeWiki is Wikipedia for your closet."
2. "I upload a clothing photo and add where it is kept, when I wear it, and weather fit."
3. "The app saves that as a HydraDB memory and also keeps local demo state."
4. "It automatically creates wiki pages like Tops, Hot weather, and Presentation outfits."
5. "Now I ask: what should I wear for a college presentation?"
6. "WardrobeWiki recalls my clothing memory and suggests an outfit from clothes I actually own."
