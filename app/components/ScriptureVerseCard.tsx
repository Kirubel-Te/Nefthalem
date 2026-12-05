import { BookOpen } from "lucide-react"

const ScriptureVerseCard = () => (
  <article className="relative mt-6 overflow-hidden rounded-2xl border border-[#DCE3F0] bg-[#f6f8fc] p-5 shadow-[0_2px_8px_rgba(27,55,100,0.06)] sm:p-7">
    <div className="absolute inset-y-0 left-0 w-1 bg-[#FFCA42]" aria-hidden="true" />
    <div className="mb-4 flex items-center gap-2 text-[#1B3764]">
      <BookOpen size={18} aria-hidden="true" />
      <p className="text-xs font-semibold uppercase tracking-[0.12em]">A blessing for Naphtali</p>
    </div>
    <blockquote className="font-serif text-lg leading-8 text-[#1B3764] sm:text-xl sm:leading-9">
      “ስለ ንፍታሌምም እንዲህ አለ፦ ንፍታሌም በሞገስ ጠግቦአል፥ የእግዚአብሔርንም በረከት ተሞልቶአል፤ ባሕሩንና ደቡቡን ይወርሳል።”
    </blockquote>
    <footer className="mt-4 text-sm font-semibold text-[#4C5F7C]">
      — ዘዳግም 33፥23
    </footer>
  </article>
)

export default ScriptureVerseCard
