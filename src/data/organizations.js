export let organizations = [
  {
    id: 1,
    name: "TechNusa Solutions",
    type: "company",
    logo_url: "https://example.com/logo1.png",
    email: "contact@technusa.com",
    phone: "021123456",
    website: "https://technusa.com",
    address: "Jakarta Selatan",
  },
  {
    id: 2,
    name: "Universitas Andalas",
    type: "education",
    logo_url: "https://example.com/unand.png",
    email: "info@unand.ac.id",
    phone: "07511234",
    website: "https://unand.ac.id",
    address: "Padang",
  },
  {
    id: 3,
    name: "Lembaga Pelatihan Kreatif",
    type: "other",
    logo_url: "",
    email: "admin@lpkkreatif.org",
    phone: "021883322",
    website: "https://lpkkreatif.org",
    address: "Bandung",
  },
];

export function getNewOrganizationId() {
  return organizations.length + 1;
}
