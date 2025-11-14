"use client";

import Image from "next/image";
import Link from "next/link";
import { Movie } from "@/types/movie";

export default function MovieCard({ movie }: { movie: Movie }) {
  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : null;
  return (
    <Link href={`/movie/${movie.id}`} className="block">
      <div className="min-w-[140px] md:min-w-[160px] transition transform hover:scale-105">
        <div className="relative w-[140px] md:w-[160px] h-[210px] md:h-[240px] rounded overflow-hidden bg-gray-800">
          {poster ? (
            <Image src={poster} alt={movie.title} fill style={{ objectFit: "cover" }} />
          ) : (
            <div className="w-full h-full bg-gray-700" />
          )}
        </div>
        <p className="mt-2 text-sm line-clamp-2">{movie.title}</p>
      </div>
    </Link>
  );
}

