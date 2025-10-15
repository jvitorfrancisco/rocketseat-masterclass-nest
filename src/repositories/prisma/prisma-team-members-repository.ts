import { randomUUID } from 'node:crypto';
import { TeamMember } from 'generated/prisma';
import { TeamMembersRepository } from '../team-members-repository';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class PrismaTeamMembersRepository implements TeamMembersRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: { name: string; memberFunction: string }): Promise<void> {
    const { name, memberFunction } = data;

    await this.prisma.teamMember.create({
      data: {
        id: randomUUID(),
        name,
        function: memberFunction,
      },
    });
  }

  async get(): Promise<TeamMember[]> {
    const members = await this.prisma.teamMember.findMany();

    return members;
  }
}
