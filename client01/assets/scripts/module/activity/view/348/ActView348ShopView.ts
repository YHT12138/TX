import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { ENewMagpieBuffType_Activity_Enum, DoCommonOperation_Activity_C2S } from "../../../../proxy/proto/ActivityProto";
import { ResourceBarComponent } from "../../../common/component/ResourceBarComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { ActivityModule } from "../../ActivityModule";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { Actview88UseViewData, Actview88UseView } from "../Actview88UseView";
import { ActView348Info, ActView348DoEvent } from "./ActView348";
import { ActView348ShopItemCompData, ActView348ShopItemComp } from "./ActView348ShopItemComp";


export interface ActView348ShopViewData {
    code: number,
    tittleStr: string
}


@RefClass
export class ActView348ShopView extends BasePanel {

    protected _list: ScrollerListComponent<ActView348ShopItemCompData>;
    private _resourceBar: ResourceBarComponent;
    private _cost: IEntityData = undefined
    private _img_back: GameButton;
    private _times_1: cc.Label;
    private _time_0: cc.Label;
    private _tittleLb: cc.Label;

    private _useTime: number = 0
    private code = 348

    public constructor() {
        super()
        this.skinName = 'activity/prefabs/views/348/ActView348ShopView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._list.setItemComponent(ActView348ShopItemComp)
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._img_back = this.ResBase.getComponent("img_back", GameButton);
        this._times_1 = this.ResBase.getComponent("times_1", cc.Label);
        this._time_0 = this.ResBase.getComponent("time_0", cc.Label);
        this._tittleLb = this.ResBase.getComponent("tittleLb", cc.Label);

    }

    public updateView(params?: ActView348ShopViewData): void {
        this.code = params.code
        this._tittleLb.string = i18n(params.tittleStr)
        let data: ActView348Info = ActivityModule.Ins.getData(this.code)
        let buffs = Object.keys(data.buffs).length
        this._useTime = 0
        if (buffs != 0) {
            data.buffs.forEach((value) => {
                let type = value[0];
                if (type == ENewMagpieBuffType_Activity_Enum.ShopDiscount) {
                    this._useTime = value[1]
                }
            })
        }
        this._times_1.string = i18n`${this._useTime}次`

        let info = ActivityModule.Ins.getInfo(this.code)
        let config = info.config[4]
        let discount = undefined

        for (let i = 0; i < config.length; i++) {
            let type = config[i][0];
            if (type == ENewMagpieBuffType_Activity_Enum.ShopDiscount) {
                discount = (1000 - config[i][4]) / 100
                break
            }
        }



        this._time_0.string = i18n`剩余${discount}折购买次数:`

        this.updateInfo()
    }


    updateInfo() {
        this._cost = undefined
        let a = this.getDataList()
        this._list.replaceAll(a)
        this.updateMoney()
    }


    public updateMoney() {
        let lst = [
            [this._cost.type, this._cost.code, true],
        ];

        this._resourceBar.setData({
            data: lst,
            gap: 35
        });
    }


    public getDataList() {
        let data: ActView348Info = ActivityModule.Ins.getData(this.code)
        let info = ActivityModule.Ins.getInfo(this.code)
        let dataList = []

        //配置
        let config = info.config[4]
        let discount = undefined
        if (this._useTime != 0) {
            for (let i = 0; i < config.length; i++) {
                let type = config[i][0];
                if (type == ENewMagpieBuffType_Activity_Enum.ShopDiscount) {
                    discount = (1000 - config[i][4]) / 100
                    break
                }
            }
        }


        data.shop.forEach((value) => {
            let cur = value[3]
            let max = value[4]
            let shop = value[2][0]
            let cost = value[1][0]
            let dis = value[0]

            let costNum = shop[2]
            if (this._useTime != 0 && discount) {
                costNum = costNum * 0.1 * discount
            }
            else {

                if (value[5] && value[5] != 1000) {
                    discount = (value[5]) / 100
                    costNum = costNum * discount * 0.1
                }
            }


            let cost_use_1: IEntityData = {
                type: shop[0],
                code: shop[1],
                num: costNum
            }

            let shop_sue_1: IEntityData = {
                type: cost[0],
                code: cost[1],
                num: cost[2]
            }
            if (!this._cost) {
                this._cost = cost_use_1
            }
            let some: ActView348ShopItemCompData = {
                cur: cur,
                max: max,
                shop: shop_sue_1,
                cost: cost_use_1,
                dis: discount,
                info: JSON.stringify(dis),
                btnFunc: this.onBtnTap.bind(this)
            }
            dataList.push(some)
        })
        return dataList
    }

    /**道具足够，有购买次数才会走到这里 */
    onBtnTap(data: ActView348ShopItemCompData) {
        let a = []
        a.push([data.shop.type, data.shop.code, data.shop.num])
        let b = []
        b.push([data.cost.type, data.cost.code, data.cost.num])

        let useData: Actview88UseViewData = {
            activityCode: this.code,
            max: data.max,
            key: data.cur,
            id: undefined,
            title: undefined,
            status: undefined,
            rewards: a,
            btnFunc: undefined,
            ext: b,
            buyFun_Actview88UseView: () => {
                let s2c: DoCommonOperation_Activity_C2S = {
                    code: this.code,
                    jsonArgs: JSON.stringify({ id: ActView348DoEvent.shopBuy, num: 1, info: data.info })
                }
                ActivityModule.Ins.doCommonOperation(s2c)
            }
        }

        UIMgr.Ins.open(Actview88UseView, UILayerType.View, useData)





    }

    public addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._img_back.addListener(BtnEventType.OnTouchEnd, this.close, this)
    }




    removeEvents() {
        super.removeEvents()
        this._img_back.removeListener(BtnEventType.OnTouchEnd, this.close, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._cost = undefined
    }
    public onDataUpdate(source: any, args: any[]) {
        let code = args && args[0]
        if (code == this.code) {
            this.updateView({ code: this.code, tittleStr: this._tittleLb.string })
        }
    }



}