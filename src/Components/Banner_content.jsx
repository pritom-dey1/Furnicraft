import React from "react";
import Secondary_Button from "./Buttons/Secondary_Button";

const Banner_content = () => {
  return (
    <div className="w-[400px] absolute top-1/2 left-[60%] transform -translate-x-1/2 -translate-y-1/2 bg-[#3042668e] p-6 rounded-[10px]">
      <span className="text-white">New Arrival</span>
      <h1 className="text-4xl font-medium text-white">
        Discover Our <br /> New Collection
      </h1>
      <p className="text-white mb-1.5">
        Discover timeless craftsmanship and modern design with our exclusive
        range of furniture.
      </p>
      <Secondary_Button btntext={"Buy Now"}></Secondary_Button>
    </div>
  );
};

export default Banner_content;
