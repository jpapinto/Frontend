export default function EcosystemSection() {
  return (
    <div>
      {/* Section 1 */}
      <section className="flex flex-col items-center bg-gray-100 p-16">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-800 text-center mb-10">
          Ecosystem
        </h2>

        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-6">
          <div className="flex-1 flex items-start gap-4">
            <h1 className="text-[14rem] md:text-[16rem] font-bold text-[#A3ADDB] leading-none tracking-wider">
              1
            </h1>
            <div className="flex">
              <div className="flex flex-col text-left justify-center pt-7">
                <h2 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                  Find & Filter Charging <br /> Stations
                </h2>
                <p className="text-2xl text-gray-600 mt-3">
                  Search for nearby stations on the map or <br /> by location.
                  Apply filters like charging <br /> speed, and price to find
                  your ideal charger.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-[0.8] justify-center items-center">
            <img
              src="https://placehold.co/800x500"
              alt="Placeholder"
              className="w-[180px] md:w-[200px] lg:w-[220px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="flex flex-col items-center p-16">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-6">
          <div className="flex flex-[0.8] justify-center items-center gap-16">
            <img
              src="https://placehold.co/800x500"
              alt="Placeholder"
              className="w-[180px] md:w-[200px] lg:w-[220px] object-contain"
            />
            <img
              src="https://placehold.co/800x500"
              alt="Placeholder"
              className="w-[180px] md:w-[200px] lg:w-[220px] object-contain"
            />
          </div>

          <div className="flex-1 flex items-start gap-4">
            <h1 className="text-[14rem] md:text-[16rem] font-bold text-[#A3ADDB] leading-none tracking-wider">
              2
            </h1>

            <div className="flex flex-col text-left pt-7">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Book and Unlock
              </h2>
              <p className="text-2xl text-gray-600 mt-3">
                Select your preferred time slot and confirm <br /> your booking.
                When you arrive, unlock the <br /> charger directly from the app
                to start your <br /> session.
              </p>
              <div className="mt-12"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="flex flex-col items-center bg-gray-100 p-16">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-6">
          <div className="flex-1 flex items-start gap-4">
            <h1 className="text-[14rem] md:text-[16rem] font-bold text-[#A3ADDB] leading-none tracking-wider">
              3
            </h1>

            <div className="flex flex-col text-left pt-7">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Monitor, Pay & <br /> Track History
              </h2>
              <p className="text-2xl text-gray-600 mt-3">
                Monitor your charging progress in real time, <br /> pay securely
                in-app, and view your charging <br /> history to keep track of
                your energy use and <br /> spending.
              </p>
            </div>
          </div>

          <div className="flex flex-[0.8] justify-center items-center gap-16">
            <img
              src="https://placehold.co/800x500"
              alt="Placeholder"
              className="w-[180px] md:w-[200px] lg:w-[220px] object-contain"
            />
            <img
              src="https://placehold.co/800x500"
              alt="Placeholder"
              className="w-[180px] md:w-[200px] lg:w-[220px] object-contain"
            />
            <img
              src="https://placehold.co/800x500"
              alt="Placeholder"
              className="w-[180px] md:w-[200px] lg:w-[220px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 4 */}
      <section className="flex flex-col items-center p-16">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-6">
          <div className="flex-1 flex justify-center items-center">
            <img
              src="https://placehold.co/800x500"
              alt="Placeholder"
              className="max-w-sm md:max-w-md lg:max-w-lg object-contain"
            />
          </div>

          <div className="flex-1 flex items-start gap-4">
            <h1 className="text-[14rem] md:text-[16rem] font-bold text-[#A3ADDB] leading-none tracking-wider">
              4
            </h1>

            <div className="flex flex-col text-left pt-7">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Smart Station Management
              </h2>
              <p className="text-2xl text-gray-600 mt-3">
                Monitor station performance in real time. <br /> Activate or
                deactivate chargers, and resolve <br /> operational issues to
                ensure a seamless <br /> charging experience for all users.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
