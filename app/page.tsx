import HeroBanner from "@/components/HeroBanner";
import MovieRow from "@/components/MovieRow";
import { fetchPopular, fetchTopRated, fetchNowPlaying } from "@/lib/tmdb";
import { Movie } from "@/types/movie";

export default async function Home() {
  // Server-side fetches (no useEffect/useState)
  const [popularRes, topRes, nowRes] = await Promise.all([
    fetchPopular(),
    fetchTopRated(),
    fetchNowPlaying(),
  ]);

  const popular: Movie[] = popularRes?.results ?? [];
  const topRated: Movie[] = topRes?.results ?? [];
  const nowPlaying: Movie[] = nowRes?.results ?? [];

  const heroMovie = popular[0] ?? null;

  return (
    <div>
      <HeroBanner movie={heroMovie} />
      <section className="space-y-8 mt-6">
        <MovieRow movies={popular.slice(0, 12)} categoryTitle="Popular" />
        <MovieRow movies={topRated.slice(0, 12)} categoryTitle="Top Rated" />
        <MovieRow movies={nowPlaying.slice(0, 12)} categoryTitle="Now Playing" />
      </section>
    </div>
  );
}
