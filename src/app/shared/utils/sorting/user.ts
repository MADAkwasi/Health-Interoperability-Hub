/* eslint-disable no-unused-vars */
import { User, Role } from '@shared/models';

export function filterUsersBySearchTerm(users: User[], searchTerm: string): User[] {
  if (!searchTerm.trim()) return users;
  const term = searchTerm.toLowerCase();
  return users.filter(
    (user) => user.name.toLowerCase().includes(term) || user.email.toLowerCase().includes(term),
  );
}

export function filterRolesBySearchTerm(roles: Role[], searchTerm: string): Role[] {
  if (!searchTerm.trim()) return roles;
  const term = searchTerm.toLowerCase();
  return roles.filter((role) => role.name.toLowerCase().includes(term));
}

const ROLE_OPTIONS = ['Patient', 'Doctor', 'Nurse', 'Lab Practitioner'];
const DEPARTMENT_OPTIONS = ['Orthopedics', 'Pediatrics', 'Cardiology'];
const STATUS_OPTIONS = ['Active', 'Inactive'];

function createSortFunction(targetValue: string, getValue: (user: User) => string) {
  return (firstUser: User, secondUser: User) => {
    const firstUserMatches = getValue(firstUser) === targetValue;
    const secondUserMatches = getValue(secondUser) === targetValue;

    if (firstUserMatches && !secondUserMatches) return -1;
    if (!firstUserMatches && secondUserMatches) return 1;
    return 0;
  };
}

export function sortUsersByCriteria(users: User[], sortId: string): User[] {
  const sortedUsers = [...users];

  if (ROLE_OPTIONS.includes(sortId)) {
    const targetRole = sortId === 'Patient' ? 'Patient' : sortId;
    return sortedUsers.sort(createSortFunction(targetRole, (user: User) => user.role));
  }

  if (DEPARTMENT_OPTIONS.includes(sortId)) {
    return sortedUsers.sort(createSortFunction(sortId, (user: User) => user.department));
  }

  if (STATUS_OPTIONS.includes(sortId)) {
    return sortedUsers.sort(createSortFunction(sortId, (user: User) => user.status));
  }

  return sortedUsers;
}
