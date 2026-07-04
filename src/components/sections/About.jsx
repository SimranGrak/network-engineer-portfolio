import {
  FaUserGraduate,
  FaNetworkWired,
  FaCertificate,
  FaProjectDiagram,
} from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";

const About = () => {
  return (
    <section id="about" className="py-28 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">

        {/* Animated Section Title */}
        <FadeIn>
          <SectionTitle
            title="About Me"
            subtitle="Who I Am"
          />
        </FadeIn>

        {/* Animated Content */}
        <FadeIn delay={0.2}>
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT SIDE */}

            <div>
              <h3 className="text-4xl font-bold text-white mb-6">
                Aspiring Network Engineer
              </h3>

              <p className="text-slate-300 leading-8 text-lg">
                I am an enthusiastic Network Engineer passionate about
                designing, configuring, and troubleshooting secure and
                scalable enterprise networks.

                <br /><br />

                My interests include Routing & Switching, VLANs,
                OSPF, Network Security, DHCP, DNS, ACLs, and Cisco
                technologies. I enjoy solving networking problems
                and continuously learning modern networking concepts.

                <br /><br />

                My goal is to become a highly skilled Network Engineer
                capable of building reliable and secure enterprise
                infrastructures.
              </p>

              {/* PERSONAL DETAILS */}

              <div className="grid grid-cols-2 gap-6 mt-10">

                <div>
                  <h4 className="text-blue-400 font-semibold">
                    Name
                  </h4>

                  <p className="text-slate-300">
                    Simran
                  </p>
                </div>

                <div>
                  <h4 className="text-blue-400 font-semibold">
                    Experience
                  </h4>

                  <p className="text-slate-300">
                    Network Engineer
                  </p>
                </div>

                <div>
                  <h4 className="text-blue-400 font-semibold">
                    Email
                  </h4>

                  <p className="text-slate-300">
                    simrangrak1761@gmail.com
                  </p>
                </div>

                <div>
                  <h4 className="text-blue-400 font-semibold">
                    Location
                  </h4>

                  <p className="text-slate-300">
                    India
                  </p>
                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="grid grid-cols-2 gap-6">

              <div className="bg-slate-800 rounded-2xl p-8 hover:scale-105 transition duration-300">
                <FaProjectDiagram className="text-blue-400 text-5xl mb-5" />

                <h2 className="text-5xl font-bold">
                  10+
                </h2>

                <p className="text-slate-400 mt-3">
                  Projects Completed
                </p>
              </div>

              <div className="bg-slate-800 rounded-2xl p-8 hover:scale-105 transition duration-300">
                <FaCertificate className="text-blue-400 text-5xl mb-5" />

                <h2 className="text-5xl font-bold">
                  3+
                </h2>

                <p className="text-slate-400 mt-3">
                  Certifications
                </p>
              </div>

              <div className="bg-slate-800 rounded-2xl p-8 hover:scale-105 transition duration-300">
                <FaNetworkWired className="text-blue-400 text-5xl mb-5" />

                <h2 className="text-5xl font-bold">
                  15+
                </h2>

                <p className="text-slate-400 mt-3">
                  Networking Labs
                </p>
              </div>

              <div className="bg-slate-800 rounded-2xl p-8 hover:scale-105 transition duration-300">
                <FaUserGraduate className="text-blue-400 text-5xl mb-5" />

                <h2 className="text-5xl font-bold">
                  100%
                </h2>

                <p className="text-slate-400 mt-3">
                  Continuous Learning
                </p>
              </div>

            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default About;