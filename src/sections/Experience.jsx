import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

import Developer from '../components/Developer.jsx';
import CanvasLoader from '../components/Loading.jsx';
import { workExperiences } from '../constants/index.js';

// const WorkExperience = () => {
//   const [animationName, setAnimationName] = useState('idle');

//   return (
//     <section className="c-space my-20" id="work">
//       <div className="w-full text-white-600">
//         <p className="head-text">My Work Experience</p>

//         <div className="work-container">
//           <div className="work-canvas">
//             <Canvas>
//               <ambientLight intensity={7} />
//               <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
//               <directionalLight position={[10, 10, 10]} intensity={1} />
//               <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />

//               <Suspense fallback={<CanvasLoader />}>
//                 <Developer position-y={-3} scale={3} animationName={animationName} />
//               </Suspense>
//             </Canvas>
//           </div>

//           <div className="work-content">
//             <div className="sm:py-10 py-5 sm:px-5 px-2.5">
//               {workExperiences.map((item, index) => (
//                 <div
//                   key={index}
//                   onClick={() => setAnimationName(item.animation.toLowerCase())}
//                   onPointerOver={() => setAnimationName(item.animation.toLowerCase())}
//                   onPointerOut={() => setAnimationName('idle')}
//                   className="work-content_container group">
//                   <div className="flex flex-col h-full justify-start items-center py-2">
//                     <div className="work-content_logo">
//                       <img className="w-full h-full" src={item.icon} alt="" />
//                     </div>

//                     <div className="work-content_bar" />
//                   </div>

//                   <div className="sm:p-5 px-2.5 py-5">
//                     <p className="font-bold text-white-800">{item.name}</p>
//                     <p className="text-sm mb-5">
//                       {item.pos} -- <span>{item.duration}</span>
//                     </p>
//                     <p className="group-hover:text-white transition-all ease-in-out duration-500">{item.title}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

const WorkExperience = () => {
  const [animationName, setAnimationName] = useState('idle');

  return (
    <section className="c-space my-20" id="donate">
      <div className="w-full text-white">
        <p className="head-text text-center">Donate Us ❤️</p>

        <div className="mt-10 bg-black-200 rounded-xl">
          <div className="sm:py-10 py-5 sm:px-8 px-4 flex flex-col gap-8">
            {/* Intro Text */}
            <div className="text-center">
              <p className="text-lg sm:text-xl font-medium leading-relaxed">
                Your support helps us continue our mission of empowering
                communities with technology and education.
                <span className="block mt-2 text-pink-400 font-semibold">
                  Donate securely through bKash or Card.
                </span>
              </p>
            </div>

            {/* Payment Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* bKash */}
              <div
                className="group border border-pink-500 rounded-xl p-6 flex flex-col items-center
                           hover:bg-pink-500/10 transition-all duration-300"
              >
                <img
                  src="/assets/bkash-logo.png"
                  alt="bKash"
                  className="w-24 h-24 object-contain mb-4"
                />
                <p className="text-lg font-semibold">bKash</p>
                <p className="text-pink-400 text-xl mt-2 font-bold">01742288203</p>
                <p className="text-xs mt-1 text-gray-300">Send Money / Payment</p>
              </div>

              {/* Nagad */}
              <div
                className="group border border-orange-500 rounded-xl p-6 flex flex-col items-center
                           hover:bg-orange-500/10 transition-all duration-300"
              >
                <img
                  src="/assets/contactless.png"
                  alt="Nagad"
                  className="w-24 h-24 object-contain mb-4"
                />
                <p className="text-lg font-semibold">Card Payment</p>
                <p className="text-orange-400 text-xl mt-2 font-bold">4094000090130575</p>
                <p className="text-xs mt-1 text-gray-300"> International Payment</p>
              </div>
            </div>

            <div className="text-center text-sm text-gray-400 mt-4">
              After sending your donation, please keep a screenshot or
              confirmation message for your records.  
              <br />
              Thank you for helping us make a difference!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
