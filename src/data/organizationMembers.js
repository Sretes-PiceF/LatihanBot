let organization_members = [
  {
    id: 1,
    organization_id: 1,
    user_id: 101,
    role: "member", // default
  }
];

export const getNewOrgMemberId = () => organization_members.length + 1;

export { organization_members };
