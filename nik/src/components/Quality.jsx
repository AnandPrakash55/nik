import React from "react";

const Quality = () => (
  <section className="flex flex-col md:flex-row items-center p-8">
    <div className="md:w-1/2">
      <h2 className="text-3xl font-bold mb-4">
        We Provide You <span className="text-red-500">Super Quality</span> Shoes
      </h2>
      <p className="text-gray-600 mb-4">
        Ensuring premium comfort and style, our meticulously crafted footwear is designed to elevate your experience.
      </p>
      <button className="bg-red-500 text-white px-6 py-2 rounded">Shop now</button>
    </div>
    <div className="md:w-1/2">
      <img
        src="https://lecatalog.com/media/wp-content/uploads/2013/07/Histoire-sneaker-popchartlab-6-lecatalog.com_.jpg"
        alt="Quality Shoe"
        className="w-full"
      />
    </div>
  </section>
);

export default Quality;


