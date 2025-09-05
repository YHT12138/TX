import { ListView } from "../../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { FishLO } from "../../../config/FishLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { SellFish_Fishing_C2S } from "../../../proxy/proto/FishingProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { FishingModule } from "../FishingModule";

@RefClass
export class FishAllSellView extends BasePanel {
    private _useBtn: CommonButtonComponent;
    private _gp_rewards: ListView;
    private _screeningTabbar: TabBarComponent;
    private _filter_Color: TabBarComponent;
    private _itemGroup: cc.Node;
    private _emptyView: cc.Node;

    public constructor() {
        super();
        this.skinName = 'fishing/prefabs/fishAllSellView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._useBtn = this.ResBase.getComponent("useBtn", CommonButtonComponent);
        this._filter_Color = this.ResBase.getComponent("filter_Color", TabBarComponent);
        this._itemGroup = this.ResBase.getNode("itemGroup");
        this._emptyView = this.ResBase.getNode("emptyView");
    }

    protected addEvents(): void {
        super.addEvents();
        this._useBtn.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._useBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        this.resetInfo()
    }

    private _curColorIndex: number = 0  //0代表全选

    initTabBarColor() {
        this._curColorIndex = 0
        let typeArr = [0,1,2,3,4]
        //这个代表全部
        let typeIcon = {
            0: 'fishing/ui/fuwen_btn_all',
            1: 'fishing/ui/dy_btn_yulv',
            2: 'fishing/ui/dy_btn_yulan',
            3: 'fishing/ui/dy_btn_yuzi',
            4: 'fishing/ui/dy_btn_yucheng'
        }
        let dataList = []
        typeArr.forEach((value, index) => {
            let data: ITabBarItemData = {
                icon: typeIcon[index],
                isSelected: index == this._curColorIndex,
            }
            dataList.push(data)
        })
        this._filter_Color.currentIndex = this._curColorIndex
        this._filter_Color.setData(dataList)
        this._filter_Color.onItemSelectCallback = this.updateTapColor.bind(this)
    }

    updateTapColor(index: number, data: ITabBarItemData) {
        if (index == this._curColorIndex) return
        this._curColorIndex = index;
        this.updateRuneList()
    }

    public updateView(arg?): void {
        super.updateView(arg);
        this.resetInfo()
        this.initTabBarColor()
        this.getPreInfo()
    }

    resetInfo() {
        this._curColorIndex = 0
    }

    updateRuneList() {
        this.getPreInfo()
    }

    getPreInfo() {
        let list = this.getRewardListInfoByFilter()
        if (list.length <= 0) {
            this._itemGroup.active = false
            this._emptyView.active = true
            return
        }
        this._emptyView.active = false
        this._itemGroup.active = true

        this._gp_rewards.dataProvider = list
    }

    getRewardListInfoByFilter(): IEntityData[]{

        let ret :IEntityData[] = [];
        FishingModule.Ins.fishList.forEach((value) => {
            let config = FishLO.get(value.code)
            if (config.basePrice && config.basePrice.length >0 && this.filterColorFunc(config)) {

                for (let i = 0; i < config.basePrice.length; i++) {
                    const element = config.basePrice[i];

                    let isFound = false;
                    for (let j = 0; j < ret.length; j++) {
                        if(ret[j].type == element[0] && ret[j].code == element[1]){
                            isFound = true;
                            ret[j].num += element[2];
                            break;
                        }
                    }
                    if(!isFound){
                        ret.push({
                            type: element[0],
                            code: element[1],
                            num: element[2],
                        });
                    }
                }
            }
        })
        return ret
    }

    filterColorFunc(config: FishLO) {
        if (this._curColorIndex == 0) return true
        return (this._curColorIndex + 1) == config.color
    }

    private _onClickUseBtn(): void {
        if ( this._gp_rewards.dataProvider.length <= 0) {
            PopMgr.Ins.show(i18n('无鱼可出售'))
            return
        }
        let c2s = new SellFish_Fishing_C2S()
        c2s.color = this._curColorIndex == 0 ? 0 : this._curColorIndex + 1;
        FishingProxy.Ins.SellFishRequest(c2s)
        this.close();
    }
}