import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-[1300px]  w-[95%] mx-auto  grid grid-cols-1 md:grid-cols-3 gap-8 border-b  border-gray-700 pb-8">
        <div>
          <h3 className="text-white font-semibold mb-2">Discover FurniSpace</h3>
          <p className="text-sm leading-6">
            Welcome to a world where comfort meets style. Explore premium furniture
            crafted to make your home beautiful — with no compromise on quality.
          </p>
          <a href="#" className="text-sm text-blue-400 hover:underline mt-2 inline-block">
            Watch
          </a>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-2">Make it yours</h3>
          <p className="text-sm leading-6">
            Follow trends and collections that fit your taste. We'll keep you
            updated with the best designs right in your inbox.
          </p>
          <a href="#" className="text-sm text-blue-400 hover:underline mt-2 inline-block">
            Explore
          </a>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-2">Explore membership</h3>
          <p className="text-sm leading-6">
            Become part of the FurniSpace family. Get exclusive deals and early
            access to new arrivals curated by top designers.
          </p>
          <a href="#" className="text-sm text-blue-400 hover:underline mt-2 inline-block">
            Browse
          </a>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto  flex flex-col md:flex-row justify-between items-center mt-6 text-sm text-gray-400">
        <div className="text-white text-lg font-semibold">FurniCarft</div>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">About</a>
          <a href="#" className="hover:text-white transition">Help</a>
          <a href="#" className="hover:text-white transition">Legal</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
