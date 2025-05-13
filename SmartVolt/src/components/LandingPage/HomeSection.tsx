export default function HomeSection() {
  return (
    <section className="flex flex-col items-center bg-gray-100 p-16 pb-8 relative">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-8">
        <div className="flex-1 flex flex-col gap-10 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-gray-800">
            <span className="text-blue-800">Powering Your Journey,</span>
            <br />
            <span>One Charge at a Time.</span>
          </h1>
          <p className="text-2xl text-gray-600">
            <strong>Find. Book. Charge. Go.</strong> SmartVolt makes electric
            vehicle charging effortless. Discover nearby stations, reserve your
            slot, monitor your charging in real time, and pay seamlessly - all
            in one platform. Drive smarter, charge faster.
          </p>
        </div>
        <div className="flex-1 flex justify-center items-center">
          <img
            src="https://placehold.co/800x500"
            alt="Data Graph Illustration"
            className="max-w-sm md:max-w-md lg:max-w-lg object-contain"
          />
        </div>
      </div>
      <div className="w-1/12 h-1 bg-blue-primary mt-16" />
    </section>
  );
}
