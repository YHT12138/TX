import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { PlayerModule } from "../../player/PlayerModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

/*
 * @Descripttion:  等级礼包
 * @version: 
 * @Author: yf
 * @Date: 2021-09-16 10:53:13
 * @LastEditors: yf
 * @LastEditTime: 2021-09-24 14:11:32
 */
@RefClass
export class ActView4 extends ActivityBaseView {
    private _img_viewBg: GameSprite;
    private _lb_time: cc.Label;
    private _list: ScrollerListComponent<ActivityDataItem>;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/ActListSubView`
    }

    init(root: cc.Node) {
        super.init(root)
        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
    }

    public updateView(params?: any) {
        super.updateView(params)
        let arr: ActivityDataItem[] = this.getDataList()
        this._list.dataProvider = arr

        this.decorateTitleImg(this._img_viewBg)
        this.decorateTimer(this._lb_time)
    }

    // 冲级活动 , code = 4
    // [[目标等级, 奖励],[目标等级, 奖励]]
    // 详细:
    //     奖励:[[type , code , num]]
    public getDataList() {
        let info = this.info
        let currentLevel = PlayerModule.Ins.playerInfo.level

        let targeted: { id: number, num: number }[] = this.data.targeted || [];
        let config = info.config

        let dataList: ActivityDataItem[] = []
        for (let i = 0; i < config.length; i++) {
            let item = config[i];
            let targetLevel = item[0]
            let rewards = item[1]

            let status = REWARD_STATUS.AVAILABLE
            if (currentLevel < targetLevel) {
                status = REWARD_STATUS.UNAVAILABLE
            } else if (targeted.some(t => { return t.id == targetLevel && t.num > 0 })) {
                status = REWARD_STATUS.RECEIVED
            }

            let data: ActivityDataItem = {
                activityCode: this.code,
                id: targetLevel,
                bg: "activity/ui/huodong_img_liebiaotiao.png",
                title: i18n`等级达到${targetLevel}级`,
                key: currentLevel,
                max: targetLevel,
                rewards: rewards,
                status: status,
                btnFunc: this.onBtnTap,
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

    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ targetLevel: data.id })
                });
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`等级不足`)
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
        }
    }

}