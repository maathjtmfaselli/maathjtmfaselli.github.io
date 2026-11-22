import { GuildMembersService } from "./guild-members.service.js";

export class GuildWarningsService {

  constructor() {
    this.guildMembersService = new GuildMembersService();
  }

  async getWarnings() {
    const guildMembersComplianceData = await this.guildMembersService.getMembersComplianceData();

    return guildMembersComplianceData
      .filter(memberEvaluationResult => this.hasWarning(memberEvaluationResult))
      .sort((a, b) => this.compareExpulsionPriority(a, b));
  }

  hasWarning({ canDoBracca, canDoTatooine, successOnBracca, raidCompliant }) {
        return !canDoBracca
          || !successOnBracca;
//          || !canDoTatooine
//          || !raidCompliant;
  }

  compareExpulsionPriority(a, b) {
    if (a.canDoBracca !== b.canDoBracca) return a.canDoBracca ? 1 : -1;
    if (a.successOnBracca !== b.successOnBracca) return a.successOnBracca ? 1 : -1;
    return a.raidMaxScore - b.raidMaxScore;
  }

}