import {
  BookAIcon,
  BookMarked,
  BookMarkedIcon,
  LucideBookMarked,
} from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const { list } = useSelector((state) => state.watchListREducer);
  return (
    <header className="flex items-center justify-between mb-8 py-3">
      <Link to={"/"} className="max-w-[150px]">
        <img
          src="https://pngimg.com/uploads/netflix/netflix_PNG25.png"
          alt="Netflix-png"
          className="w-full object-cover"
        />
      </Link>
      <div className="flex items-center justify-center space-x-5">
        <Link to={"/watchlist"} className="relative cursor-pointer">
          <LucideBookMarked className="size-7" />
          <span className="absolute size-5 rounded-full bg-red-500 -top-3 -right-2 flex items-center justify-center">
            {list?.length}
          </span>
        </Link>
        <span>İzleme Listesi</span>
      </div>
    </header>
  );
};

export default Header;
