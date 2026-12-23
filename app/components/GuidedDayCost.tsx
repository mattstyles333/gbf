import Link from "next/link";
import { extrasNote, gearPolicy, guidedDay } from "../trip";

export default function GuidedDayCost() {
  return (
    <>
      <p className="text-2xl sm:text-3xl font-bold leading-snug text-ocean-700 mb-4">{guidedDay.price}</p>
      <p className="text-slate-600 mb-3">{extrasNote}</p>
      <p className="text-slate-600 mb-6">{gearPolicy}</p>
      <Link href="/book/?trip=day" className="btn-primary">Check my dates</Link>
    </>
  );
}
