import { MainLayout, SearchBar } from "../components";
import unlockImage from "../assets/images/unlock.png";

export default function ServiceUnlockChargerPage() {
  const items = Array.from({ length: 20 }, (_, index) => `Item ${index + 1}`);

  return (
    <>
      <MainLayout>
        <div className="flex h-screen">
          <div className="flex-1 p-10 flex flex-col">
            {/* Left side content */}
            <h1 className="text-4xl font-bold mb-2">Unlock Chargers</h1>
            <label className="text-xl mb-10 block">
              Manage the status of EV charging stations
            </label>
            <hr className="border-gray-200 mb-10 border-2" />
            <SearchBar placeholder="Ola"></SearchBar>
            <div className="mt-5 flex-1 overflow-y-scroll rounded">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="p-4 border-b border-gray-200 last:border-none"
                >
                  <h2 className="text-lg font-medium">{item}</h2>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center">
            {/* Right side content */}
            <img
              src={unlockImage}
              alt="Placeholder"
              className="max-w-[75%] max-h-[75%] object-contain"
            />
          </div>
        </div>
      </MainLayout>
    </>
  );
}
