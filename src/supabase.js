export const SB_URL = 'https://vtysdhvquimumbadnghq.supabase.co';
// Publishable key only: it ships to every visitor. Never put the secret / service_role key here.
export const SB_KEY = 'sb_publishable_CMHUToApHWCU4RufIZhqBw_XTUgsxn0';

// Uploaded files are "<category>/<id>.<ext>"; a path without a slash is a picture in public/images.
export const photoSrc = path => (path.includes('/') ? `${SB_URL}/storage/v1/object/public/photos/${path}` : path);

// shortcut: Supabase returns at most 1000 rows per request, add paging when the shop nears that many photos
export async function loadPhotos() {
  if (!SB_KEY) return [];
  const r = await fetch(`${SB_URL}/rest/v1/photos?select=cat,title,path&order=pos,id`, { headers: { apikey: SB_KEY } });
  if (!r.ok) throw new Error(`photos ${r.status}`);
  return r.json();
}
