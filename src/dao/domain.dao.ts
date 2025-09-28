import DomainModel, { IDomain } from "../models/domain.model";

export const findByUrl = async (url: string): Promise<IDomain | null> => {
  return DomainModel.findOne({ url }).exec();
};

export const create = async (url: Partial<IDomain>): Promise<IDomain> => {
  const d = new DomainModel(url);
  return d.save();
};

export const update = async (url: string, updates: Partial<IDomain>): Promise<IDomain | null> => {
  return DomainModel.findOneAndUpdate({ url }, updates, { new: true }).exec();
};

export const findDomainsOlderThan = async (date: Date): Promise<IDomain[]> => {
  return DomainModel.find({
    $or: [
      { lastScannedAt: { $lt: date } },
      { lastScannedAt: { $exists: false } }
    ]
  }).exec();
};
