import { TeamMember } from 'generated/prisma';

export abstract class TeamMembersRepository {
  abstract create(data: {
    name: string;
    memberFunction: string;
  }): Promise<void>;

  abstract get(): Promise<TeamMember[]>;
}
