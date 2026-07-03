import Image from "next/image";
import Link from "next/link";
import { fetchWithRetry } from "@/lib/fetchWithRetry";

export const revalidate = 30;

export async function generateStaticParams() {
    const url = 'https://api.themoviedb.org/3/movie/popular?language=en-US';
    const options = {
      method: 'GET',
      headers: { accept: 'application/json', Authorization: `Bearer ${process.env.ACCESS_TOKEN}` }
    };
    const res = await fetchWithRetry(url, options);
    const data = await res.json();
    return data.results.map((m) => ({ id: String(m.id) }));
}

const fetchMovieDetails = async (id) => {
    const url = `https://api.themoviedb.org/3/movie/${id}?language=en-US`;

    const res = await fetchWithRetry(url, {
        headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
        },
    });

    if (!res.ok) {
        throw new Error("Failed to fetch movie details");
    }

    return res.json();
};

const MovieDetails = async ({ params }) => {
    const { id } = await params;
    const movie = await fetchMovieDetails(id);

    return (
        <div className="min-h-screen bg-slate-950 text-white">
            {/* Backdrop */}
            <div className="relative h-[500px] w-full">
                <Image
                    src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                    alt={movie.title}
                    fill
                    priority
                    className="object-contain sm:object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
            </div>

            {/* Content */}
            <div className="mx-auto -mt-52 flex max-w-7xl flex-col gap-10 px-6 pb-10 md:flex-row">
                {/* Poster */}
                <div className="relative h-[520px] w-[350px] overflow-hidden rounded-xl shadow-2xl">
                    <Image
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Details */}
                <div className="flex-1 pt-0 sm:pt-56">
                    <Link
                        href="/"
                        className="mb-6 inline-block rounded-lg bg-red-600 px-4 py-2 transition hover:bg-red-700"
                    >
                        ← Back
                    </Link>

                    <h1 className="mb-3 text-5xl font-bold">{movie.title}</h1>

                    {movie.tagline && (
                        <p className="mb-6 text-xl italic text-gray-400">
                            "{movie.tagline}"
                        </p>
                    )}

                    {/* Badges */}
                    <div className="mb-8 flex flex-wrap gap-3">
                        <span className="rounded-full bg-yellow-500 px-4 py-2 font-semibold text-black">
                            ⭐ {movie.vote_average.toFixed(1)}
                        </span>

                        <span className="rounded-full bg-slate-800 px-4 py-2">
                            📅 {movie.release_date}
                        </span>

                        <span className="rounded-full bg-slate-800 px-4 py-2">
                            ⏱ {movie.runtime} min
                        </span>

                        <span className="rounded-full bg-slate-800 px-4 py-2">
                            🌍 {movie.original_language.toUpperCase()}
                        </span>
                    </div>

                    {/* Genres */}
                    <div className="mb-8 flex flex-wrap gap-3">
                        {movie.genres.map((genre) => (
                            <span
                                key={genre.id}
                                className="rounded-full bg-red-600 px-4 py-2 text-sm font-medium"
                            >
                                {genre.name}
                            </span>
                        ))}
                    </div>

                    {/* Overview */}
                    <div className="mb-10">
                        <h2 className="mb-3 text-3xl font-semibold">Overview</h2>

                        <p className="max-w-4xl leading-8 text-gray-300">
                            {movie.overview}
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <div className="rounded-xl bg-slate-900 p-5">
                            <h3 className="text-sm text-gray-400">Popularity</h3>
                            <p className="mt-2 text-2xl font-bold">
                                {movie.popularity.toFixed(1)}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-900 p-5">
                            <h3 className="text-sm text-gray-400">Votes</h3>
                            <p className="mt-2 text-2xl font-bold">
                                {movie.vote_count}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-900 p-5">
                            <h3 className="text-sm text-gray-400">Budget</h3>
                            <p className="mt-2 text-2xl font-bold">
                                ${movie.budget.toLocaleString()}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-900 p-5">
                            <h3 className="text-sm text-gray-400">Revenue</h3>
                            <p className="mt-2 text-2xl font-bold">
                                ${movie.revenue.toLocaleString()}
                            </p>
                        </div>
                    </div>

                    {/* Production Companies */}
                    <div className="mt-10">
                        <h2 className="mb-4 text-2xl font-semibold">
                            Production Companies
                        </h2>

                        <div className="flex flex-wrap gap-3">
                            {movie.production_companies.map((company) => (
                                <span
                                    key={company.id}
                                    className="rounded-lg bg-slate-800 px-4 py-2"
                                >
                                    {company.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;