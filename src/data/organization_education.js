export let organization_education = [
  {
    id: 2,
    institution_type: "university",
    accreditation: "A",
    rector_name: "Prof. Dr. Hanafi",
    founded_year: 1956,
  },
];

export function addEducationDetail(data) {
  organization_education.push(data);
}
