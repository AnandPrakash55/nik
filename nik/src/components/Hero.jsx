import React from "react";

const Hero = () => (
  <section className="flex flex-col md:flex-row items-center p-8">
    <div className="md:w-1/2 space-y-4">
      <p className="text-red-500">Our Summer Collections</p>
      <h2 className="text-4xl md:text-5xl font-bold">
        The New Arrival <span className="text-red-500">Nike</span> Shoes
      </h2>
      <p className="text-gray-600">
        Discover stylish Nike arrivals, quality comfort, and innovation for your active life.
      </p>
      <button className="bg-red-500 text-white px-6 py-2 rounded">Shop now</button>
      <div className="flex space-x-6 pt-6 text-center">
        <div>
          <p className="text-xl font-bold">1k+</p>
          <p className="text-sm text-gray-500">Brands</p>
        </div>
        <div>
          <p className="text-xl font-bold">500+</p>
          <p className="text-sm text-gray-500">Shops</p>
        </div>
        <div>
          <p className="text-xl font-bold">250k+</p>
          <p className="text-sm text-gray-500">Customers</p>
        </div>
      </div>
    </div>
    <div className="md:w-1/2">
      <img
        src="https://www.lego.com/cdn/cs/set/assets/blte5d69b66e69981e0/04_NIKE-AboutPage_CardContent_01.jpg?fit=crop&quality=80&width=375&dpr=1"
        alt="Nike Shoe"
        className="w-full"
      />
    </div>
  </section>
);

export default Hero;
