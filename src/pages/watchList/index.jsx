import { BookMinus } from "lucide-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { addToList } from "../../redux/actions/actionThunk";
import Error from "../../Companents/error/Error";
import Loading from "../../Companents/loading/Loading";

const WatchList = () => {
  const { list, isLoading, isError } = useSelector(
    (state) => state.watchListREducer
  );
  const dispatch = useDispatch();
  const handleDelete = (item) => {
    dispatch(addToList(item, false));
  };

  if (isError) {
    return <Error data={isError} />;
  }
  if (isLoading) {
    return <Loading />;
  }
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
      {list?.map((item) => (
        <div key={item.id} className="relative">
          <Link to={`/movie/${item.id}`}>
            <img
              src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`}
              className="rounded-lg object-cover"
            />
          </Link>
          <span>{item.title}</span>
          <span
            onClick={() => handleDelete(item)}
            className="cursor-pointer font-bold absolute top-1 right-1 text-red-500 text-xs bg-white p-1 rounded-full"
          >
            <BookMinus />
          </span>
        </div>
      ))}
    </div>
  );
};

export default WatchList;
