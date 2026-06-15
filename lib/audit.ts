import db from "@/lib/db";

interface AuditInput {
  userId?: number | null;
  action: string;
  entity?: string;
  entityId?: number | null;
  description?: string;
  ipAddress?: string;
}

export function createAuditLog(
  data: AuditInput
) {
  try {
    db.prepare(`
      INSERT INTO audit_logs (
        userId,
        action,
        entity,
        entityId,
        description,
        ipAddress
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      data.userId || null,
      data.action,
      data.entity || "",
      data.entityId || null,
      data.description || "",
      data.ipAddress || ""
    );

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}