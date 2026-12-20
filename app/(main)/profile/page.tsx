import Link from "next/link"
import { CalendarDays, Heart, Music2, ShieldCheck } from "lucide-react"

const profileDetails = [
    { label: "Choir", value: "Nefthalem Choir", icon: Music2 },
    { label: "Membership", value: "Active member", icon: ShieldCheck },
    { label: "Member since", value: "2024", icon: CalendarDays },
]

const ProfilePage = () => (
    <main className="flex-1 px-4 py-8 text-light-on-surface dark:text-dark-on-surface sm:px-6 sm:py-10">
        <div className="mx-auto max-w-4xl">
            <header className="mb-6 sm:mb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Your account
                </p>
                <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Profile</h1>
            </header>

            <section
                aria-labelledby="member-name"
                className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white shadow-profile sm:p-8"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-14 h-48 w-48 rounded-full border-[24px] border-white/5"
                />
                <div className="relative flex items-center gap-5">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-white/10 text-3xl font-semibold text-gold">
                        K
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-medium text-white/70">Choir member</p>
                        <h2 id="member-name" className="mt-1 truncate text-2xl font-bold sm:text-3xl">
                            Kirubel
                        </h2>
                        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm text-white/90">
                            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                            Active
                        </p>
                    </div>
                </div>
            </section>

            <div className="mt-5 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
                <section
                    aria-labelledby="member-details-heading"
                    className="rounded-2xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 shadow-soft sm:p-6"
                >
                    <h2 id="member-details-heading" className="text-lg font-semibold">
                        Member details
                    </h2>
                    <dl className="mt-4 divide-y divide-light-outline dark:divide-dark-outline">
                        {profileDetails.map(({ label, value, icon: Icon }) => (
                            <div key={label} className="flex items-center gap-3 py-4 first:pt-2 last:pb-2">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-chip dark:bg-dark-chip text-light-on-chip dark:text-dark-on-chip">
                                    <Icon size={19} aria-hidden="true" />
                                </span>
                                <div>
                                    <dt className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">{label}</dt>
                                    <dd className="mt-0.5 font-medium">{value}</dd>
                                </div>
                            </div>
                        ))}
                    </dl>
                </section>

                <section
                    aria-labelledby="songbook-heading"
                    className="rounded-2xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 shadow-soft sm:p-6"
                >
                    <h2 id="songbook-heading" className="text-lg font-semibold">
                        Your songbook
                    </h2>
                    <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        A quick look at your music
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                        <Link
                            href="/songs"
                            className="rounded-xl bg-light-surface-elevated dark:bg-dark-surface-elevated p-4 transition-colors hover:bg-light-chip dark:hover:bg-dark-chip"
                        >
                            <Music2 size={20} className="text-light-on-surface-elevated dark:text-dark-on-surface-elevated" aria-hidden="true" />
                            <p className="mt-3 text-2xl font-bold">3</p>
                            <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Songs</p>
                        </Link>
                        <Link
                            href="/favorites"
                            className="rounded-xl bg-light-surface-elevated dark:bg-dark-surface-elevated p-4 transition-colors hover:bg-light-chip dark:hover:bg-dark-chip"
                        >
                            <Heart size={20} className="text-light-on-surface-elevated dark:text-dark-on-surface-elevated" aria-hidden="true" />
                            <p className="mt-3 text-2xl font-bold">4</p>
                            <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Favorites</p>
                        </Link>
                    </div>
                </section>
            </div>

            <p className="mt-5 text-center text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Singing together in faith and harmony.
            </p>
        </div>
    </main>
)

export default ProfilePage
