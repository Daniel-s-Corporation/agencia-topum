import {
  LETTERING_SYMBOL,
  LETTERING_VIEWBOX,
  LETTERING_WORD,
  SYMBOL_PATHS,
  SYMBOL_VIEWBOX,
} from "@/lib/logo-paths";

type Props = { className?: string; title?: string };

/** The mountain "A" symbol, drawn in currentColor. */
export function LogoSymbol({ className, title = "TOPUM" }: Props) {
  return (
    <svg viewBox={SYMBOL_VIEWBOX} className={className} role="img" aria-label={title}>
      <path d={SYMBOL_PATHS.base} fill="currentColor" />
      <path d={SYMBOL_PATHS.ridge} fill="currentColor" />
      <path d={SYMBOL_PATHS.peak} fill="currentColor" />
    </svg>
  );
}

/** Symbol + TOPUM wordmark. `accent` recolors the symbol only. */
export function LogoLettering({ className, title = "TOPUM", accent }: Props & { accent?: string }) {
  return (
    <svg viewBox={LETTERING_VIEWBOX} className={className} role="img" aria-label={title}>
      <path d={LETTERING_SYMBOL} fill={accent ?? "currentColor"} />
      <path d={LETTERING_WORD} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
