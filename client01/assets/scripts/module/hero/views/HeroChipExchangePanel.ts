import { BaseItem } from "../../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../../component/ui/item/MultOptGroup";
import { MultOptGroupTypes } from "../../../component/ui/item/MultOptGroupTypes";
import { ConstLO } from "../../../config/ConstLO";
import { HeroLO } from "../../../config/HeroLO";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameRichText } from "../../../extension/game/GameRichText";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { ReplacementProxy } from "../../../proxy/proxy/ReplacementProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";


export interface IHeroChipExchangePanelData {
	heroCode: number
}

@RefClass
export class HeroChipExchangePanel extends BasePanel {

	private _tipsLb: GameRichText;
    private _costItem: BaseItem;
	private _targetItem: BaseItem;
	private _optGroup: MultOptGroup;
    private _btnEx: ColorCostBtnComponent;
    private _resourseBar: ResourceBarComponent;

    private _rewardItemCode: number = 30801050;
    private _cost: number[] = [];
    private _chipType: number;
    private _chipCode: number;

    private _data: IHeroChipExchangePanelData;
    public set data(data: IHeroChipExchangePanelData) { this._data = data; }
    public get data(): IHeroChipExchangePanelData { return this._data; }

    public constructor() {
        super();
		this.skinName = "hero/prefabs/heroChipExchangePanel";
    }
    public init(root: cc.Node): void {
        super.init(root);
		this._tipsLb = this.ResBase.getComponent("tipsLb", GameRichText);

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
        this._btnEx = this.ResBase.getComponent("exchangeBtn", ColorCostBtnComponent);
        this._resourseBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
    }
    public initRunData(): void {
        super.initRunData();

        let config = ConstLO.get("Replacement").constValue;
        let costs = JSON.parse(config);
        this._cost = costs[0];

        if (costs) {
            let costDatas = [];
            for (let i = 0; i < costs.length; i++) {
                costDatas.push([costs[i][0], costs[i][1], false]);
            }
            this._resourseBar.setData({data: costDatas});
        }
        else this._resourseBar.setData(undefined);
    }
    protected addEvents(): void {
        super.addEvents();
        this._btnEx.addListener(BtnEventType.OnTouchTap, this._onClickEx, this);
        this._optGroup.addListener(MultOptGroupTypes.NumberChanged, this._updateView, this);
    }
    protected removeEvents(): void {
        super.removeEvents();
        this._btnEx.removeListener(BtnEventType.OnTouchTap, this._onClickEx, this);
        this._optGroup.removeListener(MultOptGroupTypes.NumberChanged, this._updateView, this);
    }
    public updateView(arg?: IHeroChipExchangePanelData): void {
        super.updateView(arg);
        if (arg) this.data = arg;

        let heroCfg = HeroLO.get(this.data.heroCode);
        let chipCfgs = JSON.parse(heroCfg.chipRewards);
        if (chipCfgs.length <= 0) return;
        this._chipType = chipCfgs[0][0];
        this._chipCode = chipCfgs[0][1];

        let chipLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this._chipType, this._chipCode);
        let chipNum = chipLoader.hasNum;

        this._optGroup.min = 1;
        this._optGroup.max = chipNum;
        this._optGroup.num = chipNum;

		this._tipsLb.string = i18n`拥有${chipLoader.name}<color=#ee473d>${chipNum}</color>个，可兑换红色碎片<color=#ee473d>${chipNum}</color>个`;

        this._updateView();
    }

    private _updateView() {
        let num = this._optGroup.num;
        
        let chipLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this._chipType, this._chipCode);
        let rewardLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, this._rewardItemCode);

        this._costItem.data = { type: chipLoader.type, code: chipLoader.code, num: num};
        this._targetItem.data = { type: rewardLoader.type, code: rewardLoader.code, num: num };
        TimeMgr.Ins.callFew(() => {
            this._targetItem.icon.source = `friend/ui/common_img_wenhao`;
        });


        let cost = [this._cost[0], this._cost[1], this._cost[2] * num];
        this._btnEx.cost = { type: cost[0], code: cost[1], num: cost[2] };
        let enough = EntityDataLoader.Ins.checkEnough([cost]);
        this._btnEx.color = enough ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;
    }
    private _onClickEx() {
        if (this._btnEx.color == BTN_COLOR.GRAY) return PopMgr.Ins.show(i18n`道具不足`);

        let heroCfg = HeroLO.get(this.data.heroCode);
        let chipCfgs = JSON.parse(heroCfg.chipRewards);
        let chipCode = chipCfgs[0][1];

        let data: ICommonTipsDialogData = {
            commonTips: i18n('该碎片可能会用于后续的队员特训，请确认是否继续？'),
            clickCB: (ret: { type: number }) => {
                if (ret.type == 1) {
                    ReplacementProxy.Ins.HeroRecycleRequest({
                        code: chipCode,
                        num: this._optGroup.num
                    })
                    this.close();
                }
            }
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, data);
    }
}