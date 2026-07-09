// src/data/projects.js

import packetLab from "../assets/images/projects/ip-address.png";
import ipAddressLab from "../assets/images/projects/life-of-packet.png";
import miniChat from "../assets/images/projects/mini-chat.png";
import subnettingVLSM from "../assets/images/projects/subnetting-VLSM.png";

const projects = [
  {
    id: 1,
    title: "Life of a Packet - CCNA Lab",

    image: packetLab,

    description:
      "Designed and simulated an enterprise network using Cisco Packet Tracer to visualize the complete journey of a packet across multiple routers and switches. Configured IPv4 addressing, routing, switching, and verified end-to-end connectivity while analyzing ARP, ICMP, and packet forwarding. This project strengthened my understanding of real-world network communication and CCNA concepts.",

    technologies: [
      "Cisco Packet Tracer",
      "TCP/IP",
      "IPv4",
      "Routing",
      "Switching",
      "Network Troubleshooting",
    ],

    github: "https://github.com/SimranGrak/CCNA-Life-of-a-Packet-Lab",

    live: "",
  },

  {
    id: 2,

    title: "IPv4 Addressing & Subnetting Lab",

    image: ipAddressLab,

    description:
      "Configured multiple LANs using Cisco Packet Tracer to practice IPv4 addressing, subnetting, router interface configuration, and communication between different networks. This project demonstrates IP planning, gateway configuration, routing fundamentals, and successful end-to-end connectivity.",

    technologies: [
      "Cisco Packet Tracer",
      "IPv4",
      "Subnetting",
      "Routing",
      "Switching",
    ],

    github: "https://github.com/SimranGrak/IP-address",

    live: "",
  },

  {
    id: 3,

    title: "Mini Chat System using Python (OOP)",

    image: miniChat,

    description:
      "Developed a console-based Mini Chat System using Python to strengthen Object-Oriented Programming concepts. Implemented classes, objects, encapsulation, constructors, and object interaction to simulate a basic messaging application while improving software design and maintainability.",

    technologies: [
      "Python",
      "OOP",
      "Classes & Objects",
      "Encapsulation",
    ],

    github: "https://github.com/SimranGrak/Mini_chat_system_OOPs",

    live: "",
  },
  {
    id: 4,

    title: "Subnetting-VLSM",

    image: subnettingVLSM,

    description:
      "Designed and implemented a VLSM-based network in Cisco Packet Tracer using the 192.168.5.0/24 network. Configured routers, switches, PCs, and serial links, assigned IP addresses and default gateways, implemented static routing, and verified end-to-end connectivity through successful ping testing.",

    technologies: [
      "Cisco Packet Tracer",
      "IPv4",
      "Subnetting",
      "Routing",
      "Switching",
      "VLSM",
      "staticRoutes"
    ],

    github: "https://github.com/SimranGrak/subnetting-lab-VLSM",

    live: "",
  },
];

export default projects;