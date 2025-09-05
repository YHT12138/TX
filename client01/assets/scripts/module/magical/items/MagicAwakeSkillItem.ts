import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { ISkillDetailPanelData, SkillDetailPanel } from "../../heroSkill/SkillDetailPanel";


const { ccclass, property } = cc._decorator;

export interface MagicAwakeSkillItemData {
    skillCode: number

    /**是否能点击 */
    needClick?: boolean
}

@ccclass
export class MagicAwakeSkillItem extends cc.Component implements IListItem {

    index: number;

    @property(GameSprite)
    icon: GameSprite = null;

    private _data: MagicAwakeSkillItemData = undefined;
    get data() {
        return this._data
    }

    set data(value: MagicAwakeSkillItemData) {
        this._data = value;
        let skillC = SkillBaseLO.get(this._data.skillCode);
        this.icon.source = `ext-res/shuzhi/skill/${skillC.iconName}`;
    }

    protected onEnable(): void {

        this.node.on(cc.Node.EventType.TOUCH_END, this._click, this);
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._click, this);

    }

    private _click() {
        if (this._data.needClick) {
            let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
            if (SkillBaseLO.get(this._data.skillCode)) {
                let param: ISkillDetailPanelData = {
                    code: this._data.skillCode,
                    posInfo: new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height),
                };
                UIMgr.Ins.open(SkillDetailPanel, UILayerType.Tooltip, param);
            }

        }
    }

}
