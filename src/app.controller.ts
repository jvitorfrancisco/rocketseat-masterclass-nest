import { Body, Controller, Get, Post } from '@nestjs/common';
import { TeamMember } from 'generated/prisma';
import { CreateTeamMemberBody } from './dtos/create-team-member-body';
import { TeamMembersRepository } from './repositories/team-members-repository';

@Controller()
export class AppController {
  constructor(private teamMembersRepository: TeamMembersRepository) {}

  @Post()
  async create(@Body() body: CreateTeamMemberBody): Promise<void> {
    const { name, function: memberFunction } = body;

    await this.teamMembersRepository.create({
      name,
      memberFunction,
    });
  }

  @Get()
  async get(): Promise<TeamMember[]> {
    const members = await this.teamMembersRepository.get();

    return members;
  }
}
