import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";
import skills from "../../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="py-28 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">

        {/* Animated Title */}
        <FadeIn>
          <SectionTitle
            title="Skills"
            subtitle="What I Know"
          />
        </FadeIn>

        {/* Animated Content */}
        <FadeIn delay={0.2}>
          <div className="grid lg:grid-cols-2 gap-8 mt-16">

            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-blue-400 mb-6">
                  {skill.category}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {skill.items.map((item, i) => (
                    <span
                      key={i}
                      className="bg-slate-800 px-4 py-2 rounded-full text-slate-300 hover:bg-blue-600 hover:text-white transition duration-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default Skills;