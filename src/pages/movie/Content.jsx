import React from "react";
import List from "./list";
import millify from "millify";

const Content = ({ data }) => {
  console.log(data);
  return (
    <div className="my-10 grid md:grid-cols-2 gap-5 md:gap-10">
      <div className="flex flex-col space-y-5">
        <List title={"Kategoriler"} arr={data?.genres} />
        <List title={"Konuşulan Diller"} arr={data?.spoken_languages} />
        <List title={"Yapım Şirketleri"} arr={data?.production_companies} />
        <List title={"Yapımcı Ülkeler"} arr={data?.production_countries} />
      </div>
      <div className="flex flex-col gap-5">
        <p>{data?.overview}</p>
        <p>
          <span>Bütçe:</span>
          <span className="text-green-500 font-semibold">
            {data?.budget === 0 ? "Bilinmiyor" : "$" + millify(data?.budget)}
          </span>
        </p>
        <p>
          <span>Gelir:</span>
          <span className="text-green-500 font-semibold">
            {data?.budget === 0 ? "Bilinmiyor" : "$" + millify(data?.revenue)}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Content;
