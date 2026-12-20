"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"

const HEADING_OPTIONS = [
    ...Array.from({ length: 10 }, (_, index) => `Verse ${index + 1}`),
    "Chorus",
    "Pre-Chorus",
    "Bridge",
    "Intro",
    "Outro",
    "Tag",
    "Custom",
]

type SongDetails = {
    title: string
    writer: string
    genre: string
    category: string
    key: string
    timeSignature: string
    bpm: string
}

type LyricLine = {
    id: number
    text: string
}

type SongSection = {
    id: number
    heading: string
    customHeading: string
    lines: LyricLine[]
}

const inputClassName =
    "min-h-11 w-full rounded-xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container px-3 text-sm text-light-on-surface-container dark:text-dark-on-surface-container placeholder:text-light-placeholder dark:placeholder:text-dark-placeholder focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-gold"

const labelClassName = "grid gap-1.5 text-sm font-medium text-light-on-surface dark:text-dark-on-surface"

const AddSongPage = () => {
    const [details, setDetails] = useState<SongDetails>({
        title: "",
        writer: "",
        genre: "",
        category: "Hymn",
        key: "",
        timeSignature: "",
        bpm: "",
    })
    const [sections, setSections] = useState<SongSection[]>([
        { id: 1, heading: "Verse 1", customHeading: "", lines: [{ id: 1, text: "" }] },
    ])
    const nextSectionId = useRef(2)
    const nextLineId = useRef(2)

    const updateDetails = (field: keyof SongDetails, value: string) => {
        setDetails((current) => ({ ...current, [field]: value }))
    }

    const updateSection = (sectionId: number, update: (section: SongSection) => SongSection) => {
        setSections((current) =>
            current.map((section) => section.id === sectionId ? update(section) : section)
        )
    }

    const addSection = () => {
        const sectionId = nextSectionId.current++
        const lineId = nextLineId.current++
        setSections((current) => {
            const verseCount = current.filter((section) => section.heading.startsWith("Verse ")).length
            const heading = `Verse ${Math.min(verseCount + 1, 10)}`
            return [
                ...current,
                {
                    id: sectionId,
                    heading,
                    customHeading: "",
                    lines: [{ id: lineId, text: "" }],
                },
            ]
        })
    }

    const addLine = (sectionId: number) => {
        const lineId = nextLineId.current++
        updateSection(sectionId, (section) => ({
            ...section,
            lines: [...section.lines, { id: lineId, text: "" }],
        }))
    }

    return (
        <main className="flex-1 px-4 py-7 text-light-on-surface dark:text-dark-on-surface sm:px-6 sm:py-9">
            <div className="mx-auto max-w-6xl">
                <Link
                    href="/songs"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full pr-3 text-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors hover:text-light-on-surface dark:hover:text-dark-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                    <ArrowLeft size={18} aria-hidden="true" />
                    Back to songs
                </Link>

                <header className="mb-7 mt-5">
                    <h1 className="text-3xl font-bold sm:text-4xl">Add a song</h1>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant sm:text-base">
                        Add the song details and build its lyrics one section and line at a time.
                    </p>
                </header>

                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
                    <div className="space-y-5">
                        <section
                            aria-labelledby="song-details-heading"
                            className="rounded-2xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 shadow-soft sm:p-6"
                        >
                            <h2 id="song-details-heading" className="text-lg font-semibold">
                                Song details
                            </h2>
                            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                <label className={`${labelClassName} sm:col-span-2`}>
                                    Song title
                                    <input
                                        value={details.title}
                                        onChange={(event) => updateDetails("title", event.target.value)}
                                        placeholder="Enter the song title"
                                        className={inputClassName}
                                    />
                                </label>
                                <label className={labelClassName}>
                                    Writer / composer
                                    <input
                                        value={details.writer}
                                        onChange={(event) => updateDetails("writer", event.target.value)}
                                        placeholder="Name of the writer"
                                        className={inputClassName}
                                    />
                                </label>
                                <label className={labelClassName}>
                                    Genre
                                    <input
                                        value={details.genre}
                                        onChange={(event) => updateDetails("genre", event.target.value)}
                                        placeholder="e.g. Gospel, Rock"
                                        className={inputClassName}
                                    />
                                </label>
                                <label className={labelClassName}>
                                    Category
                                    <select
                                        value={details.category}
                                        onChange={(event) => updateDetails("category", event.target.value)}
                                        className={inputClassName}
                                    >
                                        <option>Hymn</option>
                                        <option>Gospel</option>
                                        <option>Worship</option>
                                        <option>Traditional</option>
                                        <option>Other</option>
                                    </select>
                                </label>
                                <label className={labelClassName}>
                                    Key
                                    <input
                                        value={details.key}
                                        onChange={(event) => updateDetails("key", event.target.value)}
                                        placeholder="e.g. D Major"
                                        className={inputClassName}
                                    />
                                </label>
                                <label className={labelClassName}>
                                    Time signature
                                    <input
                                        value={details.timeSignature}
                                        onChange={(event) => updateDetails("timeSignature", event.target.value)}
                                        placeholder="e.g. 3/4"
                                        className={inputClassName}
                                    />
                                </label>
                                <label className={labelClassName}>
                                    Tempo (BPM)
                                    <input
                                        type="number"
                                        min="1"
                                        max="300"
                                        value={details.bpm}
                                        onChange={(event) => updateDetails("bpm", event.target.value)}
                                        placeholder="e.g. 72"
                                        className={inputClassName}
                                    />
                                </label>
                            </div>
                        </section>

                        <section aria-labelledby="lyrics-heading" className="space-y-4">
                            <div className="flex items-end justify-between gap-3">
                                <div>
                                    <h2 id="lyrics-heading" className="text-lg font-semibold">Lyrics</h2>
                                    <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                        Add as many sections and lines as the song needs.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={addSection}
                                    className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container px-3 text-sm font-semibold text-light-on-surface-container dark:text-dark-on-surface-container transition-colors hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                                >
                                    <Plus size={17} aria-hidden="true" />
                                    <span className="hidden sm:inline">Add section</span>
                                    <span className="sm:hidden">Section</span>
                                </button>
                            </div>

                            {sections.map((section, sectionIndex) => (
                                <section
                                    key={section.id}
                                    aria-labelledby={`section-editor-${section.id}`}
                                    className="rounded-2xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-4 shadow-soft sm:p-5"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <h3 id={`section-editor-${section.id}`} className="text-base font-semibold">
                                            Section {sectionIndex + 1}
                                        </h3>
                                        <button
                                            type="button"
                                            onClick={() => setSections((current) => current.filter((item) => item.id !== section.id))}
                                            aria-label={`Remove section ${sectionIndex + 1}`}
                                            className="flex h-10 w-10 items-center justify-center rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors hover:bg-light-chip dark:hover:bg-dark-chip hover:text-error dark:hover:text-dark-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                                        >
                                            <Trash2 size={18} aria-hidden="true" />
                                        </button>
                                    </div>
                                    <label className={`${labelClassName} mt-2`}>
                                        Section heading
                                        <select
                                            value={section.heading}
                                            onChange={(event) => updateSection(section.id, (current) => ({
                                                ...current,
                                                heading: event.target.value,
                                            }))}
                                            className={inputClassName}
                                        >
                                            {HEADING_OPTIONS.map((heading) => (
                                                <option key={heading}>{heading}</option>
                                            ))}
                                        </select>
                                    </label>
                                    {section.heading === "Custom" && (
                                        <label className={`${labelClassName} mt-3`}>
                                            Custom heading
                                            <input
                                                value={section.customHeading}
                                                onChange={(event) => updateSection(section.id, (current) => ({
                                                    ...current,
                                                    customHeading: event.target.value,
                                                }))}
                                                placeholder="Enter a section name"
                                                className={inputClassName}
                                            />
                                        </label>
                                    )}

                                    <div className="mt-4 space-y-3">
                                        {section.lines.map((line, lineIndex) => (
                                            <div key={line.id} className="flex items-start gap-2">
                                                <label className="sr-only" htmlFor={`line-${section.id}-${line.id}`}>
                                                    {section.heading} lyric line {lineIndex + 1}
                                                </label>
                                                <textarea
                                                    id={`line-${section.id}-${line.id}`}
                                                    value={line.text}
                                                    onChange={(event) => updateSection(section.id, (current) => ({
                                                        ...current,
                                                        lines: current.lines.map((item) =>
                                                            item.id === line.id ? { ...item, text: event.target.value } : item
                                                        ),
                                                    }))}
                                                    rows={2}
                                                    placeholder={`Lyric line ${lineIndex + 1}`}
                                                    className="min-h-11 w-full resize-y rounded-xl border border-light-outline dark:border-dark-outline bg-light-surface-elevated dark:bg-dark-surface-elevated px-3 py-2.5 text-sm leading-6 text-light-on-surface-elevated dark:text-dark-on-surface-elevated placeholder:text-light-placeholder dark:placeholder:text-dark-placeholder focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-gold"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => updateSection(section.id, (current) => ({
                                                        ...current,
                                                        lines: current.lines.filter((item) => item.id !== line.id),
                                                    }))}
                                                    aria-label={`Remove lyric line ${lineIndex + 1} from ${section.heading}`}
                                                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors hover:bg-light-chip dark:hover:bg-dark-chip hover:text-error dark:hover:text-dark-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                                                >
                                                    <Trash2 size={17} aria-hidden="true" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => addLine(section.id)}
                                        className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-light-on-surface dark:text-dark-on-surface transition-colors hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                                    >
                                        <Plus size={17} aria-hidden="true" />
                                        Add lyric line
                                    </button>
                                </section>
                            ))}
                        </section>
                    </div>

                    <aside
                        aria-labelledby="preview-heading"
                        className="rounded-2xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 shadow-soft sm:p-6 lg:sticky lg:top-24"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <h2 id="preview-heading" className="text-lg font-semibold">Live preview</h2>
                                <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Updates as you write</p>
                            </div>
                            <span className="rounded-full bg-light-chip dark:bg-dark-chip px-3 py-1 text-xs font-semibold text-light-on-chip dark:text-dark-on-chip">
                                Draft
                            </span>
                        </div>
                        <article className="mt-5 rounded-xl bg-light-surface-elevated dark:bg-dark-surface-elevated p-4 sm:p-5">
                            <header className="border-b border-light-outline dark:border-dark-outline pb-4 text-center">
                                <h3 className="font-serif text-xl font-semibold text-light-on-surface-elevated dark:text-dark-on-surface-elevated">
                                    {details.title.trim() || "Untitled song"}
                                </h3>
                                {details.writer.trim() && (
                                    <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">{details.writer}</p>
                                )}
                                <div className="mt-3 flex flex-wrap justify-center gap-2">
                                    {[details.key && `Key: ${details.key}`, details.timeSignature, details.bpm && `${details.bpm} BPM`]
                                        .filter((detail): detail is string => Boolean(detail))
                                        .map((detail) => (
                                            <span key={detail} className="rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container px-2.5 py-1 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                                {detail}
                                            </span>
                                        ))}
                                </div>
                            </header>
                            <div className="mt-4 space-y-5">
                                {sections.length === 0 && (
                                    <p className="py-5 text-center text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                        Add a lyric section to preview your song.
                                    </p>
                                )}
                                {sections.map((section) => {
                                    const heading = section.heading === "Custom"
                                        ? section.customHeading.trim() || "Custom section"
                                        : section.heading
                                    const visibleLines = section.lines.map((line) => line.text.trim()).filter(Boolean)

                                    return (
                                        <section key={section.id} aria-label={heading}>
                                            <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                                {heading}
                                            </h4>
                                            {visibleLines.length > 0 ? (
                                                <div className="space-y-1 font-serif text-base leading-7 text-light-on-surface-elevated dark:text-dark-on-surface-elevated">
                                                    {visibleLines.map((line, index) => <p key={`${section.id}-${index}`}>{line}</p>)}
                                                </div>
                                            ) : (
                                                <p className="text-sm italic text-light-placeholder dark:text-dark-placeholder">Lyrics will appear here.</p>
                                            )}
                                        </section>
                                    )
                                })}
                            </div>
                        </article>
                        <p className="mt-4 text-center text-xs leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            This draft is only in this page for now. It won&apos;t be saved.
                        </p>
                    </aside>
                </div>
            </div>
        </main>
    )
}

export default AddSongPage
