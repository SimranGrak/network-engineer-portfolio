import { useRef } from "react";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";
import contact from "../../data/contact";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_uvl9w6k",
        "template_bmcwlzn",
        form.current,
        "w8Q1Nxwq3GApcClTo"
      )
      .then(
        () => {
          alert("✅ Thank you for reaching out! Your message has been sent successfully. I'll get back to you as soon as possible.");
          form.current.reset();
        },
        (error) => {
          alert("❌ Failed to send message.");
          console.log(error.text);
        }
      );
  };

  return (
    <section id="contact" className="py-28 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">

        <FadeIn>
          <SectionTitle
            title="Contact Me"
            subtitle="Let's Connect"
          />
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="grid lg:grid-cols-2 gap-16 mt-16">

            {/* Left Side */}

            <div>

              <h3 className="text-3xl font-bold text-white mb-6">
                Get In Touch
              </h3>

              <p className="text-slate-300 leading-8 mb-10">
                I'm always open to discussing Network Engineering
                opportunities, internships, collaborations,
                or exciting networking projects.
              </p>

              <div className="space-y-6">

                <div className="flex items-center gap-4">
                  <FaEnvelope className="text-blue-400 text-2xl" />
                  <span>{contact.email}</span>
                </div>

                <div className="flex items-center gap-4">
                  <FaPhone className="text-blue-400 text-2xl" />
                  <span>{contact.phone}</span>
                </div>

                <div className="flex items-center gap-4">
                  <FaMapMarkerAlt className="text-blue-400 text-2xl" />
                  <span>{contact.location}</span>
                </div>

              </div>

              <div className="flex gap-6 mt-10">

                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-2xl hover:text-blue-400 transition"
                >
                  <FaGithub />
                </a>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-2xl hover:text-blue-400 transition"
                >
                  <FaLinkedin />
                </a>

              </div>

            </div>

            {/* Right Side */}

            <div className="bg-slate-900 rounded-2xl border border-slate-700 p-8">

              <form
                ref={form}
                onSubmit={sendEmail}
                className="space-y-6"
              >

                <input
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  required
                  className="w-full bg-slate-800 rounded-lg p-4 border border-slate-700 outline-none focus:border-blue-500"
                />

                <input
                  type="email"
                  name="user_email"
                  placeholder="Your Email"
                  required
                  className="w-full bg-slate-800 rounded-lg p-4 border border-slate-700 outline-none focus:border-blue-500"
                />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                  className="w-full bg-slate-800 rounded-lg p-4 border border-slate-700 outline-none focus:border-blue-500"
                />

                <textarea
                  rows="6"
                  name="message"
                  placeholder="Your Message"
                  required
                  className="w-full bg-slate-800 rounded-lg p-4 border border-slate-700 outline-none focus:border-blue-500"
                />

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-lg font-semibold transition"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default Contact;