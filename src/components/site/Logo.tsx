import Image from "next/image";

/** Client logo mark + wordmark. */
export function Logo({ name, tagline, onDark, compactOnXl }: { name: string; tagline: string; onDark?: boolean; compactOnXl?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5 whitespace-nowrap max-sm:gap-2">
      {/* Decorative: the visible name beside it is the accessible label. */}
      <Image src="/images/logo-mark.webp" alt="" width={136} height={128} priority className={`h-11 w-auto shrink-0 max-sm:h-9 ${onDark ? "rounded-full bg-sage-white/95 p-0.5" : ""}`} />
      <span className="flex flex-col leading-tight">
        <span className="max-w-[11.5rem] whitespace-normal font-display text-lg font-bold leading-tight rtl:leading-[1.9] max-sm:max-w-[8.5rem] max-sm:text-[0.85rem] max-[359px]:max-w-[6.5rem]! max-[359px]:text-[0.8rem]! max-sm:rtl:max-w-[7.5rem] max-sm:rtl:text-[0.8rem]">{name}</span>
        <span className={`text-xs ${onDark ? "text-sage" : "text-sage-ink"} ${compactOnXl ? "hidden sm:block xl:hidden" : ""}`}>{tagline}</span>
      </span>
    </span>
  );
}
