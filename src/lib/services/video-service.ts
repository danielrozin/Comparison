/**
 * Video Service — Maps comparison slugs to YouTube video data.
 * Reads from src/data/video-uploads.json (synced by the video pipeline).
 */

import videoUploads from "@/data/video-uploads.json";

interface VideoUpload {
  slug: string;
  title: string;
  entityA: string;
  entityB: string;
  category: string;
  videoFile: string;
  youtubeTitle: string;
  youtubeDescription: string;
  youtubeVideoId: string | null;
  youtubeUrl: string | null;
  uploadedAt: string;
  /** Real runtime of the published cut, in seconds. Absent on pre-V3 entries. */
  durationSeconds?: number | null;
  /** Verbatim narration — feeds VideoObject.transcript. */
  transcript?: string | null;
  /** Narrated beats with second offsets — become schema.org Clip chapters. */
  chapters?: { name: string; startOffset: number; endOffset?: number }[] | null;
  asOf?: string | null;
}

interface UploadLog {
  uploads: VideoUpload[];
}

const log = videoUploads as UploadLog;

/** Videos that repeat figures or claims their page has since dropped. Remove a slug when a new cut is uploaded. */
const OUTDATED_VIDEO_SLUGS: ReadonlySet<string> = new Set(["gucci-vs-louis-vuitton"]);

/**
 * Get the YouTube video ID for a comparison slug.
 * Returns the most recent successful upload for that slug.
 */
export function getYouTubeVideoId(slug: string): string | null {
  const uploads = log.uploads
    .filter((u) => u.slug === slug && u.youtubeVideoId && !OUTDATED_VIDEO_SLUGS.has(u.slug))
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());

  return uploads[0]?.youtubeVideoId || null;
}

/**
 * Get full video metadata for a comparison slug.
 */
export function getVideoMetadata(slug: string): VideoUpload | null {
  const uploads = log.uploads
    .filter((u) => u.slug === slug && u.youtubeVideoId && !OUTDATED_VIDEO_SLUGS.has(u.slug))
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());

  return uploads[0] || null;
}

/**
 * Check if a comparison has a video uploaded.
 */
export function hasVideo(slug: string): boolean {
  return !!getYouTubeVideoId(slug);
}
