import { NextResponse } from "next/server";

import { requireAdminApi } from "@/lib/admin/auth";
import { isPublishedLocalMedia } from "@/lib/admin/db";
import { localAdminMediaPath } from "@/lib/admin/media-url";
import { readLocalAdminMedia } from "@/lib/admin/media-storage";

export const runtime = "nodejs";

const mediaHeaders = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

export async function GET(request: Request, context: { params: Promise<{ filename: string }> }) {
  const { filename } = await context.params;
  const notFound = () => new NextResponse("No encontrado", { status: 404, headers: mediaHeaders });
  if (!/^[a-zA-Z0-9._-]+\.(?:jpg|png|webp)$/i.test(filename)) return notFound();

  const admin = await requireAdminApi(request);
  if (!admin && !(await isPublishedLocalMedia(localAdminMediaPath + filename))) return notFound();

  const media = await readLocalAdminMedia(filename);
  if (!media) return notFound();

  return new NextResponse(media.data, {
    headers: { ...mediaHeaders, "Content-Type": media.contentType },
  });
}
