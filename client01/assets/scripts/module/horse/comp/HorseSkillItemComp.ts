import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { ISkillDetailPanelData, SkillDetailPanel } from "../../heroSkill/SkillDetailPanel";


const { ccclass, property } = cc._decorator;

export interface HorseSkillItemCompData {
  

    skillCode: number;

    /**是否解锁，是的话代表已经解锁了 */
    isUnLock: boolean
    /**未解锁提示 */
    lockTips?: string
    /**强制不能点击 */
    prohibitClick?: boolean
}

@ccclass
export class HorseSkillItemComp extends cc.Component implements IListItem {

    @property(GameSprite)
    itemIcon: GameSprite = null;


    // @property(cc.Node)
    // bgUse: cc.Node = null;

    @property(GameLabel)
    posLb: GameLabel = null;

    index: number;

    private _data: HorseSkillItemCompData = undefined;
    get data() {
        return this._data;
    }
    set data(value: HorseSkillItemCompData) {
        this._data = value;
        if (this._data.skillCode) {
            let skillCfg = SkillBaseLO.get(this._data.skillCode);
            this.itemIcon.source = `ext-res/shuzhi/skill/${skillCfg.iconName}`;
            this.posLb.node.parent.active = true;
            this.posLb.string = skillCfg.level.toString();
        }
        else {
            this.posLb.node.parent.active = false;

        }

        UIUtils.setGrey(this.node, !this._data.isUnLock)
    }

    private _click() {
        if (this._data?.prohibitClick) {
            return
        }
        let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
        if (SkillBaseLO.get(this._data.skillCode)) {
            let param: ISkillDetailPanelData = {
                code: this._data.skillCode,
                unlock: this._data.isUnLock,
                unlockTips: this._data.lockTips,
                posInfo: new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height),
            };
            UIMgr.Ins.open(SkillDetailPanel, UILayerType.Tooltip, param);
        }

    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._click, this);
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._click, this);
    }

}
