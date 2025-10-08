import { MessageCircleWarning } from "lucide-react";
import React from "react";

const Error = ({ data }) => {
  return (
    <div className="flex flex-col items-center justify-center mt-28 space-y-5">
      <MessageCircleWarning className="size-10 text-yellow-500" />
      <p className="font-bold text-2xl">Üzgünüz bir hata oluştu</p>
      <p>{data}</p>
    </div>
  );
};

export default Error;
