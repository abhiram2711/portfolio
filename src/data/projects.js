export const projects = [
  {
    id: "aerothermal-edge",
    title: "AeroThermal Edge",
    subtitle: "Thermal imaging payload for search-and-rescue drones",
    status: "Bench prototype working; flight testing next",
    badge: "1st Prize – RIC 2026",
    teamNote: "Team: Vaddi Abhiram & Tangala Kumar Babu",
    summary: "A low-cost drone payload that pairs an 8×8 thermal sensor with a pan-tilt gimbal on an ESP32-S3, so a drone can find people in smoke or darkness where a normal camera can't.",
    image: "/assets/projects/aerothermal_hardware.jpg",
    gallery: [
      "/assets/projects/aerothermal_hardware.jpg",
      "/assets/projects/aerothermal_sim_1.jpg"
    ],
    tags: ["ESP32-S3", "AMG8833 thermal sensor", "Servo gimbal", "FreeRTOS", "Webots"],
    hardware: [
      "ESP32-S3 microcontroller",
      "AMG8833 8×8 thermal IR sensor (I2C)",
      "Two micro servos on a 3D-printed pan-tilt mount",
      "Custom board layout concept, 60 × 62 mm",
      "Separate 5 V / 3 A buck converter for the servos"
    ],
    software: [
      "C++ on ESP-IDF with FreeRTOS",
      "Sensor reading and servo control split across the two cores",
      "Webots simulation in Python to test tracking before building hardware"
    ],
    problem: "After a building collapse or at night, rescue teams can't see survivors through smoke or darkness with ordinary cameras, and commercial thermal drones are too expensive for most local emergency services.",
    approach: "We built a small thermal payload around an ESP32-S3 and an AMG8833 sensor on a servo gimbal that turns toward the warmest point. We tested the tracking logic in a Webots simulation first, then on the bench.",
    role: "I designed the gimbal mount in SolidWorks and printed it, wrote the sensor-reading firmware, and set up the bench test that streams readings to a laptop.",
    challenges: [
      "When the servos moved quickly, current spikes reset the ESP32-S3. Moving the servos to their own buck converter and grounding everything at a single point fixed it.",
      "Waiting on the sensor made the servos jitter. Running sensor reads and servo control as separate FreeRTOS tasks on different cores smoothed it out."
    ],
    results: "The bench prototype detects and tracks a heat source reliably. Mounting it on a drone and flight testing is the next step."
  },
  {
    id: "smart-rc-mark-2",
    title: "RC / Autonomous Robot – Mark 2",
    subtitle: "ESP32 robot with Bluetooth control and obstacle avoidance",
    status: "Working",
    badge: "Working prototype",
    summary: "A four-wheel robot that switches between Bluetooth remote control from a phone and autonomous obstacle avoidance, with live status shown on a small OLED screen.",
    image: "/assets/projects/robot_mk2_chassis.jpg",
    gallery: [
      "/assets/projects/robot_mk2_chassis.jpg"
    ],
    tags: ["ESP32", "Bluetooth", "HC-SR04", "TB6612FNG", "OLED", "PWM"],
    hardware: [
      "ESP32 dev board",
      "TB6612FNG dual motor driver",
      "HC-SR04 ultrasonic distance sensor",
      "0.96\" SSD1306 OLED display",
      "Four-wheel chassis with DC gear motors",
      "2S Li-ion pack with an LM2596 step-down regulator"
    ],
    software: [
      "C++ state machine for manual and autonomous modes",
      "Bluetooth serial control from a phone app",
      "Non-blocking loop with timers instead of delay()",
      "Gradual PWM ramp-up so the motors don't jerk on start"
    ],
    problem: "My first robot jerked when starting, could only do one thing, and sometimes reacted too late to obstacles because the Bluetooth code was slowing the main loop.",
    approach: "I rewrote the firmware as a state machine and moved Bluetooth handling to the ESP32's second core, so distance readings and motor control aren't held up by incoming commands.",
    role: "I assembled the robot, wired the power and motor circuits, and wrote all of the firmware.",
    challenges: [
      "Bluetooth handling stalled the main loop by 40–60 ms. Pinning it to the other core removed the delay.",
      "Echoes gave the ultrasonic sensor erratic readings. Taking the median of the last three readings fixed it."
    ],
    results: "The robot switches modes instantly and avoids obstacles reliably in testing."
  },
  {
    id: "obstacle-avoidance-mark-1",
    title: "Obstacle-Avoidance Robot – Mark 1",
    subtitle: "My first Arduino robot",
    status: "Completed",
    badge: "First build",
    summary: "A two-wheel Arduino robot that drives around obstacles using an ultrasonic sensor. It taught me how motor noise can crash a microcontroller, and how to stop it.",
    image: "/assets/projects/robot_mk1_chassis.jpg",
    gallery: [
      "/assets/projects/robot_mk1_chassis.jpg"
    ],
    tags: ["Arduino UNO", "HC-SR04", "TB6612FNG", "Power isolation"],
    hardware: [
      "Arduino UNO",
      "TB6612FNG dual motor driver",
      "HC-SR04 ultrasonic sensor",
      "11.1 V 3S LiPo for the motors",
      "Separate regulated 5 V supply for the logic",
      "Two-wheel acrylic chassis with a rear caster"
    ],
    software: [
      "Arduino C++",
      "Ultrasonic distance measurement",
      "Simple stop, reverse and turn logic"
    ],
    problem: "With the motors and the Arduino on the same battery, reversing the motors caused voltage spikes that kept resetting the Arduino.",
    approach: "I gave the motors and the logic separate supplies, added flyback diodes, and joined the grounds at a single point.",
    role: "I built the chassis, redesigned the power wiring, and wrote the navigation code.",
    challenges: [
      "Motor spikes reset the Arduino. Separate supplies and single-point grounding fixed it.",
      "The robot got stuck in corners. Alternating the turn direction with a small random angle got it out."
    ],
    results: "The robot runs without resets and gets itself out of corners."
  },
  {
    id: "gokart-gps-telemetry",
    title: "Go-Kart GPS Lap Timer",
    subtitle: "Lap timing and speed display that needs no trackside equipment",
    status: "Tested on a kart",
    badge: "Field tested",
    summary: "A steering-wheel-mounted lap timer that uses GPS to detect when the kart crosses a virtual finish line, then shows speed and lap times on an OLED screen.",
    image: "/assets/projects/gokart_gps_hardware.jpg",
    gallery: [
      "/assets/projects/gokart_gps_hardware.jpg"
    ],
    tags: ["ESP32", "u-blox GPS", "OLED", "Geometry", "Web dashboard"],
    hardware: [
      "ESP32",
      "u-blox NEO GPS module (10 Hz)",
      "0.96\" SSD1306 OLED display",
      "18650 cell with a 5 V boost converter",
      "3D-printed steering wheel clamp"
    ],
    software: [
      "C++ GPS (NMEA) parser",
      "Line-crossing check using vector cross products",
      "Interpolation between GPS fixes for more precise lap times",
      "Wi-Fi hotspot serving a small web page with lap data"
    ],
    problem: "Lap timing usually needs transponders and beacons installed at the track, which small karting tracks often don't have.",
    approach: "The finish line is stored as two GPS points. The kart has crossed it when its position switches from one side of that line to the other between two GPS readings. A direction check stops it from counting laps while the kart sits in the pit lane.",
    role: "I worked out the geometry, designed the steering clamp in SolidWorks, and wrote the firmware and the web page.",
    challenges: [
      "Sitting in the pits near the line triggered false laps. Counting a crossing only when the kart is moving in the race direction fixed it.",
      "Engine vibration shook breadboard wires loose. I moved the circuit to a soldered board on a damped mount."
    ],
    results: "Detects every lap correctly and shows live speed and lap times on track."
  },
  {
    id: "smart-electricity-monitor",
    title: "Smart Electricity Monitor",
    subtitle: "Clamp-on power meter built in a 24-hour hackathon",
    status: "Hackathon prototype",
    badge: "Prakalp 24-hr hackathon",
    summary: "Measures the power drawn by an appliance by clamping a current sensor around the wire, with no cutting needed. It shows readings on a screen and sends them over Wi-Fi.",
    image: "/assets/projects/electricity_monitor.jpg",
    gallery: [
      "/assets/projects/electricity_monitor.jpg"
    ],
    tags: ["ESP32", "SCT-013 current sensor", "RMS measurement", "MQTT"],
    hardware: [
      "ESP32",
      "SCT-013-000 clamp-on current transformer",
      "Resistor divider to bias the signal at 1.65 V",
      "Filter capacitors",
      "SSD1306 OLED display"
    ],
    software: [
      "RMS current calculation from fast ADC sampling",
      "Sampling over whole 50 Hz cycles",
      "Wi-Fi data upload over MQTT"
    ],
    problem: "Measuring how much power lab machines use normally means cutting into the wiring, which is unsafe and inconvenient.",
    approach: "A clamp-on current sensor goes around the existing cable. Its signal is shifted to the middle of the ESP32's input range, and the firmware works out the RMS current and power from it.",
    role: "I designed and built the circuit and wrote the sampling and RMS code.",
    challenges: [
      "The ESP32's ADC is inaccurate near the ends of its range. I chose the burden resistor to keep the signal between 0.4 V and 2.9 V.",
      "Phone chargers and other switching loads draw distorted current. Averaging over 1000 samples per reading kept the result stable."
    ],
    results: "Gave continuous live power readings on the display and over Wi-Fi during the hackathon demo."
  },
  {
    id: "desk-companion-buddy",
    title: "Desk Companion \"Buddy\"",
    subtitle: "Small desk gadget with an OLED face",
    status: "Working",
    badge: "Side project",
    summary: "An ESP32 desk gadget with animated faces, a clock, a Pomodoro timer and a reaction-time game, all controlled with a single button.",
    image: "/assets/projects/desk_buddy_oled.jpg",
    gallery: [
      "/assets/projects/desk_buddy_oled.jpg"
    ],
    tags: ["ESP32", "OLED", "State machine", "C++"],
    hardware: [
      "ESP32 dev board",
      "0.96\" monochrome OLED display",
      "One push button",
      "USB power"
    ],
    software: [
      "C++ state machine with four modes",
      "Bitmap face animations",
      "Timer-driven mode changes",
      "Reaction game timed in microseconds"
    ],
    problem: "Making a menu-driven gadget that's easy to use with only one button and very little memory.",
    approach: "A short press does one thing and a long press another. That's enough to cycle through four modes: faces, clock, Pomodoro timer and reaction game.",
    role: "I wrote all of the firmware and drew the graphics.",
    challenges: [
      "Telling short presses from long ones reliably. Timing each press and debouncing the button solved it.",
      "Fitting the animations in memory. Storing them as 1-bit bitmaps kept them small."
    ],
    results: "Runs smoothly at about 30 fps and responds to the button straight away."
  }
];
