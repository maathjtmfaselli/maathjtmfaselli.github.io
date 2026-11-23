import { HolocronBase } from "../../../services/holocron.service.js";

class DroidDestruction300kHolocron extends HolocronBase {

  getHolocronCategory() {
    return "raid-padawan";
  }
  getHolocronId() {
    return "droiddestruction-300k";
  }

  async loadData() {
  }

  afterRender() {
  }
}

customElements.define("holocron-raid-padawan-droiddestruction-300k", DroidDestruction300kHolocron);
