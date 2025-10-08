import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../Utils/api";
import Buttons from "./Buttons";
import Banner from "./Banner";
import Content from "./Content";
import Actors from "./Actors";
import Trailers from "./Trailers";
import { TrendingUpDown } from "lucide-react";
import Loading from "../../Companents/loading/Loading";
import Error from "../../Companents/error/Error";

const Detail = () => {
  const { id } = useParams();
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const params = { append_to_response: "credits,videos" };

  useEffect(() => {
    setLoading(TrendingUpDown);
    api
      .get(`/movie/${id}`, { params })
      .then((res) => setData(res.data))
      .catch((err) => setErr(err))
      .finally(() => setLoading(false));
  }, [id]);

  console.log(data);

  if (loading) {
    return <Loading />;
  }
  if (err) {
    return <Error />;
  }

  return (
    <div className="">
      <Buttons data={data} />
      <Banner data={data} />
      <Content data={data} />
      <Actors data={data?.credits.cast} />
      <Trailers data={data?.videos.results} />
    </div>
  );
};

export default Detail;
