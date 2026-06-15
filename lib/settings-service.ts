import db from "./db";

export interface Setting {
  id: number;
  settingKey: string;
  settingValue: string;
}

export const settingsService = {
  getAll() {
    return db.prepare(`
      SELECT *
      FROM settings
      ORDER BY settingKey
    `).all();
  },

  get(key: string) {
    const row = db.prepare(`
      SELECT settingValue
      FROM settings
      WHERE settingKey = ?
    `).get(key) as
      | { settingValue: string }
      | undefined;

    return row?.settingValue ?? "";
  },

  set(
    key: string,
    value: string
  ) {
    return db.prepare(`
      UPDATE settings
      SET
        settingValue = ?,
        updatedAt = CURRENT_TIMESTAMP
      WHERE settingKey = ?
    `).run(
      value,
      key
    );
  },

  getBoolean(
    key: string
  ) {
    return (
      this.get(key) === "true"
    );
  },

  getNumber(
    key: string
  ) {
    return Number(
      this.get(key) || 0
    );
  },

  getSiteName() {
    return this.get(
      "site_name"
    );
  },

  getLogo() {
    return this.get(
      "logo_url"
    );
  },

  getAffiliateRate() {
    return this.getNumber(
      "affiliate_commission"
    );
  },

  isMaintenanceMode() {
    return this.getBoolean(
      "maintenance_mode"
    );
  },
};