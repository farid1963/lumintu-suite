import db from "./db";

export interface Member {
  id?: number;
  name: string;
  email: string;
  password: string;
  createdAt?: string;
}

export function getMembers() {
  return db
    .prepare(
      `
      SELECT *
      FROM members
      ORDER BY id DESC
    `
    )
    .all();
}

export function getMember(
  id: number
) {
  return db
    .prepare(
      `
      SELECT *
      FROM members
      WHERE id = ?
    `
    )
    .get(id);
}

export function getMemberByEmail(
  email: string
) {
  return db
    .prepare(
      `
      SELECT *
      FROM members
      WHERE email = ?
    `
    )
    .get(email);
}

export function createMember(
  member: Member
) {
  return db
    .prepare(
      `
      INSERT INTO members (
        name,
        email,
        password
      )
      VALUES (?, ?, ?)
    `
    )
    .run(
      member.name,
      member.email,
      member.password
    );
}

export function deleteMember(
  id: number
) {
  return db
    .prepare(
      `
      DELETE FROM members
      WHERE id = ?
    `
    )
    .run(id);
}