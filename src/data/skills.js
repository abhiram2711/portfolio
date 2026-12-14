export const skillsData = [
  {
    category: "Mechanical Design",
    skills: [
      "SolidWorks (parts, assemblies, drawings)",
      "2D engineering drawings",
      "FDM 3D printing (Cura)",
      "Design for assembly",
      "Chassis and enclosure fabrication"
    ]
  },
  {
    category: "Embedded Systems",
    skills: [
      "ESP32 / ESP32-S3",
      "Arduino",
      "C / C++",
      "FreeRTOS",
      "I2C, SPI, UART",
      "Power supply design and grounding"
    ]
  },
  {
    category: "Robotics & Sensors",
    skills: [
      "DC motor drivers and PWM control",
      "GPS (u-blox)",
      "Ultrasonic distance sensors",
      "Thermal IR sensors (AMG8833)",
      "Current sensing (CT clamps)",
      "OLED displays"
    ]
  },
  {
    category: "Tools",
    skills: [
      "Multimeter and oscilloscope",
      "Bench power supply",
      "Python",
      "Webots simulation",
      "Git and GitHub"
    ]
  }
];

export const cadGalleryData = [
  {
    id: "gear-slicing",
    title: "Spur Gear",
    description: "Involute spur gear modeled in SolidWorks and sliced in Cura for FDM printing.",
    image: "/assets/cad/cad_gear_preview.jpg",
    tags: ["SolidWorks", "Cura", "3D printing"]
  },
  {
    id: "fastener-slicing",
    title: "Hex Bolt",
    description: "Metric hex-head bolt modeled in SolidWorks, with tree supports set up for printing it upright.",
    image: "/assets/cad/cad_fastener_preview.jpg",
    tags: ["SolidWorks", "3D printing"]
  },
  {
    id: "flanged-pipe",
    title: "Flanged Tee Pipe Fitting – 3D Model",
    description: "Flanged tee pipe junction modeled in SolidWorks, with bolt circles on each flange.",
    image: "/assets/cad/cad_pipe_fitting.jpg",
    tags: ["SolidWorks", "3D modeling"]
  },
  {
    id: "flanged-pipe-drawing",
    title: "Flanged Tee Pipe Fitting – Drawing",
    description: "Engineering drawing of the same fitting: front view, top view and section A-A, with the 75 mm PCD bolt pattern, fillets and tolerances.",
    image: "/assets/cad/cad_pipe_drawing.jpg",
    tags: ["Drafting", "Orthographic views", "Section views"]
  }
];
