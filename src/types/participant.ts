import { Project } from "./project";

export type Participant = {
  id: number;
  name: string;
  address: string;
  luckyNum: number;
  projectId: number;
  projectOnchainId: number;
  win: boolean;
  merkleProof: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type ParticipantWithProject = {
  project: Project;
  participant: Participant;
};
