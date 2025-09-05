import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GuildSkillLO } from "../../../config/GuildSkillLO";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { LearnGuildSkill_GuildSkill_C2S } from "../../../proxy/proto/GuildSkillProto";
import { GuildModule } from "../GuildModule";
import { GuildModuleEventType } from "../types/GuildModuleEventType";

export interface SkillItemForXLZXCompData {
	iconPath: string;
	maxLevel: number;
	curLevel: number;
	canActive: boolean;
	skillCfg: GuildSkillLO;
	nextSkillCfg: GuildSkillLO;
}

const { ccclass, property } = cc._decorator;
@ccclass
export class SkillItemForXLZXComp extends BaseComponent {
	@property(GameSprite)
	iconImg: GameSprite = undefined;

	@property(cc.Node)
	selectImg: cc.Node = undefined;

	@property(cc.Node)
	num_gp: cc.Node = undefined;

	@property(cc.Label)
	numLb_l: cc.Label = undefined;

	@property(cc.Label)
	numLb_r: cc.Label = undefined;

	@property(cc.Node)
	activeLb: cc.Node = undefined;

	@property(cc.Node)
	upgrade_tip_img: cc.Node = undefined;

	@property(GameSpine)
	succ_eff: GameSpine = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: SkillItemForXLZXCompData;
	public get data(): SkillItemForXLZXCompData {
		return this._data;
	}
	public set data(data: SkillItemForXLZXCompData) {
		this._data = data;
		this._dirty = true;
	}

	private _selectDirty: boolean;
	private _isSelect: boolean;
	public set select(select: boolean) {
		this._isSelect = select;
		this._selectDirty = true;
	}
	public get select() {
		return this._isSelect;
	}

	private _tipTw: cc.Tween = null;

	onLoad() {
		let originY = this.upgrade_tip_img.y;
		this._tipTw = cc.tween(this.upgrade_tip_img).repeatForever(
			cc
				.tween(this.upgrade_tip_img)
				.to(1, { y: originY - 15 })
				.to(1, { y: originY })
		);
	}

	onEnable() {
		this.succ_eff.node.active = false;
		this.node.on(cc.Node.EventType.TOUCH_END, this._onTouchEndHandle, this);
		GuildModule.Ins.addListener(GuildModuleEventType.LearnGuildSkillRResponse, this._onLearnGuildSkillRResponseHandle, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this._dataChange();
		}
		if (this._selectDirty) {
			this._selectDirty = false;
			if (this._isSelect) {
				this.selectImg.active = true;
			} else {
				this.selectImg.active = false;
			}
		}
	}

	private _dataChange() {
		this.iconImg.source = this._data.iconPath;

		this.activeLb.active = false;
		this.num_gp.active = false;
		this.iconImg.node.color = ColorUtils.hexToCCColor(0xffffff);
		UIUtils.setGrey(this.iconImg.node, false);
		if (this._data.curLevel === 0) {
			if (this._data.canActive) {
				this.activeLb.active = true;
				this.iconImg.node.color = ColorUtils.hexToCCColor(0xa1a1a1);
			} else {
				UIUtils.setGrey(this.iconImg.node, true);
			}
		} else {
			this.num_gp.active = true;
			this.numLb_l.string = this._data.curLevel + "";
			this.numLb_r.string = this._data.maxLevel + "";
		}

		this.upgrade_tip_img.active = false;
		this._tipTw.stop();
		if (GuildModule.Ins.checkEnough(this._data.nextSkillCfg) && !this._data.canActive && this._data.curLevel > 0 && this._data.curLevel != this._data.maxLevel) {
			this.upgrade_tip_img.active = true;
			this._tipTw.start();
		}
	}

	private _onTouchEndHandle() {
		GuildModule.Ins.dispatchEvent(GuildModuleEventType.SelectSkillItemForXLZX, this);
	}

	private _onLearnGuildSkillRResponseHandle(target: GuildModule, args: [LearnGuildSkill_GuildSkill_C2S]) {
		let c2s: LearnGuildSkill_GuildSkill_C2S = args[0];
		if (!c2s || c2s.professionType != this.data.skillCfg.professionType || c2s.type != this.data.skillCfg.type) {
			return;
		}

		this.succ_eff.node.active = true;
		if (this.succ_eff.isLoaded) {
			this.succ_eff.play(this.succ_eff.animation, false, true);
		} else {
			this.succ_eff.setLoadCompletedHandle(() => {
				this.succ_eff.setLoadCompletedHandle(null);
				this.succ_eff.play(this.succ_eff.animation, false, true);
			});
		}
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this._onTouchEndHandle, this);
		GuildModule.Ins.removeListener(GuildModuleEventType.LearnGuildSkillRResponse, this._onLearnGuildSkillRResponseHandle, this);
	}

	onDestroy() {
		if (this._tipTw) {
			this._tipTw.stop();
			this._tipTw = null;
		}
	}
}
