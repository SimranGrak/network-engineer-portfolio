import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const SocialIcons = () => {
  return (
    <div className="flex gap-6 mt-10 text-3xl">

      <a
        href="https://github.com/SimranGrak"
        target="_blank"
        rel="noreferrer"
        className="hover:text-blue-400 hover:scale-110 transition duration-300"
      >
        <FaGithub />
      </a>

      <a
        href="https://www.linkedin.com/in/simran-grak-aaa700237/"
        target="_blank"
        rel="noreferrer"
        className="hover:text-blue-400 hover:scale-110 transition duration-300"
      >
        <FaLinkedin />
      </a>

     <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=simrangrak1761@gmail.com&su=Network%20Engineering%20Opportunity"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-blue-400 hover:scale-110 transition duration-300"                    //eefhkjd
>
  <FaEnvelope />
</a>

    </div>
  );
};

export default SocialIcons;