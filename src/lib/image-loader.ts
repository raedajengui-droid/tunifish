export default function imageLoader({ src }: { src: string }) {
  const prefix = process.env.NODE_ENV === "production" ? "/tunifish" : "";
  if (prefix && src.startsWith("/") && !src.startsWith(prefix)) {
    return `${prefix}${src}`;
  }
  return src;
}
