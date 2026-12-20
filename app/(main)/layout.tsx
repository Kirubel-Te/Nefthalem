import { Suspense } from "react"
import type { ReactNode } from "react"
import Header from "../components/header"

const MainLayout = ({ children }: { children: ReactNode }) => (
  <>
    <div className="sticky top-0 z-50 shrink-0 border-b-0 border-light-outline dark:border-dark-outline bg-light-surface-elevated dark:bg-dark-surface-elevated">
      <Suspense fallback={null}>
        <Header />
      </Suspense>
    </div>
    <div className="flex flex-1 flex-col bg-light-surface dark:bg-dark-surface pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
      {children}
    </div>
  </>
)

export default MainLayout
