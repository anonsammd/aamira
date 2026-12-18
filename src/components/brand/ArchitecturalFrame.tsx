import Image from "next/image";
import { Building2, Camera } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArchitecturalFrameProps {
  src?: string;
  alt: string;
  label?: string;
  sublabel?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders real photography when `src` is provided, and a clean architectural
 * blueprint frame when `src` is empty (avoiding broken images and AI placeholders).
 */
export function ArchitecturalFrame({
  src,
  alt,
  label,
  sublabel = "Real Site Photography Slot Prepared",
  className,
  imgClassName,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
}: ArchitecturalFrameProps) {
  if (src && src.trim().length > 0) {
    return (
      <div className={cn("relative overflow-hidden bg-[#061124]", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className={cn("object-cover", imgClassName)}
          sizes={sizes}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#061124] via-[#0b1f3f] to-[#081630] p-6 text-center",
        className
      )}
      aria-label={alt}
    >
      {/* Subtle architectural blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(212,175,55,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.28) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2.5">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d4af37]/35 bg-[#d4af37]/10 text-[#f3cf7a]">
          {label ? <Building2 className="h-5 w-5" /> : <Camera className="h-5 w-5" />}
        </div>
        {label && (
          <span className="max-w-[240px] font-serif text-sm font-bold tracking-wide text-white">
            {label}
          </span>
        )}
        <span className="rounded-full border border-[#d4af37]/25 bg-[#061124]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f3cf7a]">
          {sublabel}
        </span>
      </div>
    </div>
  );
}
