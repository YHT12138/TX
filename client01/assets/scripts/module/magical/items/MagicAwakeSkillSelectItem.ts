import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { SkillItemComponent } from "../../common/component/SkillItemComponent";
import { MagicAwakeSkillItem } from "./MagicAwakeSkillItem";


const { ccclass, property } = cc._decorator;

export interface MagicAwakeSkillSelectItemData {
    code: number
    click(code: number): void
    needHide: boolean
    isChoose: boolean
}

@ccclass
export class MagicAwakeSkillSelectItem extends cc.Component implements IListItem {

    index: number;

    @property(cc.Node)
    skiilNode: cc.Node = null;

    @property(GameLabel)
    skillName: GameLabel = null;

    @property(GameLabel)
    skillDesc: GameLabel = null;

    @property(CommonButtonComponent)
    btnUse: CommonButtonComponent = null;


    private _data: MagicAwakeSkillSelectItemData = undefined
    set data(value: MagicAwakeSkillSelectItemData) {
        this._data = value;
        let skillComp = this.skiilNode.getComponent(MagicAwakeSkillItem);
        skillComp.data = { skillCode: this._data.code };


        let skillInfo = SkillBaseLO.get(this._data.code);
        this.skillDesc.string = skillInfo.desc;
        this.skillName.string = skillInfo.name;

        this.btnUse.node.active = !this._data.needHide;
        if (this._data.isChoose) {
            this.btnUse.string = '已选择'
            this.btnUse.color = BTN_COLOR.GRAY;
        }
        else {
            this.btnUse.string = '切 换';
            this.btnUse.color = BTN_COLOR.YELLOW;
        }

    }
    get data() {
        return this._data;
    }

    private _click() {
        if (this._data.click) {
            if (this._data.isChoose) {
                PopMgr.Ins.show('已选择')
                return;
            }
            this._data.click(this._data.code);
        }
    }

    protected onEnable(): void {
        this.btnUse.addListener(BtnEventType.OnTouchEnd, this._click, this);
    }

    protected onDisable(): void {
        this.btnUse.removeListener(BtnEventType.OnTouchEnd, this._click, this);

    }


}
