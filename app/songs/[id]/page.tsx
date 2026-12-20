import SinglePageHeader from "../../components/SinglePageHeader"

const songSections = [
    {
        heading: "Verse 1",
        lines: [
            "Great is Thy faithfulness, O God my Father,",
            "There is no shadow of turning with Thee;",
            "Thou changest not, Thy compassions, they fail not;",
            "As Thou hast been, Thou forever wilt be.",
        ],
    },
    {
        heading: "Chorus",
        lines: [
            "Great is Thy faithfulness! Great is Thy faithfulness!",
            "Morning by morning new mercies I see;",
            "All I have needed Thy hand hath provided:",
            "Great is Thy faithfulness, Lord, unto me!",
        ],
    },
    {
        heading: "Verse 2",
        lines: [
            "Summer and winter, and springtime and harvest,",
            "Sun, moon and stars in their courses above,",
            "Join with all nature in manifold witness",
            "To Thy great faithfulness, mercy and love.",
        ],
    },
    {
        heading: "Verse 3",
        lines: [
            "Pardon for sin and a peace that endureth,",
            "Thine own dear presence to cheer and to guide;",
            "Strength for today and bright hope for tomorrow,",
            "Blessings all mine, with ten thousand beside!",
        ],
    },
]

const songDetails = ["Key: D", "3/4", "72 BPM"]

const SingleSongPage = () => (
    <>
        <SinglePageHeader title="Great Is Thy Faithfulness" />
        <main className="flex-1 bg-light-surface dark:bg-dark-surface px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-8 sm:px-6 sm:pt-12 lg:px-8">
            <article className="mx-auto max-w-3xl">
                <header className="mb-8 text-center sm:mb-10">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Hymn
                    </p>
                    <h1 className="font-serif text-3xl font-semibold leading-tight text-light-on-surface dark:text-dark-on-surface sm:text-4xl lg:text-5xl">
                        Great Is Thy Faithfulness
                    </h1>
                    <p className="mt-3 text-base font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Thomas O. Chisholm
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        {songDetails.map((detail) => (
                            <span
                                key={detail}
                                className="rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container px-4 py-2 text-sm font-medium text-light-on-surface-container dark:text-dark-on-surface-container"
                            >
                                {detail}
                            </span>
                        ))}
                    </div>
                </header>

                <div className="space-y-4 rounded-2xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 shadow-card sm:space-y-6 sm:p-8">
                    {songSections.map((section) => {
                        const sectionId = `section-${section.heading.toLowerCase().replace(" ", "-")}`
                        const isChorus = section.heading === "Chorus"

                        return (
                            <section
                                key={section.heading}
                                aria-labelledby={sectionId}
                                className={`rounded-xl p-4 sm:p-5 ${
                                    isChorus ? "border-l-4 border-gold bg-light-surface-elevated dark:bg-dark-surface-elevated" : ""
                                }`}
                            >
                                <h2
                                    id={sectionId}
                                    className="mb-3 text-sm font-semibold uppercase tracking-widest text-light-on-surface-variant dark:text-dark-on-surface-variant"
                                >
                                    {section.heading}
                                </h2>
                                <div className="space-y-1 font-serif text-lg leading-8 text-light-on-surface-container dark:text-dark-on-surface-container sm:text-xl sm:leading-9">
                                    {section.lines.map((line) => (
                                        <p key={line}>{line}</p>
                                    ))}
                                </div>
                            </section>
                        )
                    })}
                </div>
            </article>
        </main>
    </>
)

export default SingleSongPage
