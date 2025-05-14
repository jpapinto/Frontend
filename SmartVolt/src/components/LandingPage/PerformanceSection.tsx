import { AiOutlineUsergroupAdd } from "react-icons/ai";
import { AiOutlineStar } from "react-icons/ai";
import { RiBattery2ChargeFill } from "react-icons/ri";
import { BsFillLightningChargeFill } from "react-icons/bs";

export default function PerformanceSection() {
  return (
    <div className="grid grid-cols-10">
      <div></div>
      <section className="col-span-8 flex flex-col bg-gray-100 rounded-3xl border-gray-300 items-center p-20 mt-12 relative">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-8">
          <div className="flex-1 flex flex-col gap-10 text-center lg:text-left">
            <h1 className="text-2xl md:text-3xl xl:text-4xl font-bold text-gray-800">
              <span>Empowering you to drive </span>
              <br />
              <span>electric </span>
              <span className="text-blue-800">with confidence.</span>
            </h1>
            <p className="text-gray-600 text-2xl">This impact is made possible by delivering reliability, <br/> transparency, and smart charging for every journey.</p>
          </div>

          {/* Grid de ícones e textos */}
          <div className="flex-1 grid grid-cols-2 gap-8">
            {/* Item 1 */}
            <div className="flex items-center p-4 rounded-lg shadow-lg">
              <AiOutlineUsergroupAdd className="text-blue-800 text-4xl mr-4" />
              <div>
                <h2 className="text-2xl font-bold text-gray-800">84,523</h2>
                <p className="text-xl text-gray-600">Completed Sessions</p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-center p-4 rounded-lg shadow-lg">
              <RiBattery2ChargeFill className="text-blue-800 text-4xl mr-4" />
              <div>
                <h2 className="text-2xl font-bold text-gray-800">1,452</h2>
                <p className="text-xl text-gray-600">Charging Stations</p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-center p-4 rounded-lg shadow-lg">
              <AiOutlineStar className="text-blue-800 text-4xl mr-4" />
              <div>
                <h2 className="text-2xl font-bold text-gray-800">4.7</h2>
                <p className="text-xl text-gray-600">User Rating</p>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex items-center p-4 rounded-lg shadow-lg">
              <BsFillLightningChargeFill className="text-blue-800 text-4xl mr-4" />
              <div>
                <h2 className="text-2xl font-bold text-gray-800">27,000 kWh</h2>
                <p className="text-xl text-gray-600">Energy Delivered</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
