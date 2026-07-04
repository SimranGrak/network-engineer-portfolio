import { Link } from "react-scroll";
import resume from "../../assets/resume/simranResume (3).pdf";

const HeroButtons = () => {
  return (
    <div className="flex flex-wrap gap-5 mt-10">
      <a
        href={resume}
        download
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition duration-300 shadow-lg hover:shadow-blue-500/50"
      >
        Download Resume
      </a>

      <Link
        to="projects"
        smooth={true}
        duration={500}
        offset={-70}
        className="cursor-pointer border border-blue-500 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-semibold transition duration-300"
      >
        View Projects
      </Link>
    </div>
  );
};

export default HeroButtons;