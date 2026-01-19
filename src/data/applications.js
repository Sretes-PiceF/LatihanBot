export let applications = [
  {
    id: 1,
    internship_id: 1, // Relasi ke internships
    status: "pending",
    applied_at: "2023-10-28T08:00:00Z",
    resume_url: "https://linkedin.com/in/fadhil-profile",
    cover_letter: "Saya sangat antusias mendaftar posisi ini...",
  },
  {
    id: 2,
    internship_id: 2,
    status: "in_progress",
    applied_at: "2023-10-25T10:00:00Z",
    resume_url: "https://github.com/fadhil-dev",
    cover_letter: "Saya menguasai Golang dan PostgreSQL...",
  },
  {
    id: 3,
    internship_id: 3,
    status: "in_review",
    applied_at: "2023-10-20T14:30:00Z",
    resume_url: "https://drive.google.com/resume-fadhil",
    cover_letter: "Saya memiliki sertifikat Google Data Analytics...",
  },
];
