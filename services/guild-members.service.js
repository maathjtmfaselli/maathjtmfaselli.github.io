import { DroidDestructionService } from "./droidDestruction.service.js";

import { RegistryDao } from "./dao/registry.dao.js";

const MEMBERS_NEVER_SUCCEEDED_ON_BRACCA = new Set([
     'Was',
     'VIRUS',
     'Dark Iskender',
     'Kaneris',
     'technochurchill',
     'Chinadapowers',
     'Mariskal101DA',
     'Nakillo',
     'Kairas',
     'Dende',
     'Sirkix',
     'Rigel Cygnus',
     'PAA1005'
   ]);

export class GuildMembersService {
  constructor() {
    this.droidDestructionService = new DroidDestructionService();

    this.guildMembersDao = RegistryDao.getMembers();
    this.getMembersRawDataDao = RegistryDao.getMembersRaw();
    this.guildMembersProcessedDataDao = RegistryDao.getMembersProcessed();
  }

  async loadMembers() {
    return this.guildMembersDao.loadMembers();
  }
  async loadMembersRoster() {
    return this.getMembersRawDataDao.loadGuildMembersRawData();
  }

  async getMembersComplianceData() {
    const [raidHistoricalData, processedGuildData] = await Promise.all([
      this.droidDestructionService.loadHistoricalData(),
      this.guildMembersProcessedDataDao.loadGuildMembersProcessedData()
    ]);

    return processedGuildData.members
      .map(member => this.evaluateMemberCompliance(member, raidHistoricalData))
      .sort((a, b) => a.member.name.localeCompare(b.member.name));
  }

  evaluateMemberCompliance(member, raidHistoricalData) {
    const raidMaxScore = this.getRaidMaxScore(member, raidHistoricalData);
    const knightThreshold = this.droidDestructionService.getRankThresholds().knight;

    const canDoBracca = member.canDoBracca;
    const successOnBracca = !MEMBERS_NEVER_SUCCEEDED_ON_BRACCA.has(member.name);
    const canDoTatooine = member.canDoTatooine;
    const raidCompliant = (raidMaxScore != null && raidMaxScore >= knightThreshold);

    const isCompliant = canDoBracca && successOnBracca;

    return {
      member,
      isCompliant,
      canDoBracca,
      successOnBracca,
      canDoTatooine,
      raidCompliant,
      raidMaxScore
    };
  }

  getRaidMaxScore(member, historicalData) {
    const historicalMember = historicalData.find(row => row.Jugador === member.name);

    return this.droidDestructionService.getMaxScoreByMemberName(historicalMember);
  }
}
