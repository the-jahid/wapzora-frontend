import Image from "next/image";

// The adjacent wordmark or link label already names Wapzora.
export function BrandMark({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      alt=""
      className={className}
      height={108}
      preload={priority}
      src="/brand/wapzora-mark.svg"
      style={{ height: "auto", width: "100%" }}
      width={108}
    />
  );
}
