import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import profile from "../../assets/images/simran.jpeg";
import portfolio from "../../data/portfolio";

import HeroButtons from "../hero/HeroButtons";
import SocialIcons from "../hero/SocialIcons";

const Hero = () => {
  return (
    <section
  id="home"
  className="min-h-screen bg-slate-950 pt-32"
>
      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <p className="text-blue-400 text-xl mb-5">
              👋 Hello, I'm
            </p>

            <h1 className="text-6xl lg:text-7xl font-extrabold leading-tight">
              {portfolio.personal.name}
            </h1>

            <TypeAnimation
              sequence={[
                portfolio.personal.title,
                2000,
                portfolio.personal.subtitle,
                2000,
                "Cisco Enthusiast",
                2000,
              ]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
              className="text-3xl text-cyan-400 font-semibold mt-5"
            />

            <p className="text-slate-400 leading-8 text-lg mt-8 max-w-xl">
              {portfolio.personal.description}
            </p>

            <HeroButtons />

            <SocialIcons />

          </motion.div>


          {/* Right Section */}

<motion.div
  initial={{ opacity: 0, x: 80 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
  className="flex justify-center"
>
  <div className="grid md:grid-cols-[280px_360px] gap-6 items-center">

    {/* Profile Card */}

    <div className="bg-slate-900 border border-slate-700 rounded-3xl p-5 shadow-xl hover:border-blue-500 transition duration-300">

      <img
        src={profile}
        alt={portfolio.personal.name}
        className="w-full h-[360px] object-cover rounded-2xl"
      />

    </div>

    {/* Information Card */}

    <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-xl">

      <div className="pb-6 border-b border-slate-700">

        <h2 className="text-3xl font-bold text-white">
          {portfolio.personal.name}
        </h2>

        <p className="text-blue-400 text-lg mt-2">
          Analyst | Aspiring Network Engineer
        </p>

      </div>

      <div className="space-y-8 mt-8">

        <div className="flex gap-5 items-start">

          <div className="w-14 h-14 rounded-full bg-blue-600/20 flex items-center justify-center text-2xl">
            🌐
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              Network Engineering
            </h3>

            <p className="text-slate-400 mt-1">
              TCP/IP • Routing • Switching • Subnetting
            </p>
          </div>

        </div>

        <div className="flex gap-5 items-start">

          <div className="w-14 h-14 rounded-full bg-pink-600/20 flex items-center justify-center text-2xl">
            💼
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              HCLTech
            </h3>

            <p className="text-slate-400 mt-1">
              Network Troubleshooting • Remote Support
            </p>
          </div>

        </div>

        <div className="flex gap-5 items-start">

          <div className="w-14 h-14 rounded-full bg-emerald-600/20 flex items-center justify-center text-2xl">
            🎓
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              Cisco CCNA Learner
            </h3>

            <p className="text-slate-400 mt-1">
              Cisco Packet Tracer • Cisco Meraki
            </p>
          </div>

        </div>

        <div className="flex gap-5 items-start">

          <div className="w-14 h-14 rounded-full bg-yellow-600/20 flex items-center justify-center text-2xl">
            📍
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              Noida, Uttar Pradesh
            </h3>

            <p className="text-slate-400 mt-1">
              Open to Network Engineering Opportunities
            </p>
          </div>

        </div>

      </div>

    </div>

  </div>
</motion.div>

        </div>

      </div>
            {/* Background Blur Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>

      <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 -z-10"></div>

    </section>
  );
};

export default Hero;