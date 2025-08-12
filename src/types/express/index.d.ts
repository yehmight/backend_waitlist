import { IUser } from "../../models/User"; // adjust path if needed

declare global {
  namespace Express {
    interface Request {
      user?: IUser; // or whatever your user type is
    }
  }
}
