import type { ImageLoaderProps } from "next/image";

export default function localImageLoader({
  src,
  width,
}: ImageLoaderProps): string {
  const imagesPath = src.indexOf("/images/");
  const extensionIndex = src.lastIndexOf(".");

  if (
    imagesPath === -1 ||
    extensionIndex <= imagesPath + "/images/".length ||
    src.toLowerCase().endsWith(".svg")
  ) {
    return src;
  }

  return `${src.slice(0, extensionIndex)}-${width}${src.slice(extensionIndex)}`;
}
