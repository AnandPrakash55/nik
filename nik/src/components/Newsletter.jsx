const Newsletter = () => (
  <section className="p-8 text-center">
    <h2 className="text-2xl font-bold mb-4">
      Sign Up for <span className="text-red-500">Updates</span> & Newsletter
    </h2>
    <form className="flex justify-center">
      <input
        type="email"
        placeholder="subscribe@nike.com"
        className="border px-4 py-2 rounded-l w-64"
      />
      <button className="bg-red-500 text-white px-6 py-2 rounded-r">Sign Up</button>
    </form>
  </section>
);

export default Newsletter;
