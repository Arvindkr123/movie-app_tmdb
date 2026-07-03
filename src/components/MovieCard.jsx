import Image from "next/image";
import Link from "next/link";
import React from "react";

const MovieCard = ({ posterPath, title, description, id }) => {
  return (
    <Link href={`/movie/${id}`}>
      <div className="group cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
        <div className="relative h-[420px] w-full overflow-hidden">
          <Image
            src={`https://image.tmdb.org/t/p/w500${posterPath}`}
            alt={title}
            fill
            className="object-center transition-transform duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/50" />
        </div>

        <div className="space-y-2 p-4">
          <h2 className="line-clamp-1 text-xl font-bold text-white">
            {title}
          </h2>

          <p className="line-clamp-3 text-sm text-gray-400">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;