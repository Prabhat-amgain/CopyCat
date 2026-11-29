import type {
  CareerDepartment,
  CareerEmploymentType,
  CareerRole,
} from '../types/site';

export function filterCareerRoles(
  roles: CareerRole[],
  department: 'All' | CareerDepartment,
  employmentType: 'All' | CareerEmploymentType
): CareerRole[] {
  return roles.filter((role) => {
    const matchesDepartment =
      department === 'All' || role.department === department;
    const matchesType =
      employmentType === 'All' || role.type === employmentType;
    return matchesDepartment && matchesType;
  });
}
