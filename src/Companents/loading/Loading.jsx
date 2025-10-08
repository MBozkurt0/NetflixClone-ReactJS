import { Loader2 } from "lucide-react";
import React from "react";

const Loading = () => {
  return (
    <div className="text-center flex items-center justify-center mt-28">
      <Loader2 className="text-red-500 animate-spin size-7" />
    </div>
  );
};

export default Loading;
