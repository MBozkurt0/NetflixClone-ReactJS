import React from "react";
import { useEffect, useState } from "react";
import { api } from "../../Utils/api";
import "@splidejs/react-splide/css";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import { Link } from "react-router-dom";

const Slide = ({ item }) => {
  const [data, steData] = useState();
  useEffect(() => {
    api
      .get(`/discover/movie?with_genres=${item.id}`)
      .then((res) => steData(res.data.results));
  }, [item]);
  return (
    <div className="w-full my-8">
      <Splide
        options={{
          rewind: true,
          autoWidth: true,
          autoHeight: true,
          perPage: 4,
          gap: "1rem",
        }}
        aria-label="My Favorite Images"
      >
        {data?.map((item) => (
          <SplideSlide key={item.id}>
            <Link to={`/movie/${item.id}`}>
              <img
                src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`}
                alt="img"
                className="object-cover max-w-[300px] h-[350px]"
              />
            </Link>
          </SplideSlide>
        ))}
      </Splide>
    </div>
  );
};

export default React.memo(Slide);
