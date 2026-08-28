import Image from "next/image";
import { hasAsset } from "@/lib/assets";

type BaseProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

type SmartImageProps =
  | (BaseProps & { fill: true; width?: never; height?: never })
  | (BaseProps & { fill?: false; width: number; height: number });

/**
 * Renders the real image from /public when it exists, otherwise a quiet
 * placeholder naming the expected filename — so the layout is scaffolded
 * even for assets the client hasn't delivered yet.
 */
export default function SmartImage(props: SmartImageProps) {
  const { src, alt, className = "", sizes, priority } = props;

  if (!hasAsset(src)) {
    const placeholderClasses =
      "flex flex-col items-center justify-center gap-1 border border-dashed border-white/15 bg-white/[0.03] p-4 text-center text-xs uppercase tracking-wide text-white/30";

    if (props.fill) {
      return (
        <div className={`absolute inset-0 ${placeholderClasses} ${className}`} aria-hidden="true">
          Image pending
          <br />
          {src}
        </div>
      );
    }

    return (
      <div
        className={`${placeholderClasses} ${className}`}
        style={{ width: props.width, height: props.height }}
        aria-hidden="true"
      >
        Image pending
        <br />
        {src}
      </div>
    );
  }

  if (props.fill) {
    return (
      <Image
        src={`/${src}`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`absolute inset-0 ${className}`}
      />
    );
  }

  return (
    <Image
      src={`/${src}`}
      alt={alt}
      width={props.width}
      height={props.height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
