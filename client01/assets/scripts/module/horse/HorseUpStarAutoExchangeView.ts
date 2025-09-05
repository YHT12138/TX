import { BaseItem } from "../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../component/ui/item/MultOptGroup";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { BagProxy } from "../../proxy/proxy/BagProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
;


export interface HorseUpStarAutoExchangeViewData {
    boxCode: number,
    horseChipCode: number
    needChipNum: number
}

@RefClass
export class HorseUpStarAutoExchangeView extends BasePanel {
    private _tipsLb: cc.RichText;
    private _costItem: BaseItem;
    private _targetItem: BaseItem;
    private _optGroup: MultOptGroup;
    private _useBtn: CommonButtonComponent;

    private _viewData: HorseUpStarAutoExchangeViewData = undefined;

    public constructor() {
        super();
        this.skinName = 'horse/prefabs/horseUpStarAutoExchangeView';
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tipsLb = this.ResBase.getComponent("tipsLb", cc.RichText);

        this._costItem = this.ResBase.getComponent("costItem", BaseItem);
        this._costItem.isShowNameLabel = true;
        let costItemNameBg = this._costItem.itemName.node.parent.getComponent(GameSprite);
        if (costItemNameBg) {
            costItemNameBg.source = ResPathUtils.getCommonTexturePath("common/common_img_heisedik");
        }

        this._targetItem = this.ResBase.getComponent("targetItem", BaseItem);
        this._targetItem.isShowNameLabel = true;
        let targetItemBg = this._targetItem.itemName.node.parent.getComponent(GameSprite);
        if (targetItemBg) {
            targetItemBg.source = ResPathUtils.getCommonTexturePath("common/common_img_heisedik");
        }
        this._optGroup = this.ResBase.getComponent("optGroup", MultOptGroup);
        this._useBtn = this.ResBase.getComponent("useBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._useBtn.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);

    }

    protected removeEvents(): void {
        super.removeEvents();
        this._useBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);

        this._viewData = undefined;
    }

    public updateView(arg?: HorseUpStarAutoExchangeViewData): void {
        if (!arg) return;
        this._viewData = arg;
        let leftLoader = EntityDataLoader.Ins.getDataLoader({ type: 3, code: arg.boxCode });
        this._costItem.data = { type: 3, code: leftLoader.code, num: leftLoader.hasNum };

        let rightLoader = EntityDataLoader.Ins.getDataLoader({ type: 3, code: arg.horseChipCode, num: arg.needChipNum });
        this._targetItem.loader = rightLoader;
        this._tipsLb.string = i18n`拥有${leftLoader.name}<color=#ee473d>${leftLoader.hasNum}个，</color>\n升星还需要${arg.needChipNum}个${rightLoader.name}`;

        this._optGroup.min = 1;
        this._optGroup.max = leftLoader.hasNum;
        this._optGroup.num = arg.needChipNum;
    }

    private _onClickUseBtn(): void {
        if (this._viewData) {
            let exchangeNum = this._optGroup.num;
            if (exchangeNum > 0) {
                BagProxy.Ins.UsePropRequest({ code: this._viewData.boxCode, num: exchangeNum, id: this._viewData.horseChipCode }, []);
                this.close();
            } else {
                this.close();
            }
        }

    }


}
