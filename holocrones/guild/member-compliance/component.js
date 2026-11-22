import { HolocronBase } from "../../../services/holocron.service.js";
import { GuildMembersService } from "../../../services/guild-members.service.js";
await import("../../../js/components/data-table.js");

class GuildGoalsIndividualComplianceHolocron extends HolocronBase {

  constructor() {
    super();
    this.guildMembersService = new GuildMembersService();
  }

  getHolocronCategory() {
    return "guild";
  }
  getHolocronId() {
    return "member-compliance";
  }
  async loadData() {
    await Promise.all([
      this.loadMemberComplianceData()
    ]);
  }

  afterRender() {
    this.decorateMembersComplianceTable();
  }

  async loadMemberComplianceData() {
    const memberComplianceTable = document.querySelector("#guild-goals-individual-compliance-table");
    if (!memberComplianceTable) return;

    const membersComplianceData = await this.guildMembersService.getMembersComplianceData();

    memberComplianceTable.initialize({
      rows: membersComplianceData.map(data => ({
        member: data.member.name,
        isCompliant: data.isCompliant,
        canDoBracca: data.canDoBracca,
        hasSuccededBracca: data.successOnBracca,
        canDoMandalor: data.canDoTatooine,
        raidRank: data.raidMaxScore
      })),
      columns: [
        { field: "member", label: "Jugador" },
        { field: "isCompliant", label: "Cumplimiento" },
        { field: "canDoBracca", label: "Puede Hacer SM Bracca" },
        { field: "hasSuccededBracca", label: "Ha Completado SM Bracca" },
        { field: "canDoMandalor", label: "Puede Hacer Mandalor" },
        { field: "raidRank", label: "Rango Raid" }
      ],
      filters: [
        { field: "member", label: "Jugador" },
        { field: "isCompliant", label: "Cumplimiento" },
        { field: "canDoBracca", label: "Puede Hacer SM Bracca" },
        { field: "hasSuccededBracca", label: "Ha Completado SM Bracca" }
      ],
      onRenderComplete: () => {
        this.afterRender();
      }
    });
  }

  decorateMembersComplianceTable() {
    const memberComplianceTable = document.querySelector("#guild-goals-individual-compliance-table");
    if (!memberComplianceTable) return;

    memberComplianceTable.querySelectorAll(".data-table-body tr").forEach(row => {
      const cells = row.querySelectorAll("td");
      if (!cells.length) return;
      // Identificar columnas por su posición
      const isCompliantCell = cells[1];
      if (!isCompliantCell) return;

      const isCompliant = isCompliantCell.textContent.trim() === "true";

      // Decoración de fila
      row.classList.add( isCompliant ? "compliant-row" : "non-compliant-row" );

      // Decoración de los booleanos restantes
      [1, 2, 3, 4].forEach(index => {
        const cell = cells[index];
        if (!cell) return;
        const value = cell.textContent.trim() === "true";

        cell.classList.add( value ? "status-true" : "status-false" );
      });

      // Decoración del rango de raid
      const raidCell = cells[5];
      if (raidCell) {
        raidCell.classList.add("raid-rank-cell");
      }
    });
  }

}

customElements.define("holocron-guild-member-compliance", GuildGoalsIndividualComplianceHolocron);