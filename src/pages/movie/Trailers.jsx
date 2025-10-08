import React, { useMemo } from "react";
import ReactPlayer from "react-player";
import { Splide, SplideSlide } from "@splidejs/react-splide";

const Trailers = ({ data }) => {
  const updatedData = useMemo(() => {
    return data?.slice(0, 10);
  }, [data]);
  return (
    <div className="mt-10">
      <Splide
        options={{
          autoWidth: true,
          pagination: false,
          gap: "1rem",
          rewind: true,
        }}
      >
        {updatedData?.map((item) => {
          return (
            <SplideSlide key={item.id}>
              <ReactPlayer
                controls={true}
                src={`https://www.youtube.com/watch?v=${item.key}`}
              />
            </SplideSlide>
          );
        })}
      </Splide>
    </div>
  );
};

export default Trailers;
