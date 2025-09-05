/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-08 22:21:01 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-21 18:18:43
 */


import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { FishLO } from "../../../config/FishLO";
import { FishTypeLO } from "../../../config/FishTypeLO";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EFishType_Fishing_Enum, FishingDailyTaskCommit_Fishing_C2S, SellFish_Fishing_C2S } from "../../../proxy/proto/FishingProto";
import { FishTankClientInfo_FishTank_S2C, TakeOutFishTank_FishTank_C2S } from "../../../proxy/proto/FishTankProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { FishTankProxy } from "../../../proxy/proxy/FishTankProxy";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonSellRewardView, ICommonSellRewardViewData } from "../../common/view/CommonSellRewardView";
import { ICommonTipsDialogData, CommonTipsDialog } from "../../common/view/CommonTipsDialog";
import { FishTankModule } from "../../fish_tank/FishTankModule";
import { FishTankEventType } from "../../fish_tank/types/FishTankEventType";
import { TaskModule } from "../../task/TaskModule";
import { TaskModuleEventType } from "../../task/types/TaskModuleEventType";
import { FishIconItemComponent } from "../component/FishIconItemComponent";
import { FishingBoxListItemComponent, IFishingBoxListItemComponentData } from "../component/FishingBoxListItemComponent";
import { FishingHostListItem } from "../component/FishingHostListItem";
import { FishingEventType } from "../FishingEventType";
import { FishingModule } from "../FishingModule";
import { FishAllSellView } from "./FishAllSellView";

@RefClass
export class FishingBoxAttrView extends BasePanel {

    private _list_type: ScrollerListComponent<IFishingBoxListItemComponentData>;;

    private cur_fishIconItem: FishIconItemComponent;
    private btn_sell: CommonButtonComponent;
    private btn_close: GameButton;
    private btn_selll_all: GameButton;
    private capacity_lb: GameLabel;
    private lb_sell: GameLabel;
    private isSell: boolean = true;
    private _list_fish_type: ListView;
    private _btn_type: GameButton;
    private _btn_jiantou: GameSprite;
    private _typeFilterIndex: number = 0
    private _lb_btn_type: cc.Label;
    private _lb_fish_name: cc.Label;
    private lb_hero_name: GameLabel;

    private _curSelectIndex: number = -1;

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingBoxAttrView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._list_type = this.ResBase.getComponent("list_type", ScrollerListComponent);
        this.btn_sell = this.ResBase.getComponent("btn_sell", CommonButtonComponent);
        this.btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this.capacity_lb = this.ResBase.getComponent("capacity_lb", GameLabel);
        this.btn_selll_all = this.ResBase.getComponent("btn_selll_all", GameButton);
        this.cur_fishIconItem = this.ResBase.getComponent("cur_fishIconItem", FishIconItemComponent);
        this.lb_sell = this.ResBase.getComponent("lb_sell", GameLabel);
        this._lb_fish_name =  this.ResBase.getComponent("lb_fish_name", GameLabel);
        this._list_fish_type = this.ResBase.getComponent("list_fish_type", ListView);
        this._lb_btn_type = this.ResBase.getComponent("lb_btn_type", cc.Label);
        this._btn_type = this.ResBase.getComponent("btn_type", GameButton);
        this._btn_jiantou = this.ResBase.getComponent("lb_btn_jiantou", GameSprite);
        this.lb_hero_name = this.ResBase.getComponent("lb_hero_name", GameLabel);
        
        this._list_fish_type.setItemComponent(FishingHostListItem)
        this._list_type.setItemComponent(FishingBoxListItemComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        FishingModule.Ins.addListener(FishingEventType.FishingListUpdate, this._sellFishResult, this)
        this.btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
        this.btn_sell.addListener(BtnEventType.OnTouchTap, this._sellFish, this);
        this.btn_selll_all.addListener(BtnEventType.OnTouchTap, this.onSellAll, this);
        FishTankModule.Ins.addListener(FishTankEventType.FishTankClientInfoUpdate, this._onFishTankClientInfoUpdateHandler, this);
        TaskModule.Ins.addListener(TaskModuleEventType.FishingDailyTaskInfoUpdate, this.updateCurFish, this);
        this._list_fish_type.node.on(ListEvent.ListItemTouched, this._onListTypeTouched, this)
        this._btn_type.addListener(BtnEventType.OnTouchTap, this._onBtnTypeClick, this);
        this._list_type.addItemTouchEvent(this.onSelect, this)

    }

