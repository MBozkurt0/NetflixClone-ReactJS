import React from "react";

const List = ({ title, arr }) => {
  return (
    <div className="flex flex-col space-y-3">
      <h2 className="text-xl">{title}</h2>
      <div className="mt-5">
        {arr?.map((item, i) => (
          <span className="border border-white p-2 rounded-md" key={i}>
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default List;
