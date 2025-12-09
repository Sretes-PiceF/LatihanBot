export let organization_others = [
  {
    id: 3,
    category: "Training Center",
    description: "Lembaga pelatihan dan pengembangan skill kreatif.",
  },
];

export function addOtherDetail(data) {
  organization_others.push(data);
}
