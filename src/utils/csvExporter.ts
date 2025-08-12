// src/utils/csvExporter.ts
import { stringify } from "csv-stringify";
import { WaitlistUser, IWaitlistUser } from "../models/WaitlistUser";

/**
 * Convert an array of WaitlistUser documents into CSV string.
 */
export const generateCsv = async (
  users: IWaitlistUser[]
): Promise<Buffer> => {
  // Define CSV header and mapping
  const header = [
    "Name",
    "Email",
    "Phone",
    "Role",
    "Properties",
    "City",
    "Contact Method",
    "Comments",
    "Created At",
  ];

  const records = users.map((u) => [
    u.name,
    u.email,
    u.phone || "",
    u.role || "",
    u.properties || "",
    u.city || "",
    u.contactMethod || "",
    u.comments || "",
    u.createdAt.toISOString(),
  ]);

  const csvBuffer = await new Promise<Buffer>((resolve, reject) => {
    stringify(
      records,
      {
        header: true,
        columns: header,
        quoted: true,
      },
      (err, output) => {
        if (err) return reject(err);
        resolve(Buffer.from(output));
      }
    );
  });

  return csvBuffer;
};