import { ShopWorkLO } from "../../config/ShopWorkLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType"
import { ShopWorkType_Shop_Enum, ShopType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { ShopModule } from "./ShopModule";
import { ShopRefreshView } from "./ShopRefreshView";
import { ShopView38 } from "./ShopView38";


export class ShopMgr
{
    private static _ins:ShopMgr;
    /**
     * static Instance:TimerHeap
     */
    public static get Ins():ShopMgr 
    {
        if (this._ins == null)
        {
            this._ins = new ShopMgr();
        }
        return this._ins;
    }


    public openByType(data: any){
        if (!data.shopType) return

        let shopType = data.shopType;
        ShopModule.Ins.getShopInfo(shopType, () => {
            let shopWorkConfig =ShopWorkLO.get(shopType)
            if(shopWorkConfig){
                data.workType = shopWorkConfig.workType
                // if ([ShopWorkType_Shop_Enum.FreeAndBuyRefresh, ShopWorkType_Shop_Enum.NoneGridRefresh].indexOf(shopWorkConfig.workType) != -1) {
                if(shopType == ShopType_Shop_Enum.ShopTypeBait)
                {
                    UIMgr.Ins.open(ShopView38, UILayerType.View, data);
                }else{
                    UIMgr.Ins.open(ShopRefreshView, UILayerType.View, data);
                }
            }
        });
    }

    public getAllData(){
        // for (let key in ShopType) {
        //     Utils.FlowUtils.insertCbAfterQueue(() => {
        //         this.shopProxy.GetShopInfo(ShopType[key], () => {
        //             Utils.FlowUtils.updateCbQueue(true)
        //         });
        //     })
        // }
    }

    public updateShop(){
        // let shopWorkConfig = Config.shopWork(this.shopProxy.curShopType)
        // if ([ShopWorkType_Shop_Enum.FreeAndBuyRefresh, ShopWorkType_Shop_Enum.NoneGridRefresh].indexOf(shopWorkConfig.workType) != -1) {
        //     if (data.shopType == ShopType.ShopTypeDoubleTwelve || data.shopType == ShopType.ShopTypeSF2020) {
        //         this.updateView(ShopyMediator.SV.REFRESH_SHOP_PANEL, data);
        //     } else {
        //         this.updateView(ShopyMediator.SV.REFRESH_SHOP, data);
        //     }
        // } else {
        //     this.updateView(ShopyMediator.SV.COMMON_SHOP, data);
        // }
    }

    public loginFinalDone(){
        ShopModule.Ins.getShopInfo(ShopType_Shop_Enum.ShopTypeShare)
    }

    public moneyUpdate(){
        // {
        //     let view = <ShopRefreshView>(this.getSubView(ShopyMediator.SV.REFRESH_SHOP))
        //     view && view.updateView({})
        // }
        // {
        //     let view = <ShopRefreshPanel>(this.getSubView(ShopyMediator.SV.REFRESH_SHOP_PANEL))
        //     view && view.updateView({})
        // }
    }
}