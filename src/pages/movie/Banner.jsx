import React from "react";

const Banner = ({ data }) => {
  return (
    <div className="h-[30vh] md:h-[45vh] relative">
      <img
        src={`https://image.tmdb.org/t/p/original${data?.backdrop_path}`}
        alt="img"
        className="object-cover size-full blur-[1px]"
      />
      <span className="text-shadow-white/45 text-4xl max-sm:text-2xl font-bold text-gray-600 absolute inset-0 w-full grid place-items-center">
        {data?.title}
      </span>
    </div>
  );
};

export default Banner;
