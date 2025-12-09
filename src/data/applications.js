let applications = [
  {
    id: 1,
    internship_id: 1,
    user_id: 101,
    status: "submitted",
    applied_at: "2025-01-12"
  },
  {
    id: 2,
    internship_id: 2,
    user_id: 102,
    status: "reviewed",
    applied_at: "2025-01-13"
  }
];

export const getNewApplicationId = () => applications.length + 1;

export { applications };
