export type WorkItem = { name: string; years: string; summary: string; url?: string }
export type SiteLink = { label: string; href: string }
export type Site = {
  name: string
  tagline: string
  about: string[]
  companies: WorkItem[]
  projects: WorkItem[]
  contact: SiteLink[]
}

export const site: Site = {
  name: 'Tudor Constantinescu',
  tagline: 'Offline voice assistant. Privacy is built into the architecture.',
  about: [
    'Trinity University, San Antonio. B.S. Engineering Science, Entrepreneurship minor, May 2027. GPA 3.6. Junior Academic Achievement Award, May 2026.',
    'English and Romanian.',
  ],
  companies: [
    {
      name: 'HandiDoor at Geekdom',
      years: 'Lead Engineering Intern, San Antonio, Jun 2026–Aug 2026',
      summary:
        'Led hardware, electronics, and software for a patent-pending low-cost assistive door-automation device for remote operation of residential doors for elderly and mobility-impaired users. Embedded motor control (ESP32, H-bridge, quadrature encoder) with closed-loop velocity control and stall detection, aimed at a maximum 5 second door operation. BLE/UWB proximity sensing for hands-free actuation. Power system for a battery-powered wearable remote.',
      url: 'https://handidoor.com/',
    },
    {
      name: 'Ignita Forge',
      years: 'CEO and Founder, Bucharest, Jun 2024–Aug 2026',
      summary:
        'Finished chapter, stopped August 2026. Not an active company. Modular self-locking portable grill in CATIA, from CAD through a laser-cut SS304 prototype, design patented. Web, sales, marketing, and supply chain, full P&L.',
    },
    {
      name: 'Creative Motion',
      years: 'Product Design Engineer, Bucharest, Nov 2019–Jul 2023',
      summary:
        'Shark Tank Romania: 5 offers, company valuation US$2MM. Prototype designs in SOLIDWORKS, 3D printed, four projects including Blinkr and Ntropy.',
    },
    {
      name: 'Trinity University',
      years: 'San Antonio, Jan 2025–May 2025',
      summary:
        'Data Analytics and Technology Assistant, Jan 2025–Apr 2025: AppSheet dashboards for Service Desk KPIs. Calculus teaching assistant, Jan 2025–May 2025.',
    },
  ],
  projects: [
    {
      name: 'Animula',
      years: 'Jan 2026–May 2026',
      summary:
        'On-device AI voice assistant in active development. It runs fully offline on an NVIDIA Jetson Orin Nano (8 GB), on a carrier board designed in Altium, with no network path for audio or transcripts to leave the device. On 19 Dec 2026, on L4T R39.2.2 in MAXN_SUPER, Nanbeige4.3-3B (Q4_K_M) with DFlash2 passed a synthetic context test twice at a 23,552-token window. Over 20 warm lookups, time to first token was 512.14 ms (p50) and 513.86 ms (p50), and decode was 22.5 tokens/s (p50) and 22.48 tokens/s (p50). Those rates are from copying short identifiers, not conversational answers.',
      url: 'https://github.com/Tudre/Animula',
    },
    {
      name: 'aha',
      years: '',
      summary: 'Testing creativity architectures.',
      url: 'https://github.com/Tudre/aha',
    },
    {
      name: 'Able Physics',
      years: '2026–27',
      summary:
        'Senior design, in progress. Mobility-device sensor for a smart cane that measures load and gait, detects when the cane is dropped, and sends a Bluetooth alert.',
      url: 'https://ablephysics.com/',
    },
    {
      name: 'Rope Walker',
      years: '',
      summary:
        'Rope-climbing robot, team project. Climbs an 11 mm rope with a PIC16F88, a DRV8871 motor driver, and ultrasonic sensing. LCD corruption debugging used bisection tests, and a stack-overflow theory was ruled out because the failure was deterministic.',
      url: 'https://digitalcommons.trinity.edu/engine_mechatronics/24/',
    },
    {
      name: 'Smart Energy Monitor',
      years: 'Jul 2025–Dec 2025',
      summary:
        'Study abroad at the University of Auckland, team project. ATmega328P and a 7-segment display for real-time AC usage. Analog sensing in LTspice. Embedded C for sensing, energy calculation, and the display. Checked in Proteus and on hardware.',
    },
  ],
  contact: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/tudor-constantinescu-094700198/',
    },
    { label: 'X', href: 'https://x.com/tudreco' },
    { label: 'GitHub', href: 'https://github.com/Tudre/tudre' },
    { label: 'Pilot', href: 'https://pilotlink.com/tudorc' },
    { label: 'tconstan@trinity.edu', href: 'mailto:tconstan@trinity.edu' },
  ],
}
