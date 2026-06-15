const requests =
  new Map<
    string,
    {
      count: number;
      expires: number;
    }
  >();

export function rateLimit(
  key: string,
  maxRequests = 60,
  windowMs = 60000
) {
  const now = Date.now();

  const existing =
    requests.get(key);

  if (
    !existing ||
    existing.expires < now
  ) {
    requests.set(key, {
      count: 1,
      expires:
        now + windowMs,
    });

    return true;
  }

  if (
    existing.count >=
    maxRequests
  ) {
    return false;
  }

  existing.count++;

  requests.set(
    key,
    existing
  );

  return true;
}