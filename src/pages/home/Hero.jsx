import React, { useEffect, useState } from "react";
import { api } from "../../Utils/api";
import Loading from "../../Companents/loading/Loading";
import Error from "../../Companents/error/Error";
import { Play, Plus } from "lucide-react";
import WathcListButton from "../../Companents/Button/WathcListButton";

const Hero = () => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .get("/movie/popular?language=en")
      .then((res) => {
        const i = Math.round(Math.random() * 19);
        return setData(res.data.results[i]);
      })
      .catch((err) => setErr(err.message))
      .finally(() => setLoading(false));
  }, []);
  console.log(data);
  if (loading) {
    return <Loading />;
  }
  if (err) {
    return <Error />;
  }
  return (
    <div className="grid md:grid-cols-2 gap-5 items-center justify-center px-8">
      <div className="flex flex-col space-y-8 items-center ">
        <h1 className="text-4xl font-bold">{data?.original_title}</h1>
        <p className="text-gray-500">{data?.overview}</p>
        <p>
          IMDB:{" "}
          <span className="text-yellow-500">
            {data?.vote_average
              ? data?.vote_average
              : "Henüz puanlama yapılmadı"}
          </span>
        </p>
        <div className="flex items-center justify-center  space-x-6">
          <button className="flex py-2 px-6 space-x-3 bg-red-500 text-white rounded-lg">
            <Play /> Film İzle
          </button>
          <WathcListButton data={data} />
        </div>
      </div>
      <div className="max-w-[550px]">
        <img
          src={`https://image.tmdb.org/t/p/original${data?.backdrop_path}`}
          alt={"img"}
          className="drop-shadow-[0_0_20px_#60a5fa] rounded-lg w-full object-cover"
        />
      </div>
    </div>
  );
};

export default Hero;
