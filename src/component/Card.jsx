import React, { useState } from "react";


const ProductCard = ({img_value,h_value,p_value}) => {
  // const [Img_value,set_img_value]=useState(img_value);
  // const [P_value,set_p_value]=useState(p_value || "no msg found");
  // const [H_value,set_h_value]=useState(h_value || "no car heading")
  

  return (
    <div className="w-[380px] bg-white rounded-xl shadow-lg overflow-hidden">
      
      {/* Image */}
      <div className="h-[280px] overflow-hidden">
        <img
          src={img_value || "img none"}
          alt="non image"
          className="w-[110%] h-full object-cover -translate-x-[5%]"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h2 className="text-4xl font-semibold text-gray-800 ">
          {h_value || "heading none"}
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          {p_value || "p none"}
        </p>

        {/* <div className="flex items-center mt-4">
          <span className="font-bold text-gray-900">$20.00</span>

          <span className="ml-2 text-sm line-through text-gray-400">
            $25.00
          </span>

          <span className="ml-auto text-green-500 text-sm font-medium">
            20% off
          </span>
        </div> */}
      </div>

    </div>
  );
};

export default ProductCard;