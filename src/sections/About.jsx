import { useState } from 'react';
import Globe from 'react-globe.gl';

import Button from '../components/Button.jsx';

const About = () => {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(' asoftwareengineerdiary@gmail.com');
    setHasCopied(true);

    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  };

  return (
    <section className="c-space my-20" id="about">
      <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
        <div className="col-span-1 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid1.png" alt="grid-1" className="w-full sm:h-[276px] h-fit object-contain" />

            <div>
              <p className="grid-headtext">Our Story</p>
              <p className="grid-subtext">
                Software Engineer Diary was founded as a tribute to a mother’s strength and resilience. Despite her dream to continue studying after marriage, she was stopped by deep-rooted superstitions and social barriers in her village. Her unwavering fight against those obstacles inspires everything we do today.
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-1 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid2.png" alt="grid-2" className="w-full sm:h-[276px] h-fit object-contain" />

            <div>
              <p className="grid-headtext">Our Mission</p>
              <p className="grid-subtext">
                We are a non-profit organization dedicated to bringing digital learning and data skills to marginalized communities. By making knowledge accessible, we aim to break barriers, create opportunities, and empower individuals to build a brighter future for themselves and their families.
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-1 xl:row-span-4">
          <div className="grid-container">
            <div className="rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center">
              <Globe
                height={326}
                width={326}
                backgroundColor="rgba(0, 0, 0, 0)"
                backgroundImageOpacity={0.5}
                showAtmosphere
                showGraticules
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                labelsData={[{ lat: 40, lng: -100, text: 'Rjieka, Croatia', color: 'white', size: 15 }]}
              />
            </div>
            <div>
              <p className="grid-headtext">Our Vision</p>
              <p className="grid-subtext">We dream of a world where no one is denied education because of social, cultural, or economic barriers. A world where technology and knowledge are within everyone’s reach, and where every individual has the power to shape their own destiny with dignity and confidence.</p>
              <Button name="Contact Me" isBeam containerClass="w-full mt-10" />
            </div>
          </div>
        </div>

        <div className="xl:col-span-2 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid3.png" alt="grid-3" className="w-full sm:h-[266px] h-fit object-contain" />

            <div>
              <p className="grid-headtext">Where This Passion Comes From</p>
              <p className="grid-subtext">
               The passion behind Software Engineer Diary comes from a very personal story — my mother’s fight for education. After her marriage, she longed to continue her studies, but our village’s superstitions and social barriers stood in her way. I witnessed her courage as she battled those obstacles, even when society tried to silence her dreams.

That struggle left a mark on me. It taught me that education is more than books and degrees — it is freedom, dignity, and opportunity. This organization is my way of honoring her strength and ensuring that others, especially those in marginalized communities, never have to face the same barriers she did.

This is not just my work — it is my gratitude, my promise, and my fight for a fairer future.
              </p>
            </div>
          </div>
        </div>

        <div className="xl:col-span-1 xl:row-span-2">
          <div className="grid-container">
            <img
              src="assets/grid4.png"
              alt="grid-4"
              className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top"
            />

            <div className="space-y-2">
              <p className="grid-subtext text-center">Contact us</p>
              <div className="copy-container" onClick={handleCopy}>
                <img src={hasCopied ? 'assets/tick.svg' : 'assets/copy.svg'} alt="copy" />
                <p className="lg:text-sm md:text-xl font-medium text-gray_gradient text-white">asoftwareengineerdiary@gmail.com
</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
