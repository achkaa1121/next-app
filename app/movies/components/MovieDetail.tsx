import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/prisma";
import { ChevronLeft, Film, Star } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
interface MovieDetailProps {
  id: string;
}
export async function MovieDetail(props: MovieDetailProps) {
  const movie = await prisma.movie.findUnique({
    where: {
      id: props.id,
    },
  });
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-2">
        <Button variant="ghost" onClick={() => navigate(-1)} className="-ml-2">
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back
        </Button>
      </div>

      <main className="max-w-5xl mx-auto px-4 pb-12">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-64 shrink-0">
            <div className="w-full md:w-64 h-80 md:h-96 bg-muted rounded-xl overflow-hidden flex items-center justify-center shadow-sm">
              {movie?.poster && !imgError ? (
                <img
                  src={movie?.poster}
                  alt={movie?.title}
                  className="w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <Film className="w-20 h-20 text-muted-foreground" />
              )}
            </div>

            {movie?.imdb?.rating && (
              <div className="mt-4 border rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-3xl font-bold">
                    {movie?.imdb.rating}
                  </span>
                  <span className="text-muted-foreground text-sm self-end mb-1">
                    /10
                  </span>
                </div>
                <p className="text-muted-foreground text-xs">IMDb Rating</p>
                {movie?.imdb.votes && (
                  <p className="text-muted-foreground text-xs mt-0.5">
                    {movie?.imdb.votes.toLocaleString()} votes
                  </p>
                )}
              </div>
            )}
          </div>
          <div className="flex-1 space-y-5">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-2">
                {movie?.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-muted-foreground text-sm">
                {movie?.imdb?.rating && (
                  <span className="border px-2 py-0.5 rounded text-xs font-medium">
                    {movie?.imdb?.rating}
                  </span>
                )}
              </div>
            </div>

            {movie?.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((g) => (
                  <Badge key={g} variant="secondary">
                    {g}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
