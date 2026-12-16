
import { Suspense } from "react"

type SongPageProps = {
    params: Promise<{ id: string }>
}

const SongContent = async ({ params }: SongPageProps) => {
    const { id } = await params

    return (
        <main className="flex-1 p-4">
            <p>Single song page {id}</p>
        </main>
    )
}

const SingleSongPage = ({ params }: SongPageProps) => {
    return (
        <Suspense fallback={<main className="flex-1 p-4">Loading song...</main>}>
            <SongContent params={params} />
        </Suspense>
    )
}

export default SingleSongPage