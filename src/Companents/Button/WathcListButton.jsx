import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToList } from "../../redux/actions/actionThunk";
import { Link } from "react-router-dom";
import { Plus, Minus } from "lucide-react";

const WathcListButton = ({ data }) => {
  console.log(data);
  const { list } = useSelector((state) => state.watchListREducer);
  const newList = Array.isArray(list) ? list : [list];

  const isAdded = newList.find((item) => item?.id === data?.id);
  console.log(list);
  const dispatch = useDispatch();
  return (
    <div>
      <Link
        onClick={() => dispatch(addToList(data, !isAdded))}
        className="inline-flex bg-blue-600 rounded-lg  text-white py-2 px-4"
      >
        {!isAdded ? (
          <>
            {" "}
            <Plus /> Listeye Ekle
          </>
        ) : (
          <>
            <Minus /> Listeden kaldır
          </>
        )}
      </Link>
    </div>
  );
};

export default WathcListButton;
