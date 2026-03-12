"use client";
import { MovieDetail } from "../components/MovieDetail";
export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <MovieDetail id={id} />
    </>
  );
}
