/*
 * @Descripttion: 签到活动
 * @version: 
 * @Author: yf
 * @Date: 2021-10-19 11:38:43
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:37:48
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { CommonModule } from "../../common/CommonModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActView333 extends ActivityBaseView {
    private _gp_content: cc.Widget;
    private _img_viewBg: GameSprite;
    private _list: ScrollerListComponent<ActivityDataItem>;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView333`
    }

    init(root: cc.Node) {
        super.init(root)

        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._gp_content = this.ResBase.getComponent("gp_content", cc.Widget);
    }

    public getDataList() {
        let info = this.info
        let data = this.data
        let count = data.count || 0;        //今日已领取次数        
        let dayIndex = data.dayIndex || 0;  //已领取的天数
        let config = info.config
        let dataList = []

        let serverTime = TimerManager.Ins.getServerTime(false)
        let date = new Date(serverTime * 1000)
        let month = date.getMonth() + 1//从0开始
        let day = date.getDate()

        for (let i = 0; i < config[0].length; i++) {
            let item = config[0][i];
            if (item[0] != month) continue
            for (let j = 0; j < item[1].length; j++) {
                let rewards = item[1][j][2]
                let status = REWARD_STATUS.UNAVAILABLE
                if (j > dayIndex) {
                    status = REWARD_STATUS.UNAVAILABLE
                } else if (j < dayIndex) {
                    status = REWARD_STATUS.RECEIVED
                } else if (count >= 1) {
                    if (j < day) {
                        status = REWARD_STATUS.CANBUY
                    } else {
                        status = REWARD_STATUS.UNAVAILABLE
                    }
                } else {
                    status = REWARD_STATUS.AVAILABLE
                }

                let data = {
                    "id": j,
                    "reward": { type: rewards[0][0], code: rewards[0][1], num: rewards[0][2] },
                    "status": status,
                }
                dataList.push(data)
            }

        }

        {
            let count = this.getCount()
            dataList = dataList.slice(0, count)
            dataList.sort((a, b) => {
                return a.id - b.id
            })
        }

        return dataList
    }

    public updateView(params) {
        super.updateView(params)
        // this.decorateTimer(this._lb_time)
        this.decorateTitleImg(this._img_viewBg)
        let dataList = this.getDataList()
        this._list.dataProvider = dataList
        this._gp_content.scheduleOnce(() => {
            this._gp_content.updateAlignment()
        }, 0.05)
    }

    public getCount() {
        let serverTime = TimerManager.Ins.getServerTime(false)
        let date = new Date(serverTime * 1000)
        let year = date.getFullYear()
        let month = date.getMonth() + 1//从0开始
        let type1 = [1, 3, 5, 7, 8, 10, 12]
        let type2 = [4, 6, 9, 11]
        if (type1.indexOf(month) >= 0) return 31
        if (type2.indexOf(month) >= 0) return 30
        if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
            return 29
        } else {
            return 28
        }
    }
    addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._list.addItemTouchEvent(this.onItemTap, this)
    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._list.removeItemTouchEvent(this.onItemTap, this)
    }


    onItemTap(args: any, index: number, data: any) {
        let status = data.status
        switch (status) {
            case REWARD_STATUS.UNAVAILABLE:
                let loader = EntityDataLoader.Ins.getDataLoader(data.reward);
                loader.showDetails(EntityActionType.Detial);
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.doCommonOperation({ code: this.code });
                break;
            case REWARD_STATUS.CANBUY:
                let info = this.info
                if (EntityDataLoader.Ins.checkEnough(info.config[1], true)) {
                    CommonModule.Ins.showCommonTip({
                        costTips: "补签",
                        cost: info.config[1],
                        cb: true,
                        source: "Activity333",
                        clickCB: (ret) => {
                            if (ret.type == 1) {
                                ActivityModule.Ins.doCommonOperation({ code: this.code });
                            }
                        }
                    })
                }
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已签到`)
                break
        }

    }

}
