import { MainLayout } from "../components";

export default function LandingPage() {
  return (
    <MainLayout>
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      <h1 className="text-4xl font-bold mb-4">Welcome to SmartVolt</h1>
      <p className="text-lg mb-8">Your smart energy management solution.</p>
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Get Started
      </button>
    </div>
    </MainLayout>
  );
}
