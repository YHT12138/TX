import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ShopLO } from "../../config/ShopLO";
import { ConstListRender } from "../../core/render/ConstListRender";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { ShopAutoBuyData, ShopAutoBuyItem } from "./component/ShopAutoBuyItem";
import { ShopModule } from "./ShopModule";
import { ShopModuleEventType } from "./types/ShopModuleEventType";

@RefClass
export class ShopAutoBuyPanel extends BasePanel {
    private _ScrollView: cc.ScrollView;
    private _autoBuyList: ScrollerListComponent<ShopAutoBuyData>;
    private _btn_gp: ConstListRender;
    private _sure_btn: CommonButtonComponent;
    private _back_btn: CommonButtonComponent;

    private arrayList: Array<ShopAutoBuyData> = [];
    private localData;
    private data: any;
    //proxy
    public shopProxy: ShopModule;
    constructor() {
        super();
        this.skinName = "shop/prefabs/view/ShopAutoBuyPanel"
    }

    init(root: cc.Node) {
        super.init(root);

        this.shopProxy = ShopModule.Ins;
        this._ScrollView = this.ResBase.getComponent("ScrollView", cc.ScrollView);
        this._autoBuyList = this.ResBase.getComponent("autoBuyList", ScrollerListComponent);
        this._btn_gp = this.ResBase.getComponent("btn_gp", ConstListRender);
        this._sure_btn = this.ResBase.getComponent("sure_btn", CommonButtonComponent);
        this._back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);

        this._autoBuyList.setItemComponent(ShopAutoBuyItem);
    }

    protected addEvents() {
        this._sure_btn.addListener(BtnEventType.OnTouchTap, this.saveToggleState, this);
        this._back_btn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents() {
        this._sure_btn.removeListener(BtnEventType.OnTouchTap, this.saveToggleState, this);
        this._back_btn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    updateView(data?: any) {
        this.data = data && data.info;
        this.arrayList = this.updateList();
        this._autoBuyList.dataProvider = this.arrayList;
    }

    private updateList() {
        let dataList = [];
        let autoBuyGoods = new List<number>();
        autoBuyGoods = this.shopProxy.curShopInfo.autoBuyInfo.autoBuyIds;
        for (let i = 0; i < this.data.length; i++) {
            let temp = this.data[i];
            let rewardItem: IEntityDataLoader = temp.data.reward.entites;
            let costItem: IEntityDataLoader = temp.data.costs.entites;
            let rewardLoader: IEntityData = {
                type: rewardItem[0].type,
                code: rewardItem[0].code,
                num: rewardItem[0].num,
            }
            let costLoader: IEntityData = {
                type: costItem[0].type,
                code: costItem[0].code,
                num: costItem[0].num
            }
            let c = ShopLO.get(temp.alterOptiId)
            let data: ShopAutoBuyData = {
                id: temp.alterOptiId,
                data: c,
                reward: rewardLoader,
                cost: costLoader,
                index: i,
                grid: temp.grid,
                check: autoBuyGoods.indexOf(temp.alterOptiId) != -1,
                shopType: temp.shopType,
                hasWholeLifeCard: false,
                btnFunc: this.onToggleTap.bind(this)
            }
            dataList.push(data);
        }
        return dataList;
    }

    private onToggleTap(index: number, check: boolean) {
        let item = this._autoBuyList?.dataProvider[index] as ShopAutoBuyData;
        if (item) {
            item.check = check;
        }
        this._autoBuyList.updateItem(index, item);
    }

    private saveToggleState() {
        let arr = new List<number>();
        this._autoBuyList.dataProvider.forEach((value, index) => {
            if (value.check == true) {
                arr.push(value.id)
            }
        });
        if (!this.shopProxy.curShopInfo.autoBuyInfo.autoSwitch)
            ShopModule.Ins.setAutoBuySwitch(this.data[0].shopType, true);
        ShopModule.Ins.setAutoBuyGoods(this.data[0].shopType, arr);
        this.close();
    }
}