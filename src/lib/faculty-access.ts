import type { SessionUser } from '@/lib/auth';

export function isFacultySessionUser(user?: Pick<SessionUser, 'role'> | null): boolean {
  return user?.role === 'Educator' || user?.role === 'Faculty';
}

function normalizeName(name?: string | null): string {
  return (name || '').trim().toLowerCase();
}

function normalizeDept(dept?: string | null): string | null {
  const clean = (dept || '').trim().toUpperCase();
  return clean || null;
}

/**
 * Checks whether a subject is assigned to the given Faculty user.
 *
 * Assignment rule:
 * 1. Subject must belong to the faculty member's department.
 * 2. If `subject.professorName` is populated, it is authoritative and must match `user.fullName` (case-insensitive).
 * 3. Only when `subject.professorName` is empty/null do we fall back to checking `syllabus.instructorId === user.id`.
 */
export function isSubjectAssignedToFaculty(
  subject: {
    departmentId?: string | null;
    professorName?: string | null;
    syllabi?: Array<{ instructorId?: number | null }>;
  } | null | undefined,
  user: Pick<SessionUser, 'id' | 'fullName' | 'departmentId'> | null | undefined
): boolean {
  if (!subject || !user) return false;
  const userDept = normalizeDept(user.departmentId);
  const subjDept = normalizeDept(subject.departmentId);
  if (!userDept || !subjDept || userDept !== subjDept) return false;

  const profName = normalizeName(subject.professorName);
  const userName = normalizeName(user.fullName);
  if (profName) {
    return Boolean(userName) && profName === userName;
  }

  const uid = parseInt(String(user.id || '0'), 10) || 0;
  if (uid <= 0) return false;
  return Array.isArray(subject.syllabi) && subject.syllabi.some((sy) => Number(sy.instructorId) === uid);
}

/**
 * Checks whether a syllabus is assigned to the given Faculty user.
 */
export function isSyllabusAssignedToFaculty(
  syllabus: {
    departmentId?: string | null;
    instructorId?: number | null;
    subject?: {
      departmentId?: string | null;
      professorName?: string | null;
    } | null;
  } | null | undefined,
  user: Pick<SessionUser, 'id' | 'fullName' | 'departmentId'> | null | undefined
): boolean {
  if (!syllabus || !user) return false;
  const userDept = normalizeDept(user.departmentId);
  const sylDept = normalizeDept(syllabus.departmentId || syllabus.subject?.departmentId);
  if (!userDept || !sylDept || userDept !== sylDept) return false;

  const profName = normalizeName(syllabus.subject?.professorName);
  const userName = normalizeName(user.fullName);
  if (profName) {
    return Boolean(userName) && profName === userName;
  }

  const uid = parseInt(String(user.id || '0'), 10) || 0;
  return uid > 0 && Number(syllabus.instructorId) === uid;
}

/**
 * Prisma `where` clause restricting `prisma.subject` queries strictly to subjects assigned to this Faculty user.
 * Returns `null` if the faculty user has no assigned department or valid identity (caller should return empty list).
 */
export function buildFacultySubjectWhere(
  user: Pick<SessionUser, 'id' | 'fullName' | 'departmentId'> | null | undefined
): Record<string, any> | null {
  if (!user) return null;
  const deptCode = normalizeDept(user.departmentId);
  if (!deptCode) return null;

  const cleanName = (user.fullName || '').trim();
  const uid = parseInt(String(user.id || '0'), 10) || 0;

  const matchBranches: any[] = [];
  if (cleanName) {
    matchBranches.push({ professorName: { equals: cleanName, mode: 'insensitive' } });
  }
  if (uid > 0) {
    matchBranches.push({
      AND: [
        { OR: [{ professorName: null }, { professorName: '' }] },
        { syllabi: { some: { instructorId: uid } } },
      ],
    });
  }

  if (matchBranches.length === 0) return null;

  return {
    departmentId: deptCode,
    OR: matchBranches,
  };
}

/**
 * Prisma `where` clause restricting `prisma.syllabus` queries strictly to syllabi assigned to this Faculty user.
 * Returns `null` if the faculty user has no assigned department or valid identity (caller should return empty list).
 */
export function buildFacultySyllabusWhere(
  user: Pick<SessionUser, 'id' | 'fullName' | 'departmentId'> | null | undefined
): Record<string, any> | null {
  if (!user) return null;
  const deptCode = normalizeDept(user.departmentId);
  if (!deptCode) return null;

  const cleanName = (user.fullName || '').trim();
  const uid = parseInt(String(user.id || '0'), 10) || 0;

  const matchBranches: any[] = [];
  if (cleanName) {
    matchBranches.push({
      subject: { professorName: { equals: cleanName, mode: 'insensitive' } },
    });
  }
  if (uid > 0) {
    matchBranches.push({
      AND: [
        { instructorId: uid },
        { subject: { OR: [{ professorName: null }, { professorName: '' }] } },
      ],
    });
  }

  if (matchBranches.length === 0) return null;

  return {
    departmentId: deptCode,
    OR: matchBranches,
  };
}
