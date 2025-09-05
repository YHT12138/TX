/*
 * @Descripttion: 月礼包
 * @version: 
 * @Author: yf
 * @Date: 2021-10-19 11:38:43
 * @LastEditors: yf
 * @LastEditTime: 2022-07-29 13:53:25
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { PlayerModule } from "../../player/PlayerModule";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActView85 extends ActivityBaseView {
    private _img_viewBg: GameSprite;
    private _lb_time: cc.Label;
    private _list: ScrollerListComponent<ActivityDataItem>;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView85`
    }

    init(root: cc.Node) {
        super.init(root)

        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
    }

    public updateView(params?: any) {
        let needPlayAnimation = params && params.activityCode && params.activityCode != this.code

        super.updateView(params)

        let info = ActivityModule.Ins.getInfo(this.code)
        let data = ActivityModule.Ins.getData(this.code)

        if (!info || !data) {
            console.error("没有活动数据，code:", this.code)
        }

        let arr: ActivityDataItem[] = this.getDataList()
        this._list.dataProvider = arr
        if (needPlayAnimation) {
            this._list.hasPlayAnimation = false
        }

        this.decorateTitleImg(this._img_viewBg)
        this.decorateTimer(this._lb_time)
    }

    public getDataList() {
        let info = this.info

        let targeted = this.data.targeted || [];
        if (Object.keys(targeted).length == 0) targeted = []
        let config = info.config
        let curLevel = PlayerModule.Ins.playerInfo.level

        let dataList: ActivityDataItem[] = []
        let price2img = {
            6: "activity/ui/huodong_img_libaolb0.png",
            30: "activity/ui/huodong_img_libaolb1.png",
            68: "activity/ui/huodong_img_libaolb2.png",
            98: "activity/ui/huodong_img_libaolb3.png",
            128: "activity/ui/huodong_img_libaolb4.png",
            328: "activity/ui/huodong_img_libaolb5.png",
            648: "activity/ui/huodong_img_libaolb6.png",
        }
        for (let i = 0; i < config.length; i++) {
            let item = config[i];

            let id = item[0]
            let rewards = (item[1])
            let canbuy = item[2]
            let needLevel = item[3] && item[3][0] || 0
            let needOpenDay = item[3] && item[3][1] || 0

            if (curLevel < needLevel)
                continue
            let serverOpenDay = TimerManager.Ins.getServerOpenDays()
            if (serverOpenDay < needOpenDay)
                continue
            let goodInfo = RechargeModule.Ins.getGoodInfo(id)
            if (!goodInfo) {
                console.error("找不到商品信息", id)
                continue
            }
            let key = 0
            targeted.forEach((e: any) => {
                if (e.code == item[4])
                    key = e.times
            })
            let status = REWARD_STATUS.CANBUY
            if (key >= canbuy) {
                status = REWARD_STATUS.HASBUY
            }

            let price = goodInfo.price
            let data = {
                activityCode: this.code,
                id: id,
                ext: item[4],
                bg: price2img[price],
                title: i18n`${price}礼包`,
                tip: `${key}/${canbuy}`,
                rewards: rewards,
                status: status,
                btnFunc: this.btnFunc,
            }
            dataList.push(data)
        }

        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status
            return a.id - b.id
        })

        return dataList
    }

    addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }


    btnFunc(data: ActivityDataItem) {
        //没用的活动？
        let status = data.status
        switch (status) {
            case REWARD_STATUS.CANBUY:
                let goodInfo = RechargeModule.Ins.getGoodInfo(data.id)
                let uuid = data.ext
                RechargeMgr.Ins.purchase(goodInfo, 2, data.ext, JSON.stringify({ activityType: data.activityCode, code: uuid }), { activityType: data.activityCode, code: uuid })
                break
            case REWARD_STATUS.HASBUY:
                PopMgr.Ins.show(i18n`已购买`)
                break
        }

    }

}