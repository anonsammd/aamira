import { cn } from "@/lib/utils";

export function GoldSwooshDivider({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative w-full overflow-hidden py-4",
        dark ? "bg-[#061124]" : "bg-[#f8f7f3]",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <svg
          viewBox="0 0 1200 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="divider-swoosh" x1="0" y1="22" x2="1200" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0" />
              <stop offset="25%" stopColor="#d4af37" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#e6c86b" stopOpacity="1" />
              <stop offset="85%" stopColor="#d4af37" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M40 36 C280 8, 720 4, 1160 22 C740 14, 300 22, 40 38 Z"
            fill="url(#divider-swoosh)"
          />
        </svg>
      </div>
    </div>
  );
}
