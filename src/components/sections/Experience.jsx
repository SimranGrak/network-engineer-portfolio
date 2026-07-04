import { FaBriefcase } from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";
import experience from "../../data/experience";

const Experience = () => {
  return (
    <section id="experience" className="py-28 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Title */}
        <FadeIn>
          <SectionTitle
            title="Experience"
            subtitle="My Professional Journey"
          />
        </FadeIn>

        {/* Timeline */}
        <FadeIn delay={0.2}>
          <div className="relative mt-16 border-l-4 border-blue-500">

            {experience.map((item, index) => (
              <div
                key={index}
                className="relative ml-10 mb-12"
              >
                {/* Timeline Icon */}
                <div className="absolute -left-[58px] top-2 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-lg">
                  <FaBriefcase className="text-white text-lg" />
                </div>

                {/* Experience Card */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">

                  {/* Role */}
                  <h3 className="text-3xl font-bold text-white">
                    {item.role}
                  </h3>

                  {/* Company */}
                  <p className="text-blue-400 mt-2 text-xl font-semibold">
                    {item.company}
                  </p>

                  {/* Duration & Location */}
                  <div className="flex flex-wrap gap-6 mt-4 text-slate-400 text-sm">
                    <span>📅 {item.duration}</span>
                    <span>📍 {item.location}</span>
                  </div>

                  {/* Description */}
                  <p className="mt-6 text-slate-300 leading-8">
                    {item.description}
                  </p>

                  {/* Responsibilities */}
                  <div className="mt-8">
                    <h4 className="text-lg font-semibold text-white mb-4">
                      Key Responsibilities
                    </h4>

                    <ul className="space-y-3">
                      {item.responsibilities.map((responsibility, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-slate-300"
                        >
                          <span className="text-blue-400 mt-1">✔</span>
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-8">
                    <h4 className="text-lg font-semibold text-white mb-4">
                      Technologies & Tools
                    </h4>

                    <div className="flex flex-wrap gap-3">
                      {item.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full text-sm hover:bg-blue-600 hover:text-white transition duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default Experience;