import { BookOpen } from "lucide-react"

const ScriptureVerseCard = () => (
  <article className="relative mt-6 overflow-hidden rounded-2xl border border-light-outline dark:border-dark-outline bg-light-surface-elevated dark:bg-dark-surface-elevated p-5 shadow-card sm:p-7">
    <div className="absolute inset-y-0 left-0 w-1 bg-gold" aria-hidden="true" />
    <div className="mb-4 flex items-center gap-2 text-light-on-surface-elevated dark:text-dark-on-surface-elevated">
      <BookOpen size={18} aria-hidden="true" />
      <p className="text-xs font-semibold uppercase tracking-[0.12em]">A blessing for Naphtali</p>
    </div>
    <blockquote className="font-serif text-lg leading-8 text-light-on-surface-elevated dark:text-dark-on-surface-elevated sm:text-xl sm:leading-9">
      “ስለ ንፍታሌምም እንዲህ አለ፦ ንፍታሌም በሞገስ ጠግቦአል፥ የእግዚአብሔርንም በረከት ተሞልቶአል፤ ባሕሩንና ደቡቡን ይወርሳል።”
    </blockquote>
    <footer className="mt-4 text-sm font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
      — ዘዳግም 33፥23
    </footer>
  </article>
)

export default ScriptureVerseCard
