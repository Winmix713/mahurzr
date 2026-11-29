/** Simple className joiner. Swap for clsx + tailwind-merge if the host project uses Tailwind. */
export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(" ");
}
