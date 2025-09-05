/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-08 22:21:01 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-21 18:18:43
 */


import { ListView } from "../../../component/ui/list/ListView";
import { FishingBoxUpgradeLO } from "../../../config/FishingBoxUpgradeLO";
import { FishLO } from "../../../config/FishLO";
import { FishTypeLO } from "../../../config/FishTypeLO";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { FishingBoxChangeFishItemRenderComponent } from "../component/FishingBoxChangeFishItemRenderComponent";
import { FishingEventType } from "../FishingEventType";
import { FishingModule } from "../FishingModule";

@RefClass
export class FishingBoxChangeView extends BasePanel {

    private _lb_current_type: cc.Label;
    private _cur_fishItem: FishingBoxChangeFishItemRenderComponent;
    private _list_type: ListView;
    private _lb_type_num: cc.Label;

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingBoxChangeView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._lb_current_type = this.ResBase.getComponent("lb_current_type", cc.Label);
        this._cur_fishItem = this.ResBase.getComponent("cur_fishItem", FishingBoxChangeFishItemRenderComponent);
        this._list_type = this.ResBase.getComponent("list_type", ListView);
        this._lb_type_num = this.ResBase.getComponent("lb_type_num", cc.Label);
    }

    protected addEvents(): void {
        super.addEvents();
        FishingModule.Ins.addListener(FishingEventType.FishingChangeResultUpdate, this._sellFishResult, this)

    }

    protected removeEvents(): void {
        super.removeEvents();
        FishingModule.Ins.removeListener(FishingEventType.FishingChangeResultUpdate, this._sellFishResult, this)
    }

    private _sellFishResult() {
        this.updateView()
    }

    public initRunData(args: any) {
        super.initRunData();
    }

    public updateView(): void {
        let fishingInfo = FishingModule.Ins.fishingInfo
        let curFish = FishingModule.Ins.fishingInfo.fish
        let fishList = FishingModule.Ins.fishList
        if(curFish){
            let fishCfg = FishLO.get(curFish.code)
            let curType = fishCfg.type

            let fishBoxCfg = FishingBoxUpgradeLO.get(fishingInfo.level).fishCfg
            let fishHub = {}
            fishBoxCfg.forEach((arr) => {
                let type = arr[0]
                let num = arr[1]
                fishHub[type] = num
            });
            let currentMaxNum = fishHub[curType]

            this._lb_current_type.string = `当前钓中:${FishTypeLO.get(curType).name}`
            this._lb_type_num.string = `拥有${FishTypeLO.get(curType).name}: ${currentMaxNum}/${currentMaxNum}`
            this._cur_fishItem.data = curFish
            
            let dataList = []
            fishList?.forEach((fish) => {
                let fishCfg = FishLO.get(fish.code)
                if (curType == fishCfg.type) {
                    dataList.push(fish);
                }
            });
            this._list_type.setItemComponent(FishingBoxChangeFishItemRenderComponent);
            this._list_type.dataProvider = dataList;
        }
    }
}