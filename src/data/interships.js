let internships = [
  {
    id: 1,
    organization_id: 1,
    organization_type: "company",
    title: "Frontend Developer Intern",
    type: "Onsite",
    stipend: "Rp2.000.000",
    status: "active",
    location: "Jakarta Selatan",
    description: "Membantu membangun dashboard internal menggunakan React.",
    requirements: ["React dasar", "HTML", "CSS"],
    posted_at: "2025-01-10",
  },
  {
    id: 2,
    organization_id: 3,
    organization_type: "education",
    title: "Teaching Assistant",
    type: "Hybrid",
    stipend: "Unpaid",
    status: "active",
    location: "Bandung",
    description: "Membantu dosen dalam mendampingi kelas pemrograman.",
    requirements: ["Algoritma", "Pemrograman"],
    posted_at: "2025-01-11",
  }
];

const getNewInternshipId = () => internships.length + 1;

export { internships, getNewInternshipId };
