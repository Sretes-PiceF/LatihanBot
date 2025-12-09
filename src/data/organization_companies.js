export let organization_companies = [
  {
    id: 1,
    industry: "Technology",
    company_size: "Medium",
    established_year: 2010,
    linkedin: "https://linkedin.com/company/technusa",
    npwp_number: "09.123.456.7-897.000",
  },
];

export function addCompanyDetail(data) {
  organization_companies.push(data);
}
