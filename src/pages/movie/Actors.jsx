import React from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";

const Actors = ({ data }) => {
  console.log(data);

  const profile = (item) => {
    return item.profile_path
      ? `https://image.tmdb.org/t/p/original${item.profile_path}`
      : item.gender === 1
      ? "/man.jpg"
      : item.gender === 2
      ? "/woman.jpg"
      : "/default.webp";
  };
  return (
    <div>
      <Splide
        options={{
          autoWidth: true,
          pagination: false,
          gap: "1rem",
          rewind: true,
        }}
      >
        {data?.map((item) => {
          return (
            <SplideSlide key={item.id}>
              <img
                src={profile(item)}
                alt="Profile"
                className="w-[300px] h-full"
              />
              <span className="text-lg text-center absolute -bottom-0 bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700 rounded-md p-2">
                {item.name}
              </span>
            </SplideSlide>
          );
        })}
      </Splide>
    </div>
  );
};

export default Actors;
