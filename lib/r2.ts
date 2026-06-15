import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const accountId = process.env.R2_ACCOUNT_ID;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const bucketName = process.env.R2_BUCKET_NAME;

if (
  !accountId ||
  !accessKeyId ||
  !secretAccessKey ||
  !bucketName
) {
  console.warn(
    "[R2] Environment variables not configured yet."
  );
}

export const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: accessKeyId || "",
    secretAccessKey: secretAccessKey || "",
  },
});

export async function uploadFile(
  key: string,
  buffer: Buffer,
  contentType: string
) {
  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    Body: buffer,
    ContentType: contentType,
  });

  await r2.send(command);

  return {
    success: true,
    key,
  };
}

export async function deleteFile(
  key: string
) {
  const command = new DeleteObjectCommand({
    Bucket: bucketName,
    Key: key,
  });

  await r2.send(command);

  return {
    success: true,
  };
}

export async function createSignedUrl(
  key: string,
  expiresIn = 3600
) {
  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: key,
  });

  return getSignedUrl(
    r2,
    command,
    {
      expiresIn,
    }
  );
}

export function getPublicUrl(
  key: string
) {
  const publicDomain =
    process.env.R2_PUBLIC_URL;

  if (!publicDomain) {
    throw new Error(
      "R2_PUBLIC_URL missing."
    );
  }

  return `${publicDomain}/${key}`;
}

export default r2;