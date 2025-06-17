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

export function sortUsersByCriteria(users: User[], sortId: string): User[] {
  const sortedUsers = [...users];

  if (['Patient', 'Doctor', 'Nurse', 'Lab Practitioner'].includes(sortId)) {
    const targetRole = sortId === 'Patient' ? 'Patient' : sortId;
    return sortedUsers.sort((a, b) => {
      if (a.role === targetRole && b.role !== targetRole) return -1;
      if (a.role !== targetRole && b.role === targetRole) return 1;
      return 0;
    });
  }

  if (['Orthopedics', 'Pediatrics', 'Cardiology'].includes(sortId)) {
    return sortedUsers.sort((a, b) => {
      if (a.department === sortId && b.department !== sortId) return -1;
      if (a.department !== sortId && b.department === sortId) return 1;
      return 0;
    });
  }

  if (['Active', 'Inactive'].includes(sortId)) {
    return sortedUsers.sort((a, b) => {
      if (a.status === sortId && b.status !== sortId) return -1;
      if (a.status !== sortId && b.status === sortId) return 1;
      return 0;
    });
  }

  return sortedUsers;
}
