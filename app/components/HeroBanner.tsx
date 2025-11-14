import Image from "next/image";
import { Movie } from "@/types/movie";

export default function HeroBanner({ movie }: { movie: Movie | null }) {
  if (!movie) {
    return (
      <section className="relative h-72 md:h-96 rounded-lg overflow-hidden mb-6 bg-gradient-to-r from-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-gray-300">No hero available</div>
      </section>
    );
  }

  const backdrop = movie.backdrop_path ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` : null;

  return (
    <section className="relative h-72 md:h-96 rounded-lg overflow-hidden mb-6">
      {backdrop && (
        <Image src={backdrop} alt={movie.title} fill priority style={{ objectFit: "cover" }} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute bottom-6 left-6 text-white max-w-xl">
        <h2 className="text-2xl md:text-4xl font-bold">{movie.title}</h2>
        <p className="mt-2 text-sm md:text-base line-clamp-3">{movie.overview}</p>
      </div>
    </section>
  );
}

