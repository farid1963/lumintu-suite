import {
  Pool,
  PoolClient,
  QueryResult,
  QueryResultRow,
} from "pg";

declare global {
  // eslint-disable-next-line no-var
  var postgresPool:
    | Pool
    | undefined;
}

function createPool():
  | Pool
  | undefined {
  const connectionString =
    process.env.POSTGRES_URL;

  if (!connectionString) {
    console.warn(
      "[POSTGRES] POSTGRES_URL not configured"
    );

    return undefined;
  }

  return new Pool({
    connectionString,

    max: 20,
    min: 2,

    idleTimeoutMillis:
      30000,

    connectionTimeoutMillis:
      10000,

    ssl:
      process.env.NODE_ENV ===
      "production"
        ? {
            rejectUnauthorized:
              false,
          }
        : false,
  });
}

export const pool:
  | Pool
  | undefined =
  global.postgresPool ??
  createPool();

if (
  process.env.NODE_ENV !==
    "production" &&
  pool
) {
  global.postgresPool =
    pool;
}

if (pool) {
  pool.on(
    "connect",
    () => {
      console.log(
        "[POSTGRES] Connected"
      );
    }
  );

  pool.on(
    "error",
    (err) => {
      console.error(
        "[POSTGRES] Pool Error:",
        err
      );
    }
  );
}

export async function query<
  T extends QueryResultRow = any
>(
  text: string,
  params?: any[]
): Promise<QueryResult<T>> {
  if (!pool) {
    throw new Error(
      "POSTGRES_URL not configured"
    );
  }

  const start =
    Date.now();

  try {
    const result =
      await pool.query<T>(
        text,
        params
      );

    const duration =
      Date.now() -
      start;

    if (
      process.env.NODE_ENV ===
      "development"
    ) {
      console.log(
        "[POSTGRES QUERY]",
        {
          duration,
          rows:
            result.rowCount,
        }
      );
    }

    return result;
  } catch (error) {
    console.error(
      "[POSTGRES QUERY ERROR]",
      error
    );

    throw error;
  }
}

export async function getClient(): Promise<PoolClient> {
  if (!pool) {
    throw new Error(
      "POSTGRES_URL not configured"
    );
  }

  return pool.connect();
}

export async function healthCheck(): Promise<boolean> {
  try {
    if (!pool) {
      return false;
    }

    await pool.query(
      "SELECT NOW()"
    );

    return true;
  } catch {
    return false;
  }
}

export async function disconnect(): Promise<void> {
  if (pool) {
    await pool.end();
  }
}

export default pool;