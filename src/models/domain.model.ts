import mongoose, { Schema, Document } from "mongoose";

export interface IDomain extends Document {
  url: string;
  status: "ready" | "onAnalysis";
  vtData?: any;
  whoisData?: any;
  vdData?: any;
  lastScannedAt?: Date;
}

const DomainSchema: Schema = new Schema({
  url: { type: String, required: true, unique: true },
  status: { type: String, enum: ["ready", "onAnalysis"], default: "onAnalysis" },
  vtData: { type: Schema.Types.Mixed },
  whoisData: { type: Schema.Types.Mixed },
  vdData: { type: Schema.Types.Mixed },
  lastScannedAt: { type: Date },
});

export default mongoose.model<IDomain>("Domain", DomainSchema);
