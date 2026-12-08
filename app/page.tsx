import Nav from '@/components/ui/Nav';
import RoomSequence from '@/components/cinematic/RoomSequence';
import Philosophy from '@/components/sections/Philosophy';
import Projects from '@/components/sections/Projects';
import Expertise from '@/components/sections/Expertise';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <RoomSequence />
        <Philosophy />
        <Projects />
        <Expertise />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
