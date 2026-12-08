import { Navbar } from './component/Navbar';
import {
  ConfiguratorTeaser,
  FinalCTA,
  Fleet,
  Footer,
  Hero,
  Industries,
  Philosophy,
  Process,
} from './component/sections';

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip">
      <Navbar />
      <main id="main-content" className="grow">
        <Hero />
        <Philosophy />
        <Fleet />
        <Industries />
        <Process />
        <ConfiguratorTeaser />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
