const testimonials = [
  {
    name: "Morich Brown",
    text: "The attention to detail exceeded my expectations.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdi2qLfhGJ7TKsOG3QFcMdLSWn6kg6jobLPA&s",
  },
  {
    name: "Lota Mongeskar",
    text: "The product not only met but exceeded my expectations.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCV6AGlU50VLuImHcJXbYCT1hRe_fa_EbZqw&s",
  },
];

const Testimonials = () => (
  <section className="p-8 bg-gray-50 text-center">
    <h2 className="text-3xl font-bold mb-4">
      What Our <span className="text-red-500">Customers</span> Say?
    </h2>
    <p className="text-gray-600 mb-8">
      Hear genuine stories from our satisfied customers.
    </p>
    <div className="flex flex-col md:flex-row gap-6 justify-center">
      {testimonials.map(t => (
        <div key={t.name} className="bg-white p-6 rounded shadow w-full md:w-1/3">
          <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full mx-auto mb-4" />
          <p className="text-gray-600 mb-4">"{t.text}"</p>
          <p className="text-yellow-500">★ (4.5)</p>
          <p className="font-semibold">{t.name}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;
