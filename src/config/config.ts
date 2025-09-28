import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGO_URI || "",
  vtApiKey: process.env.VT_API_KEY || "",
  vdApiKey: process.env.VD_API_KEY || "",
  logLevel: process.env.LOG_LEVEL || "info",
};
