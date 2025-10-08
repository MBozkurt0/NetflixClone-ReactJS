import React, { useEffect, useState } from "react";
import { api } from "../../Utils/api";
import Loading from "../../Companents/loading/Loading";
import Error from "../../Companents/error/Error";
import Slide from "./Slide";

const Slider = () => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  useEffect(() => {
    setLoading(true);
    api
      .get("/genre/movie/list")
      .then((res) => setData(res.data.genres))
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
    <div className="mt-8">
      {data?.map((item) => (
        <div key={item.id} className="w-full">
          <h1 className="text-4xl font-bold mb-5 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            {item.name}
          </h1>
          <Slide item={item} />
        </div>
      ))}
    </div>
  );
};

export default Slider;
