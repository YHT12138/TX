import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalModule } from "../MagicalModule";
import { MagicAwakeSkillSelectItem, MagicAwakeSkillSelectItemData } from "../items/MagicAwakeSkillSelectItem";


export interface MagicAwakeSkillSelectViewData {
    magicInfo: Magical_GameDef_S2C
    click(code: number): void
    level: number
    chooseSkill?: number
    needHide?: boolean
}

@RefClass
export class MagicAwakeSkillSelectView extends BasePanel {

    public constructor() {
        super();
        this.skinName = "magical/prefabs/magicAwakeSkillSelectView";
    }
    private _runeScrollView: ScrollerListComponent<MagicAwakeSkillSelectItemData>;
    private _img_back: GameButton;


    private _viewData: MagicAwakeSkillSelectViewData = undefined;

    protected init(root: cc.Node): void {
        super.init(root);
        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.setItemComponent(MagicAwakeSkillSelectItem);
        this._img_back = this.ResBase.getComponent("img_back", GameButton);

    }

    protected addEvents(): void {
        this._img_back.addListener(BtnEventType.OnTouchEnd, this.close, this);

    }

    protected removeEvents(): void {
        this._img_back.removeListener(BtnEventType.OnTouchEnd, this.close, this);
    }

    public updateView(args: MagicAwakeSkillSelectViewData): void {
        this._viewData = args;
        this._updateList()
    }

    private _updateList() {
        let info = MagicalModule.Ins.getMagicAwakeInfo(this._viewData.magicInfo.code, this._viewData.level);
        let skill: number[] = JSON.parse(info.exSkill);
        let list: MagicAwakeSkillSelectItemData[] = [];
        let chooseSkillCode = this._viewData?.chooseSkill ?? 0;
        skill.forEach((value) => {
            let data: MagicAwakeSkillSelectItemData = {
                code: value,
                click: this._click.bind(this),
                needHide: this._viewData?.needHide,
                isChoose: chooseSkillCode == value
            }
            list.push(data);
        })
        this._runeScrollView.dataProvider = list;
    }

    private _click(code: number) {
        this.close();
        if (this._viewData.click) {
            this._viewData.click(code);
        }
    }

}