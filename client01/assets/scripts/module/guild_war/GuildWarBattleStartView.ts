import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSpine } from "../../extension/game/GameSpine";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { GuildBaseView } from "../guild/GuildBaseView";
import { GuildWarModule } from "./GuildWarModule";
import { GuildWarStartViewShowTime } from "./types/GuildWarType";

@RefClass
export class GuildWarBattleStartView extends GuildBaseView {
	private round_lb: cc.Label;
	private root_node: cc.Node;
	private eff_node_01: GameSpine;
	private eff_node_02: GameSpine;

	private _countdown_timer: number;

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_battle_start_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.round_lb = this.ResBase.getComponent("round_lb", cc.Label);
		this.root_node = this.ResBase.getNode("root_node");
		this.eff_node_01 = this.ResBase.getComponent("eff_node_01", GameSpine);
		this.eff_node_02 = this.ResBase.getComponent("eff_node_02", GameSpine);
	}

	public initRunData() {
		super.initRunData();
		this.round_lb.string = i18n`第${GuildWarModule.Ins.curRoundPhaseTiemInfo.roundNum}轮`;

		cc.tween(this.root_node).set({ scale: 0.2 }).to(0.5, { scale: 1 }, { easing: cc.easing.backInOut }).start();
		this.eff_node_01.play("ui_bisaikaishi_01", false, true);
		this.eff_node_02.play("ui_bisaikaishi_02", true, true);

		this._clearTimer();
		this._countdown_timer = TimeMgr.Ins.callLater(GuildWarStartViewShowTime, () => {
			this.close(true);
		});
	}

	protected addEvents() {
		super.addEvents();
	}

	protected removeEvents() {
		super.removeEvents();
	}

	private _clearTimer() {
		if (this._countdown_timer) {
			TimeMgr.Ins.remove(this._countdown_timer);
			this._countdown_timer = 0;
		}
	}

	protected onClose() {
		this._clearTimer();
		this.root_node.stopAllActions();
		super.onClose();
	}
}
