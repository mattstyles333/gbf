/** 16px text on phones so iOS doesn't zoom the page on focus. */
export const fieldClass =
  "block w-full min-h-11 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-base sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent";

export const labelClass = "block text-sm font-semibold text-slate-700 mb-1";

export function Optional() {
  return <span className="font-normal text-slate-500">(optional)</span>;
}