    protected removeEvents(): void {
        super.removeEvents();
        FishingModule.Ins.removeListener(FishingEventType.FishingListUpdate, this._sellFishResult, this)
        this.btn_selll_all.removeListener(BtnEventType.OnTouchTap, this.onSellAll, this);
        this.btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this.btn_sell.removeListener(BtnEventType.OnTouchTap, this._sellFish, this);
        
        this._list_type.removeItemTouchEvent(this.onSelect, this)

        TaskModule.Ins.removeListener(TaskModuleEventType.FishingDailyTaskInfoUpdate, this.updateCurFish, this);
        FishTankModule.Ins.removeListener(FishTankEventType.FishTankClientInfoUpdate, this._onFishTankClientInfoUpdateHandler, this);
        this._list_fish_type.node.off(ListEvent.ListItemTouched, this._onListTypeTouched, this)
        this._btn_type.removeListener(BtnEventType.OnTouchTap, this._onBtnTypeClick, this);

    }

    private _onBtnTypeClick() {
        this._list_fish_type.node.active = !this._list_fish_type.node.active
        this._btn_jiantou.source = !this._list_fish_type.node.active ? "fishing/ui/fuwen_btn_lvse1.png" : "fishing/ui/fuwen_btn_lvse2.png";
    }

    private _onListTypeTouched(index: number) {
        let data = this._list_fish_type.dataProvider[index]
        this._typeFilterIndex = index;
        this._lb_btn_type.string = data.labelString
        this._updateTypeFilterList()
        this._onBtnTypeClick()
        this.updateList()
        this._curSelectIndex = this._list_type.dataProvider.length > 0 ? 0 : - 1;
        if (this._curSelectIndex >= 0) {
            this.setSelect(this._curSelectIndex, true);
        }
        this.updateCurFish()
    }

    private _updateTypeFilterList() {
        let dataList = [{ 
            labelString: `全部`, 
            type: 0, 
            select: true,
        }];
        for (let i = 0; i < FishTypeLO.store.length; i++) {
            let typeInfo = FishTypeLO.store.getValueByIndex(i);
            if(typeInfo.type != EFishType_Fishing_Enum.Rubbish){
                let bool = this._lb_btn_type.string == typeInfo.name
                dataList.push({ 
                    labelString: `${typeInfo.name}`, 
                    type: typeInfo.type, 
                    select: bool
                })
                if (bool) {
                    dataList[0].select = false;
                }
            }
        }
        this._list_fish_type.dataProvider = dataList
    }

    private onSellAll() {
        UIMgr.Ins.open(FishAllSellView, UILayerType.View);
    }

    private _sellFishResult() {
        this.updateList()

        if(this._curSelectIndex >= this._list_type.dataProvider.length){
            this._curSelectIndex = this._list_type.dataProvider.length - 1;
        }
        if (this._curSelectIndex >= 0) {
            this.setSelect(this._curSelectIndex, true);
        }
        this.updateCurFish()
    }

    public initRunData(args: any) {
        super.initRunData();

        this._updateTypeFilterList()
        this._typeFilterIndex = 0
        this._onListTypeTouched(this._typeFilterIndex)
        this._list_fish_type.node.active = false
        this.updateList()

        this._curSelectIndex = this._list_type.dataProvider.length > 0 ? 0 : - 1;

        if (this._curSelectIndex >= 0) {
            setTimeout(() => {
                this.setSelect(this._curSelectIndex, true);
            }, 500);
        }

        this.updateCurFish()
        this._btn_jiantou.source = "fishing/ui/fuwen_btn_lvse1.png";
        FishingModule.Ins.hasNewBoxFish = false;
    }

    private setSelect(index: number, isSelect : boolean){
        let dataList = this._list_type.dataProvider;
		let preData = dataList[index];
        preData.isChoose = isSelect;
		this._list_type.updateItem(index, preData);
    }


    private onSelect(args, index, data) {

        if (this._curSelectIndex == index) return
        //前一关变回去
        this.setSelect(this._curSelectIndex, false);
        //这一个选中
        this._curSelectIndex = index
        this.setSelect(this._curSelectIndex, true);
        this.updateCurFish()
    }

    public updateList(arg?: any): void {
        let dataList: IFishingBoxListItemComponentData[] = [];
        let fishingInfo = FishingModule.Ins.fishingInfo
        let fishList = FishingModule.Ins.fishList
        if (fishList) {
            for (let i = 0; i < fishList.length; i++) {
                const f = fishList[i];
                let config =  FishLO.get(f.code);
                if(this._typeFilterIndex <= 0 || config.type == this._typeFilterIndex){
                    dataList.push({
                        fish:f,
                        isChoose: false
                    });
                }
            }
        }

        let maxNum = ConstLO.get("FishingFishMaxNum").constValue;
        this.capacity_lb.string = `${dataList.length}/${maxNum}`;

        // console.log("洒下", dataList);
        // let fishCfg = FishingBoxUpgradeLO.get(fishingInfo.level).fishCfg
        dataList.sort((a, b) => {

            let fishCfgA = FishLO.get(a.fish.code)
            let fishCfgB = FishLO.get(b.fish.code)

            if (fishCfgB.color == fishCfgA.color) {
                return b.fish.size - a.fish.size
            } else {
                return fishCfgB.color - fishCfgA.color
            }

        })

        if (this._list_type.dataProvider.length == dataList.length) {
			this._list_type.replaceAll(dataList);
		} else {
			this._list_type.dataProvider = (dataList);
		}

    }

