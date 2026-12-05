export const localAdminMediaPath = "/api/admin/media/file/";

export function isLocalAdminMedia(url: string) {
  return url.startsWith(localAdminMediaPath);
}
