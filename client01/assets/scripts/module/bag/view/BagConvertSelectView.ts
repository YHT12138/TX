import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagConverSelectItemCompData, BagConverSelectItemComp } from "./BagConvertSelectItemComp";


export interface BagConverSelectViewData {

    list: BagConverSelectItemCompData[],
    type: EEntityType_Common_Enum

}

@RefClass
export class BagConverSelectView extends BasePanel {
    private _ScrollView: ScrollerListComponent<BagConverSelectItemCompData>;
    private _tips: GameLabel;
    private _fightName: GameLabel;
    public constructor() {
        super();
        this.skinName = 'bag/prefabs/view/bagConvertSelectView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._ScrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._ScrollView.setItemComponent(BagConverSelectItemComp)
        this._tips = this.ResBase.getComponent("tips", GameLabel);
        this._fightName = this.ResBase.getComponent("fightName", GameLabel);

    }


    public updateView(args: BagConverSelectViewData): void {

        this._ScrollView.dataProvider = args.list
        if (args.type == EEntityType_Common_Enum.EEntityTypeMagical) {
            this._tips.string = i18n('暂无武器')
            this._fightName.string = i18n('选择武器')

        }
        else if (args.type == EEntityType_Common_Enum.EEntityTypeRune) {

            this._tips.string = i18n('暂无护身符')
            this._fightName.string = i18n('选择护身符')

        }

    }
}