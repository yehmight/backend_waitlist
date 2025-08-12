// src/utils/sendEmail.ts
import sgMail from "@sendgrid/mail";
import dotenv from "dotenv";

dotenv.config();

const { SENDGRID_API_KEY, SENDGRID_FROM_EMAIL } = process.env;

if (!SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY missing from .env");
}
if (!SENDGRID_FROM_EMAIL) {
  throw new Error("SENDGRID_FROM_EMAIL missing from .env");
}

sgMail.setApiKey(SENDGRID_API_KEY);

export interface EmailPayload {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export const sendEmail = async (payload: EmailPayload): Promise<void> => {
  const msg = {
    to: payload.to,
    from: SENDGRID_FROM_EMAIL,
    subject: payload.subject,
    text: payload.text,
    html: payload.html,
  };

  await sgMail.send(msg);
};
