import { ArrowBigLeft, Minus } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

import WathcListButton from "../../Companents/Button/WathcListButton";

const Buttons = ({ data }) => {
  console.log(data);

  return (
    <div className=" mb-10">
      <div className="w-full flex items-center justify-between ">
        <Link
          to={-1}
          className=" px-4 py-2 rounded-md bg-gray-500 text-white inline-flex"
        >
          <ArrowBigLeft />
          Geri
        </Link>

        <WathcListButton data={data} />
      </div>
    </div>
  );
};

export default Buttons;
