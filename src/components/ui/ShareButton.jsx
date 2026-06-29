import { useState } from "react";
import { uploadAndGetShareLink } from "../../services/shareService";
import toast from "react-hot-toast";

/**
 * Reusable Share Button — works for any file type (PDF, JSON, image).
 *
 * Props:
 *   getBlobFn  — async () => Blob  (e.g. jsPDF doc.output("blob"))
 *   folder     — "articles" | "roadmaps" | "shares"
 *   filename   — e.g. "my-article.pdf"
 *   label      — button label text, default "Share Link"
 *   className  — optional extra Tailwind classes
 */
export default function ShareButton({
  getBlobFn,
  folder    = "shares",
  filename  = "export.pdf",
  label     = "🔗 Share Link",
  className = "",
}) {
  const [loading,  setLoading]  = useState(false);
  const [shareUrl, setShareUrl] = useState(null);

  async function handleShare() {
    setLoading(true);
    try {
      // 1. Get blob from parent component
      const blob = await getBlobFn();

      if (!blob || blob.size === 0) {
        throw new Error("Nothing to upload — generate content first.");
      }

      // 2. Upload to Cloudinary → get URL
      const url = await uploadAndGetShareLink(blob, folder, filename);
      setShareUrl(url);

      // 3. Copy to clipboard
      await navigator.clipboard.writeText(url);

      // 4. Success toast
      toast.success("Link copied to clipboard!", {
        style:    { background: "#1B3A6B", color: "#F0F4FF" },
        icon:     "🔗",
        duration: 4000,
      });

    } catch (err) {
      console.error("[ShareButton] Share failed:", err);

      // Surface the real error — never fail silently
      if (err.message.includes("not configured")) {
        toast.error("Cloudinary keys missing — check your .env file.", {
          duration: 6000,
        });
      } else if (err.message.includes("upload_preset")) {
        toast.error("Invalid upload preset — check Cloudinary dashboard.", {
          duration: 6000,
        });
      } else {
        toast.error(`Share failed: ${err.message}`, { duration: 6000 });
      }

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={handleShare}
        disabled={loading}
        className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium
          bg-[#1B3A6B] text-white border border-white/20
          hover:bg-[#2563EB] hover:shadow-lg hover:shadow-blue-500/25
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200 ${className}`}
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white
              rounded-full animate-spin" />
            Uploading...
          </>
        ) : (
          label
        )}
      </button>

      {/* Show URL below button after successful share */}
      {shareUrl && (
        <div className="flex items-center gap-2 p-2 rounded-lg
          bg-white/5 border border-white/10 text-sm">
          <span className="text-green-400 shrink-0">✓</span>
          <span className="text-slate-300 truncate flex-1">{shareUrl}</span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(shareUrl);
              toast.success("Copied!", { duration: 2000 });
            }}
            className="shrink-0 text-xs text-blue-400 hover:text-blue-300
              transition-colors"
          >
            Copy
          </button>
        </div>
      )}
    </div>
  );
}
