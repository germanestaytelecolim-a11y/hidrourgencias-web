import type { ImgHTMLAttributes } from "react";

type StaticPictureProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  src: string;
  pictureClassName?: string;
  hiddenMedia?: string;
  responsiveSrcSet?: string;
};

const transparentPixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

function sourceWithExtension(src: string, extension: "avif" | "webp") {
  return src.replace(/\.(jpe?g|png)$/i, `.${extension}`).replaceAll(" ", "%20");
}

function canUseGeneratedSources(src: string) {
  return (
    /\.(jpe?g|png)$/i.test(src) &&
    (src === "/images/logo-hidrourgencias.jpg" || src.startsWith("/images/PRINCIPAL/") || src.startsWith("/logos/"))
  );
}

export function StaticPicture({ src, alt, className, pictureClassName, hiddenMedia, responsiveSrcSet, decoding = "async", ...props }: StaticPictureProps) {
  const useGeneratedSources = canUseGeneratedSources(src);

  return (
    <picture className={pictureClassName ?? "block h-full w-full"}>
      {hiddenMedia && <source media={hiddenMedia} srcSet={transparentPixel} type="image/gif" />}
      {useGeneratedSources && <source srcSet={sourceWithExtension(src, "avif")} type="image/avif" />}
      {useGeneratedSources && <source srcSet={sourceWithExtension(src, "webp")} type="image/webp" />}
      <img src={src} srcSet={responsiveSrcSet} alt={alt} className={className} decoding={decoding} {...props} />
    </picture>
  );
}
