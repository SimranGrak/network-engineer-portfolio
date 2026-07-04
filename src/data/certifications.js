// src/data/certifications.js

import awsBadge from "../assets/images/badges/aws-cloud-architecting.png";
import codsoftCertificate from "../assets/images/badges/codsoft-certificate.png";

const certifications = [
  {
    id: 1,

    title: "AWS Academy Graduate – Cloud Architecting",

    issuer: "Amazon Web Services (AWS Academy)",

    date: "2025",

    image: awsBadge,

    credential:
      "https://www.credly.com/badges/09a6d91b-1a41-41b1-b2eb-1b1df4bc7f9d/linked_in?t=sr90rk",

    description:
      "Successfully completed AWS Academy Cloud Architecting training covering cloud computing fundamentals, AWS core services, networking, storage, security, virtualization, and cloud architecture best practices.",
  },

  {
    id: 2,

    title: "Web Development Internship",

    issuer: "CodSoft",

    date: "2024",

    image: codsoftCertificate,

    credential: "https://drive.google.com/file/d/1hS2pxcwu0991LG9cQWtIF9-6ZAA6XoNV/view?usp=sharing",

    description:
      "Successfully completed a virtual Web Development Internship at CodSoft, where I worked on real-world web development tasks and strengthened my knowledge of HTML, CSS, JavaScript, and responsive web design.",
  },
];

export default certifications;