// src/controllers/waitlistController.ts
import { Request, Response } from "express";
import { z, ZodError } from "zod";
import { WaitlistUser, IWaitlistUser } from "../models/WaitlistUser";
import { sendEmail } from "../utils/sendEmail";
import { generateCsv } from "../utils/csvExporter";

const waitlistSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  role: z.string().optional(),
  properties: z.string().optional(),
  city: z.string().optional(),
  contactMethod: z.string().optional(),
  comments: z.string().optional(),
});

export const submitWaitlist = async (req: Request, res: Response) => {
  try {
    const parsed = waitlistSchema.parse(req.body);

    // Check if email already exists
    const existing = await WaitlistUser.findOne({ email: parsed.email });
    if (existing) {
      return res
        .status(400)
        .json({ message: "An entry with this email already exists" });
    }

    // Persist entry
    const newUser = new WaitlistUser(parsed);
    await newUser.save();

    // Send welcome email, but don't block or fail if it errors
    try {
      await sendEmail({
        to: parsed.email,
        subject: "Welcome to the Waitlist",
        text: `Hi ${parsed.name},\n\nThank you for joining our waitlist! We will keep you updated.\n\nBest regards,\nTeam`,
        html: `<p>Hi ${parsed.name},</p><p>Thank you for joining our waitlist! We will keep you updated.</p>`,
      });
    } catch (emailErr) {
      console.error("Email sending error:", emailErr);
      // optionally log the error but do NOT fail the request
    }

    return res.status(201).json({ message: "Waitlist entry created" });
  } catch (err: any) {
    if (err instanceof ZodError) {
      return res.status(400).json({ errors: err.issues });
    }
    console.error(err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

export const downloadWaitlistCSV = async (_req: Request, res: Response) => {
  try {
    const users = await WaitlistUser.find().lean();

    const csvBuffer = await generateCsv(users as IWaitlistUser[]);

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="waitlist-${Date.now()}.csv"`
    );

    return res.send(csvBuffer);
  } catch (err: any) {
    console.error("CSV generation error:", err);
    return res
      .status(500)
      .json({ message: "Could not generate CSV", error: err.message });
  }
};


// // src/controllers/waitlistController.ts
// import { Request, Response } from "express";
// import { z , ZodError } from "zod";
// import { WaitlistUser, IWaitlistUser } from "../models/WaitlistUser";
// import { sendEmail } from "../utils/sendEmail";
// import { generateCsv } from "../utils/csvExporter";

// const waitlistSchema = z.object({
//   name: z.string().min(1, "Name is required"),
//   email: z.string().email("Invalid email"),
//   phone: z.string().optional(),
//   role: z.string().optional(),
//   properties: z.string().optional(),
//   city: z.string().optional(),
//   contactMethod: z.string().optional(),
//   comments: z.string().optional(),
// });

// export const submitWaitlist = async (req: Request, res: Response) => {
//   try {
//     const parsed = waitlistSchema.parse(req.body);

//     // Check if email already exists
//     const existing = await WaitlistUser.findOne({ email: parsed.email });
//     if (existing) {
//       return res
//         .status(400)
//         .json({ message: "An entry with this email already exists" });
//     }

//     // Persist entry
//     const newUser = new WaitlistUser(parsed);
//     await newUser.save();

//     // Send welcome email
//     await sendEmail({
//       to: parsed.email,
//       subject: "Welcome to the Waitlist",
//       text: `Hi ${parsed.name},\n\nThank you for joining our waitlist! We will keep you updated.\n\nBest regards,\nTeam`,
//       html: `<p>Hi ${parsed.name},</p><p>Thank you for joining our waitlist! We will keep you updated.</p>`,
//     });

//     return res.status(201).json({ message: "Waitlist entry created" });
//   } catch (err: any) {
//     if (err instanceof ZodError) {
//       return res.status(400).json({ errors: err.issues }); // use .issues instead of .errors
//     }
  
//     console.error(err);
//     return res
//       .status(500)
//       .json({ message: "Internal server error", error: err.message });
//   }
// };

// export const downloadWaitlistCSV = async (_req: Request, res: Response) => {
//   try {
//     const users = await WaitlistUser.find().lean();

//     const csvBuffer = await generateCsv(users as IWaitlistUser[]);

//     res.setHeader(
//       "Content-Type",
//       "text/csv; charset=utf-8"
//     );
//     res.setHeader(
//       "Content-Disposition",
//       `attachment; filename="waitlist-${Date.now()}.csv"`
//     );

//     return res.send(csvBuffer);
//   } catch (err: any) {
//     console.error("CSV generation error:", err);
//     return res
//       .status(500)
//       .json({ message: "Could not generate CSV", error: err.message });
//   }
// };


// // src/controllers/waitlistController.ts
// import { Request, Response } from "express";
// import { z , ZodError } from "zod";

// import { WaitlistUser, IWaitlistUser } from "../models/WaitlistUser";
// import { sendEmail } from "../utils/sendEmail";
// import { generateCsv } from "../utils/csvExporter";

// const waitlistSchema = z.object({
//   name: z.string().min(1, "Name is required"),
//   email: z.string().email("Invalid email"),
//   phone: z.string().optional(),
//   role: z.string().optional(),
//   properties: z.string().optional(),
//   city: z.string().optional(),
//   contactMethod: z.string().optional(),
//   comments: z.string().optional(),
// });

// export const submitWaitlist = async (req: Request, res: Response) => {
//   try {
//     const parsed = waitlistSchema.parse(req.body);

//     // Check if email already exists
//     const existing = await WaitlistUser.findOne({ email: parsed.email });
//     if (existing) {
//       return res
//         .status(400)
//         .json({ message: "An entry with this email already exists" });
//     }

//     // Persist entry
//     const newUser = new WaitlistUser(parsed);
//     await newUser.save();

//     // Send welcome email
//     await sendEmail({
//       to: parsed.email,
//       subject: "Welcome to the Waitlist",
//       text: `Hi ${parsed.name},\n\nThank you for joining our waitlist! We will keep you updated.\n\nBest regards,\nTeam`,
//       html: `<p>Hi ${parsed.name},</p><p>Thank you for joining our waitlist! We will keep you updated.</p>`,
//     });

//     return res.status(201).json({ message: "Waitlist entry created" });
//   } catch (err: any) {
//     if (err instanceof ZodError) {
//       return res.status(400).json({ errors: (err as any).errors });
//     }
//     console.error(err);
//     return res
//       .status(500)
//       .json({ message: "Internal server error", error: err.message });
//   }
// };

// export const downloadWaitlistCSV = async (_req: Request, res: Response) => {
//   try {
//     const users = await WaitlistUser.find().lean();

//     const csvBuffer = await generateCsv(users as IWaitlistUser[]);

//     res.setHeader(
//       "Content-Type",
//       "text/csv; charset=utf-8"
//     );
//     res.setHeader(
//       "Content-Disposition",
//       `attachment; filename="waitlist-${Date.now()}.csv"`
//     );

//     return res.send(csvBuffer);
//   } catch (err: any) {
//     console.error("CSV generation error:", err);
//     return res
//       .status(500)
//       .json({ message: "Could not generate CSV", error: err.message });
//   }
// };