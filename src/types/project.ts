export interface Project {
  id: number;
  onchainId: number;
  fingerprint: string;
  name: string;
  description: string;
  imageUrl: string;
  totalSupply: number;
  lotteryNum: number;
  merkleRoot: string;
  status: ProjectStatus;
  owner: string;
  createdAt: string;
  updatedAt: string;
}

export enum ProjectStatus {
  NotStarted = 0,
  InProgress = 1,
  Finished = 2,
}
