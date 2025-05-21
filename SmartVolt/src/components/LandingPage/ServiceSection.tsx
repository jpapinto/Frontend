import Card from "./Card";
import { FaUser } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";
import { FaCity } from "react-icons/fa";

export default function ServiceSection() {
  return (
    <section className="flex flex-col items-center p-16 space-y-8">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
        <span>Empower your electric journey</span>
      </h2>
      <p className="text-gray-600 text-xl text-center max-w-lg">
        Anywhere, anytime.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-8 text-2xl w-full max-w-6xl">
        <Card
          icon={<FaUser className="text-3xl  " />}
          title="EV Drivers"
          description="Find stations, book slots, and charge your vehicle without hassle. Manage your charging history and payments - all in one place."
        />
        <Card
          icon={<FaUserTie className=" text-3xl mb-2 " />}
          title="Station Operators"
          description="Monitor usage, manage station availability, and control operations in real-time. Optimize your network and serve your customers better."
        />
        <Card
          icon={<FaCity className="text-3xl  mb-2 " />}
          title="Sustainable Cities"
          description="Promote greener, smarter mobility with accessible EV charging. Make your city cleaner, more connected, and future-ready."
        />
      </div>
    </section>
  );
}
