import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { ISkillDetailPanelData, SkillDetailPanel } from "../../heroSkill/SkillDetailPanel";
import { IListItem } from "../../../component/ui/list/ListView";
import { ESkillActionType_Battle_Enum } from "../../../proxy/proto/BattleProto";
const { ccclass, property } = cc._decorator;

export interface ISkillItemData {
	/**技能code */
	code: number;
	/**是否解锁，默认已解锁 */
	unlock?: boolean;
	/**未解锁时的提示文本 */
	unlockTips?: string;
	/**是否展示被动、主动技能标签，默认展示 */
	showSkillType?: boolean;
	/**技能描述替换函数 */
	decorateDescFunc?: (desc: string) => string;
}

@ccclass
export class SkillItemComponent extends BaseComponent implements IListItem {
	@property(GameSprite)
	background: GameSprite = undefined;
	@property(cc.Label)
	skillName: cc.Label = undefined;
	@property(GameSprite)
    skillIcon: GameSprite = undefined;
	@property(GameSprite)
	activeSkill: GameSprite = undefined;
	// @property(cc.Node)
	// activeSkillLb: cc.Node = undefined;
	@property(GameSprite)
	passiveSkill: GameSprite = undefined;
	// @property(cc.Node)
	// passiveSkillLb: cc.Node = undefined;

	public index: number;
	private _data: ISkillItemData;

	public blockTouch = false;

	setData(data: ISkillItemData) {
		this._data = data;
		
		if (data.code) {
			let config = SkillBaseLO.get(data.code);
			if (config) {
				let lock = !(this._data.unlock ?? true);
				let isActiveSkill = config.action == ESkillActionType_Battle_Enum.Action;
				let bgPath = lock ? "jspy_img_jinengkhui" : isActiveSkill ? "jspy_img_jinengk1" : "jspy_img_jinengk2";
				this.background.source = ResPathUtils.getTexturePath(`skill/${bgPath}`);
				if (this.skillName) {
					this.skillName.string = config.name;
					this.skillName.node.color = cc.color().fromHEX("#F1F1F1");
				}

                // 设置技能图标
				if(this.skillIcon){
					this.skillIcon.source = ResPathUtils.getShuzhiPath(config.icon);
				}
				
				let showType = data.showSkillType ?? true;
				if (showType) {
					if (this.activeSkill) {
						if (isActiveSkill) {
							this.activeSkill.node.active = true;
							//this.activeSkillLb.active = true;
							this.activeSkill.source = ResPathUtils.getTexturePath(`skill/${lock ? "jspy_img_zbdkhui" : "jspy_img_zbdkhong"}`);
						} else {
							this.activeSkill && (this.activeSkill.node.active = false);
							//this.activeSkillLb && (this.activeSkillLb.active = false);
						}
					}

					if (this.passiveSkill) {
						if (!isActiveSkill) {
							this.passiveSkill.node.active = true;
							//this.passiveSkillLb.active = true;
							this.passiveSkill.source = ResPathUtils.getTexturePath(`skill/${lock ? "jspy_img_zbdkhui" : "jspy_img_zbdkh"}`);
						} else {
							this.passiveSkill.node.active = false;
							//this.passiveSkillLb.active = false;
						}
					}
				} else {
					if (this.activeSkill) this.activeSkill.node.active = false;
					//if (this.activeSkillLb) this.activeSkillLb.active = false;
					if (this.passiveSkill) this.passiveSkill.node.active = false;
					//if (this.passiveSkillLb) this.passiveSkillLb.active = false;
				}
			} else {
				this.logError(`code=${data.code}技能在配置中不存在，策划自行检查`);
				this.reset();
			}
		} else {
			this.reset();
		}
	}

	set data(data: ISkillItemData) {
		this.setData(data);
	}

	get data() {
		return this._data;
	}

	public reset(): void {
		if (this.skillName) {
			this.skillName.string = "";
		}
		this._data = undefined;
	}

	private _onTouch(): void {
		if (!this.blockTouch && this._data?.code) {
			let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
			if (SkillBaseLO.get(this._data.code)) {
				let param: ISkillDetailPanelData = {
					code: this._data.code,
					unlock: this._data.unlock,
					unlockTips: this._data.unlockTips,
					decorateDescFunc: this._data.decorateDescFunc,
					posInfo: new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height),
				};
				UIMgr.Ins.open(SkillDetailPanel, UILayerType.Tooltip, param);
			}
		}
	}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this._onTouch, this);
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this._onTouch, this);
	}
}
