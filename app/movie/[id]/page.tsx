import Image from "next/image";
import { fetchMovieById } from "@/lib/tmdb";
import { Movie } from "@/types/movie";

type Props = { params: { id: string } };

export default async function MoviePage({ params }: Props) {
  const movieData = await fetchMovieById(params.id);
  const movie: Movie = movieData;

  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/original${movie.poster_path}` : null;
  const backdrop = movie.backdrop_path ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` : null;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-[360px_1fr] gap-8">
        <div className="relative w-full h-96 rounded overflow-hidden">
          {poster ? (
            <Image src={poster} alt={movie.title} fill style={{ objectFit: "cover" }} />
          ) : (
            <div className="bg-gray-800 w-full h-full" />
          )}
        </div>

        <div>
          {backdrop && (
            <div className="relative h-48 w-full rounded overflow-hidden mb-4">
              <Image src={backdrop} alt={`${movie.title} backdrop`} fill style={{ objectFit: "cover" }} />
              <div className="absolute inset-0 bg-black/40" />
            </div>
          )}

          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="text-sm text-muted-foreground mt-1">{movie.release_date}</p>
          <p className="mt-4 text-gray-200 leading-relaxed">{movie.overview}</p>

          <div className="mt-6 flex gap-3 flex-wrap">
            <div className="px-3 py-1 bg-white/5 rounded">{`Rating: ${movie.vote_average ?? "N/A"}`}</div>
            {movie.genres?.map((g) => (
              <div key={g.id} className="px-3 py-1 bg-white/5 rounded">
                {g.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
