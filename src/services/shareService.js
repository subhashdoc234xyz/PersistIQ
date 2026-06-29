/**
 * shareService.js
 * Cloudinary-powered share link — free, no credit card, no Firebase Storage needed.
 * Uses unsigned upload preset so no API secret is exposed in the browser.
 */

const CLOUD_NAME     = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET  = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const UPLOAD_URL     = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/raw/upload`;

/**
 * Upload any Blob to Cloudinary and return a permanent public URL.
 *
 * @param {Blob}   blob       - File blob (PDF, JSON, image, etc.)
 * @param {string} folder     - Cloudinary folder: "articles" | "roadmaps" | "shares"
 * @param {string} filename   - e.g. "quantum-computing.pdf"
 * @returns {Promise<string>} - Permanent public URL
 */
export async function uploadAndGetShareLink(blob, folder, filename) {
  // 1. Validate config — catch missing env vars immediately with a clear message
  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error(
      "Cloudinary is not configured. Add VITE_CLOUDINARY_CLOUD_NAME and " +
      "VITE_CLOUDINARY_UPLOAD_PRESET to your .env file."
    );
  }

  // 2. Validate blob — never upload an empty file
  if (!blob || blob.size === 0) {
    throw new Error("File is empty — nothing to upload.");
  }

  // 3. Build form data for unsigned upload
  const safeName   = filename.replace(/[^a-zA-Z0-9._-]/g, "_");
  const publicId   = `${folder}/${Date.now()}_${safeName.replace(/\.[^.]+$/, "")}`;
  const formData   = new FormData();

  formData.append("file",           blob);
  formData.append("upload_preset",  UPLOAD_PRESET);
  formData.append("public_id",      publicId);
  formData.append("folder",         `persistiq/${folder}`);

  console.log(`[ShareService] Uploading to Cloudinary: persistiq/${publicId}`);

  // 4. Upload
  const response = await fetch(UPLOAD_URL, {
    method: "POST",
    body:   formData,
  });

  // 5. Always parse and check the response — Cloudinary returns errors as JSON too
  const data = await response.json();

  if (!response.ok) {
    console.error("[ShareService] Cloudinary error response:", data);
    throw new Error(
      data?.error?.message || `Upload failed with status ${response.status}`
    );
  }

  // Inject 'fl_inline' to force browser to open the file instead of downloading
  const url = data.secure_url.replace('/upload/', '/upload/fl_inline/');
  console.log(`[ShareService] Share URL:`, url);

  return url;
}
