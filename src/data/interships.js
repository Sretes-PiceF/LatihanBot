export let internships = [
  {
    id: 101,
    company_id: 1,
    title: "Frontend Developer Intern",
    type: "Remote",
    stipend: "Paid",
    status: "active",
  },
  {
    id: 102,
    company_id: 2,
    title: "UI/UX Designer Intern",
    type: "On-site",
    stipend: "Unpaid",
    status: "active",
  },
];

export const getNewInternshipId = () => {
  if (internships.length === 0) return 101;
  return internships[internships.length - 1].id + 1;
};