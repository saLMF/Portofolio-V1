// Single source of truth for everything the page says.
// Edit text here; components don't hard-code copy.

export const profile = {
  name: "Faisal Maulud Fazry",
  monogram: "FMF",
  roles: ["Front-End Developer", "Student"],
  university: 'Universitas Komputer Indonesia "UNIKOM"',
  major: "Teknik Informatika",
  bio: `Nama saya adalah Faisal Maulud Fazry, seorang mahasiswa dari Universitas Komputer Indonesia "UNIKOM" yang sedang menekuni bidang Teknik Informatika. Saya memiliki tekad yang kuat untuk terus belajar dan mengasah keterampilan saya demi mencapai kesempurnaan. Selalu berusaha untuk menemukan solusi terbaik dalam setiap proyek yang saya kerjakan dan memiliki minat besar di bidang front-end web.`,
  cvUrl: "https://drive.google.com/file/d/1FuPGZhHHbhzkUdGfAMI4IAPL02Bdg8cG/view?usp=drive_link",
  // TODO: verify these — carried over from the old site.
  stats: [
    { value: 8, suffix: "+", label: "Months of experience" },
    { value: 3, suffix: "+", label: "Projects created" },
  ],
};

export const socials = [
  { label: "GitHub", handle: "@saLMF", href: "https://github.com/saLMF" },
  { label: "Instagram", handle: "@isaeall", href: "https://www.instagram.com/isaeall/" },
];

export const projects = [
  {
    title: "Eredit",
    description:
      "Ini merupakan project website yang dibuat saat kelas 11 dan terinspirasi dari reddit dengan versi yang bisa diakses oleh orang indonesia.",
    image: "/images/Project1.webp",
    stack: ["React", "TailwindCSS", "NextJS"],
    href: "https://eredit.vercel.app/",
  },
  {
    title: "Web Class",
    description:
      "Website ini dibuat saat kelas 11, website ini khusus digunakan oleh siswa RPL3 agar bisa mengenang kegiatan dan melihat jadwal mata pelajaran atau piket.",
    image: "/images/Project2.webp",
    stack: ["React", "JavaScript", "TailwindCSS"],
    href: "https://xii-rpl3.vercel.app/",
  },
  // Smart Attendance (kelas 12) was commented out in the old site.
  // Re-add it here if it's public — the "3+ projects" stat above needs it.
];

export type Level = "Intermediate" | "Beginner";

export const skills: { name: string; icon: string; level: Level }[] = [
  { name: "HTML", icon: "/images/html.webp", level: "Intermediate" },
  { name: "CSS", icon: "/images/css.webp", level: "Intermediate" },
  { name: "JavaScript", icon: "/images/JS.webp", level: "Beginner" },
  { name: "React", icon: "/images/React.webp", level: "Beginner" },
  { name: "Tailwind", icon: "/images/TailwindCSS.webp", level: "Beginner" },
  { name: "Bootstrap", icon: "/images/bootstrap.webp", level: "Beginner" },
  { name: "Vue", icon: "/images/Vue.webp", level: "Beginner" },
  { name: "Node.js", icon: "/images/Node.webp", level: "Beginner" },
  { name: "PHP", icon: "/images/Php.webp", level: "Beginner" },
  { name: "Python", icon: "/images/Python.webp", level: "Beginner" },
];

export const tools = [
  { name: "GitHub", icon: "/images/Github.webp", note: "Code repo" },
  { name: "Git", icon: "/images/Git.webp", note: "Version control" },
  { name: "npm", icon: "/images/Npm.webp", note: "Package manager" },
  { name: "XAMPP", icon: "/images/XAMPP.webp", note: "PHP local server" },
];

export const formspreeId = "mrbzwqno";

export const sections = ["about", "work", "stack", "contact"] as const;
