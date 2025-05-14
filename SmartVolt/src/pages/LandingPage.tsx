import {
  Header,
  Footer,
  HomeSection,
  ServiceSection,
  EcosystemSection,
  PerformanceSection,
} from "../components";

import { MainLayout } from "../components";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        <div className="transform origin-top">
          <section id="home">
            <HomeSection />
          </section>
          <section id="service">
            <ServiceSection />
          </section>
          <section id="feature">
            <EcosystemSection />
          </section>
          <section id="product">
            <PerformanceSection />
          </section>
          <section id="security"></section>
        </div>
      </main>
      <Footer />
    </div>
    </MainLayout>
  );
}
