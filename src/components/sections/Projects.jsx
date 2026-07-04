import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";
import projects from "../../data/projects";
import { FaGithub } from "react-icons/fa";

const Projects = () => {
  return (
    <section id="projects" className="py-28 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">

        <FadeIn>
          <SectionTitle
            title="Projects"
            subtitle="My Networking & Programming Projects"
          />
        </FadeIn>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-16">

          {projects.map((project) => (
            <FadeIn key={project.id}>
              <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2">

                {/* Project Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover"
                />

                {/* Content */}
                <div className="p-6">

                  <h3 className="text-2xl font-bold text-white mb-4">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 mb-5 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* GitHub Button */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg transition"
                  >
                    <FaGithub />
                    View Project
                  </a>

                </div>

              </div>
            </FadeIn>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;