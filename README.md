# Abhiram Vaddi – Portfolio

Personal portfolio of Abhiram Vaddi, a Mechanical Engineering student at Ramachandra College of Engineering (Autonomous), Eluru, India. It covers my robotics and embedded projects, CAD work, awards and certificates.

- **LinkedIn:** [Abhiram Vaddi](https://www.linkedin.com/in/abhiram-vaddi-4bb285366)
- **GitHub:** [abhiram2711](https://github.com/abhiram2711)

## Projects featured

1. **AeroThermal Edge**: thermal imaging payload for search-and-rescue drones (1st Prize, RIC 2026)
2. **RC / Autonomous Robot – Mark 2**: ESP32 robot with Bluetooth control and obstacle avoidance
3. **Obstacle-Avoidance Robot – Mark 1**: my first Arduino robot
4. **Go-Kart GPS Lap Timer**: GPS-based lap timing with no trackside equipment
5. **Smart Electricity Monitor**: clamp-on power meter built at the Prakalp 24-hour hackathon
6. **Desk Companion "Buddy"**: ESP32 desk gadget with an OLED face

## Editing content

All text lives in `src/data/`:

- `profile.js`: name, links, bio
- `projects.js`: project cards and detail pages
- `achievements.js`: awards (set `confirmed: false` to hide one)
- `certificates.js`: certificates (use `image: null` until a scan is added)
- `skills.js`: skills and CAD gallery

Images go in `public/assets/`.

## Tech stack

React 18, Vite 6, Tailwind CSS, Framer Motion, Lucide icons. Hosted on Vercel.

## Local development

```bash
npm install
npm run dev     # start the dev server
npm run build   # production build
```
