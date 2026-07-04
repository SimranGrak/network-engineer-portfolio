import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";
import certifications from "../../data/certifications";

const Certifications = () => {
  return (
    <section id="certifications" className="py-28 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">

        {/* Animated Title */}
        <FadeIn>
          <SectionTitle
            title="Certifications"
            subtitle="Professional Credentials"
          />
        </FadeIn>

        {/* Animated Cards */}
        <FadeIn delay={0.2}>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mt-16">

            {certifications.map((certificate) => (

              <div
                key={certificate.id}
                className="bg-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
              >

                <div className="flex items-center gap-5">

                  <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">

                    <FaCertificate className="text-white text-3xl" />

                  </div>

                  <div>

                    <h3 className="text-xl font-bold text-white">
                      {certificate.title}
                    </h3>

                    <p className="text-blue-400 mt-1">
                      {certificate.issuer}
                    </p>

                  </div>

                </div>

                <div className="flex justify-between items-center mt-8">

                  <span className="text-slate-400">
                    {certificate.year}
                  </span>

                  <a
                    href={certificate.credential}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-cyan-400 hover:text-white transition"
                  >
                    View Credential
                    <FaExternalLinkAlt />
                  </a>

                </div>

              </div>

            ))}

          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default Certifications;