import { Truck, Headphones, ShieldCheck } from "lucide-react";

const Features = () => {
  return (
    <div className="  bg-[#f2f5ff]    py-6 ">
     <div className="flex  justify-between w-[95%] mx-auto max-w-[1300px]">
              {/* Feature 1 */}
      <div className="flex items-center gap-3">
        <Truck className="w-10 h-10 text-gray-700" />
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Free Delivery</h3>
          <p className="text-sm text-gray-500">Free Cash On Delivery</p>
        </div>
      </div>

      {/* Feature 2 */}
      <div className="flex items-center gap-3">
        <Headphones className="w-10 h-10 text-gray-700" />
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Support 24/7</h3>
          <p className="text-sm text-gray-500">A Large Team Waiting For Support You</p>
        </div>
      </div>

      {/* Feature 3 */}
      <div className="flex items-center gap-3">
        <ShieldCheck className="w-10 h-10 text-gray-700" />
        <div>
          <h3 className="text-lg font-semibold text-gray-800">100% Authentic</h3>
          <p className="text-sm text-gray-500">All Products Build With  Quality</p>
        </div>
      </div>
     </div>
    </div>
  );
};

export default Features;
