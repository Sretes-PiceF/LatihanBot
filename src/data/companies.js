export let companies = [
  {
    id: 1,
    name: "TechNusa Solutions",
    industry: "Technology",
    location: "Jakarta Selatan",
    website: "https://technusa.com",
  },
  {
    id: 2,
    name: "Kreatif Visual Studio",
    industry: "Creative Agency",
    location: "Bandung",
    website: "https://kreatifvisual.id",
  },
  {
    id: 3,
    name: "Nusantara Fintech Group",
    industry: "Finance",
    location: "Jakarta Pusat",
    website: "https://nusantarafintech.co.id",
  },
  {
    id: 4,
    name: "Sagara Retail Indonesia",
    industry: "Retail",
    location: "Surabaya",
    website: "https://sagararetail.id",
  },
  {
    id: 5,
    name: "MajuBersama Logistics",
    industry: "Logistics",
    location: "Bekasi",
    website: "https://majulogistics.com",
  },
  {
    id: 6,
    name: "Gemilang EduTech",
    industry: "Education",
    location: "Yogyakarta",
    website: "https://gemilangedutech.id",
  },
  {
    id: 7,
    name: "ArsipCloud Systems",
    industry: "Cloud Computing",
    location: "Jakarta Barat",
    website: "https://arsipcloud.io",
  },
  {
    id: 8,
    name: "Mandala Food Industries",
    industry: "Food & Beverage",
    location: "Depok",
    website: "https://mandalafood.co.id",
  },
  {
    id: 9,
    name: "Prima Medika Pharma",
    industry: "Healthcare",
    location: "Bogor",
    website: "https://primamedika.id",
  },
  {
    id: 10,
    name: "Orbit Digital Marketing",
    industry: "Marketing",
    location: "Semarang",
    website: "https://orbitdigital.id",
  },
];

export const getNewCompanyId = () => {
  if (companies.length === 0) return 1;
  return companies[companies.length - 1].id + 1;
};