    private _sellFish() {
        let fish: Fish_GameDef_S2C = undefined
        if (this._curSelectIndex >= 0) {
            fish = this._list_type.dataProvider[this._curSelectIndex].fish
        }

        if (fish && FishTankModule.Ins.isInFishTank(fish.uuid)) {
            let heroUuid = FishTankModule.Ins.findHeroUuidByFishUuid(fish.uuid);
            let c2s: TakeOutFishTank_FishTank_C2S = new TakeOutFishTank_FishTank_C2S();
            c2s.fishUuid = fish.uuid;
            c2s.heroUuid = heroUuid;
            FishTankProxy.Ins.TakeOutFishTankRequest(c2s);
        } else {
            if (!this.isSell) {
                this._onCommitClick();
            } else {
                this._onSellClick();
            }
        }
    }

    private _onSellClick() {

        let fish = undefined
        if (this._curSelectIndex >= 0) {
            fish = this._list_type.dataProvider[this._curSelectIndex].fish
        }
        if (fish) {
            let targetFishName = FishLO.get(fish.code).name
            let basePrice = FishLO.get(fish.code).basePrice
            let params: ICommonSellRewardViewData = {
                tips: i18n`是否出售<color=#bd355f>${targetFishName}</color>可获得以下奖励`,
                rewards: basePrice,
                source: "FishingBoxAttrView",
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        let c2s = new SellFish_Fishing_C2S()
                        c2s.uuid = fish.uuid
                        FishingProxy.Ins.SellFishRequest(c2s, [undefined, false, basePrice])
                    }
                }
            }
           CommonModule.Ins.showCommonSellRewardView(params)
        }
    }


    private _onCommitClick() {

        let fish = undefined
        if (this._curSelectIndex >= 0) {
            fish = this._list_type.dataProvider[this._curSelectIndex].fish
        }
        if (fish) {
            let params: ICommonTipsDialogData = {
                commonTips: `是否提交订单`,
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        let c2s = new FishingDailyTaskCommit_Fishing_C2S()
                        c2s.uuid = fish.uuid;
                        FishingProxy.Ins.FishingDailyTaskCommitRequest(c2s)
                    }
                }
            }
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
        }
    }

    private updateCurFish() {

        let fish = undefined
        if (this._curSelectIndex >= 0) {
            fish = this._list_type.dataProvider[this._curSelectIndex].fish
        }

        this.isSell = true;
        if (fish) {
            this.cur_fishIconItem.fish = fish;
            let fishCfg = FishLO.get(fish.code)
            this.btn_sell.node.active = true;
            this._lb_fish_name.string = fishCfg.name;

            if (FishTankModule.Ins.isInFishTank(fish.uuid)) {
                this.btn_sell.color = BTN_COLOR.BLUE;
                this.btn_sell.node.active = true;
                this.lb_sell.string = i18n("卸 下")
                this.isSell = false;
            } else if (FishingModule.Ins.checkIsCanOrderCommitByFish(fish)) {
                this.btn_sell.color = BTN_COLOR.YELLOW;
                this.btn_sell.node.active = true;
                this.lb_sell.string = i18n("提交订单")
                this.isSell = false;
            } else {
                this.btn_sell.color = BTN_COLOR.YELLOW;
                let fishCfg = FishLO.get(fish.code);
                if (fishCfg.basePrice && fishCfg.basePrice.length > 0) {
                    this.btn_sell.node.active = true;
                    this.lb_sell.string = i18n("出 售")
                } else {
                    this.btn_sell.node.active = false;
                    this.lb_sell.string = ""
                }
            }
        } else {
            this.cur_fishIconItem.fish = undefined;
            this.btn_sell.node.active = false;
            this.lb_sell.string = ""
            this._lb_fish_name.string = ""
        }

    }

    /**
     * 置物坊信息更新回调
     * @param target 
     * @param args 
     * @returns 
     */
    private _onFishTankClientInfoUpdateHandler(target: FishTankModule, args: [FishTankClientInfo_FishTank_S2C]) {
        this.updateList()
        this.updateCurFish()
    }
}