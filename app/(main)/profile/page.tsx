import Link from "next/link"
import { CalendarDays, Heart, Music2, ShieldCheck } from "lucide-react"

const profileDetails = [
    { label: "Choir", value: "Nefthalem Choir", icon: Music2 },
    { label: "Membership", value: "Active member", icon: ShieldCheck },
    { label: "Member since", value: "2024", icon: CalendarDays },
]

const ProfilePage = () => (
    <main className="flex-1 px-4 py-8 text-[#1B3764] sm:px-6 sm:py-10">
        <div className="mx-auto max-w-4xl">
            <header className="mb-6 sm:mb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#4C5F7C]">
                    Your account
                </p>
                <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Profile</h1>
            </header>

            <section
                aria-labelledby="member-name"
                className="relative overflow-hidden rounded-3xl bg-[#1B3764] p-6 text-white shadow-[0_8px_24px_rgba(27,55,100,0.12)] sm:p-8"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-14 h-48 w-48 rounded-full border-[24px] border-white/5"
                />
                <div className="relative flex items-center gap-5">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-[#FFCA42] bg-white/10 text-3xl font-semibold text-[#FFCA42]">
                        K
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-medium text-white/70">Choir member</p>
                        <h2 id="member-name" className="mt-1 truncate text-2xl font-bold sm:text-3xl">
                            Kirubel
                        </h2>
                        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm text-white/90">
                            <span className="h-2 w-2 rounded-full bg-[#FFCA42]" aria-hidden="true" />
                            Active
                        </p>
                    </div>
                </div>
            </section>

            <div className="mt-5 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
                <section
                    aria-labelledby="member-details-heading"
                    className="rounded-2xl border border-[#DCE3F0] bg-white p-5 shadow-[0_2px_8px_rgba(27,55,100,0.04)] sm:p-6"
                >
                    <h2 id="member-details-heading" className="text-lg font-semibold">
                        Member details
                    </h2>
                    <dl className="mt-4 divide-y divide-[#DCE3F0]">
                        {profileDetails.map(({ label, value, icon: Icon }) => (
                            <div key={label} className="flex items-center gap-3 py-4 first:pt-2 last:pb-2">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF0FF] text-[#1B3764]">
                                    <Icon size={19} aria-hidden="true" />
                                </span>
                                <div>
                                    <dt className="text-sm text-[#4C5F7C]">{label}</dt>
                                    <dd className="mt-0.5 font-medium">{value}</dd>
                                </div>
                            </div>
                        ))}
                    </dl>
                </section>

                <section
                    aria-labelledby="songbook-heading"
                    className="rounded-2xl border border-[#DCE3F0] bg-white p-5 shadow-[0_2px_8px_rgba(27,55,100,0.04)] sm:p-6"
                >
                    <h2 id="songbook-heading" className="text-lg font-semibold">
                        Your songbook
                    </h2>
                    <p className="mt-1 text-sm text-[#4C5F7C]">
                        A quick look at your music
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                        <Link
                            href="/songs"
                            className="rounded-xl bg-[#F6F8FC] p-4 transition-colors hover:bg-[#EDF0FF]"
                        >
                            <Music2 size={20} className="text-[#1B3764]" aria-hidden="true" />
                            <p className="mt-3 text-2xl font-bold">3</p>
                            <p className="mt-1 text-sm text-[#4C5F7C]">Songs</p>
                        </Link>
                        <Link
                            href="/favorites"
                            className="rounded-xl bg-[#F6F8FC] p-4 transition-colors hover:bg-[#EDF0FF]"
                        >
                            <Heart size={20} className="text-[#1B3764]" aria-hidden="true" />
                            <p className="mt-3 text-2xl font-bold">4</p>
                            <p className="mt-1 text-sm text-[#4C5F7C]">Favorites</p>
                        </Link>
                    </div>
                </section>
            </div>

            <p className="mt-5 text-center text-xs text-[#4C5F7C]">
                Singing together in faith and harmony.
            </p>
        </div>
    </main>
)

export default ProfilePage
