
import { ConstLO } from "../../../config/ConstLO";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ActivityBasePanel } from "../base/ActivityBasePanel";

import { RefClass } from "../../../extension/basecore/RefDecorator";
import { TimerManager } from "../../../core/manager/TimerManager";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { PlayerModule } from "../../player/PlayerModule";
import { GameMgr } from "../../../core/manager/GameMgr";


@RefClass
export class ActView34 extends ActivityBaseView {
    private _content: cc.Layout;
    private _item1: GameSprite;
    protected _lb_time: cc.Label;
    private timer_1

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/ActView34'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._content = this.ResBase.getComponent("content", cc.Layout);
        this._item1 = this.ResBase.getComponent("item1", GameSprite);

        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);

    }

    public addEvents(): void {
        super.addEvents();
    }

    public removeEvents(): void {
        super.removeEvents();
        this.stopTimer1()
    }

    updateView() {

        let args = this.updateActPreBtn()
        let a = ConstLO.get("ActivityTrailer").constValue
        let constInfo = JSON.parse(a)
        let iconArr = constInfo[4][args]
        this._item1.source = `activity/ui/34/${iconArr[0]}`

        this.updateLb()
    }


    /**更新活动预告按钮 */
    updateActPreBtn() {

        let curTime = TimerManager.Ins.getServerTime()
        let a = ConstLO.get("ActivityTrailer").constValue
        let constInfo = JSON.parse(a)
        {
            let originTime = constInfo[0]
            let countDay = constInfo[1]
            let needTime = constInfo[2]
            let countLength = constInfo[4].length
            //初始时间戳，手动计算距离开始过去几天
            let passDay = Math.floor((curTime - originTime) / (60 * 60 * 24))
            //取整 012
            let intCount = Math.floor(passDay / countDay)
            let showIndex = intCount % countLength
            return showIndex
        }
    }

    updaNew(dayAdd: number) {
        let curTime = TimerManager.Ins.getServerTime()
        let a = ConstLO.get("ActivityTrailer").constValue
        let constInfo = JSON.parse(a)
        {
            let originTime = constInfo[0]
            let countDay = constInfo[1]
            let needTime = constInfo[2]
            let countLength = constInfo[4].length
            //初始时间戳，手动计算距离开始过去几天

            //这天是什么活动
            let passDay = Math.floor((curTime - originTime) / (60 * 60 * 24)) + dayAdd + (countDay - needTime)
            //取整 012
            let intCount = Math.floor(passDay / countDay)
            let showIndex = intCount % countLength

            showIndex = showIndex - 1 < 0 ? 2 : showIndex - 1
            let iconArr = constInfo[4][showIndex]
            this._item1.source = `activity/ui/34/${iconArr[0]}`
        }



    }


    updateLb() {
        this.stopTimer1()
        let curTime = TimerManager.Ins.getServerTime(false)
        let a = ConstLO.get("ActivityTrailer").constValue
        let constInfo = JSON.parse(a)
        {
            let originTime = constInfo[0]
            let countDay = constInfo[1]
            let needTime = constInfo[2]
            //初始时间戳，手动计算距离开始过去几天
            let passDay = Math.floor((curTime - originTime) / (60 * 60 * 24))
            let timePass = passDay * 60 * 60 * 24

            //过去了多余的时间，不足一天
            let more = curTime - timePass - originTime
            //剩余多少
            more = 60 * 60 * 24 - more
            // //超过2天就不显示了
            let intRemainder = passDay % countDay
            let show = false
            if (intRemainder < needTime) {
                show = true
            }
            let startDt = PlayerModule.Ins.playerInfo.createDt
            let date = new Date(GameMgr.Ins.changeLocalTime(startDt) * 1000)
            date.setHours(0, 0, 0)
            startDt = Math.floor(date.getTime() / 1000)
            //创角几天了
            let day = Math.floor((curTime - startDt) / (60 * 60 * 24))
            if (day < 7) {
                let dateUse = new Date(curTime * 1000)
                dateUse.setHours(0, 0, 0)
                let cca = Math.floor(dateUse.getTime() / 1000)
                let leftTime = (7 - day) * (60 * 60 * 24) - (curTime - cca)
                this.updaNew(7 - day)
                this._lb_time.string = TimerManager.Ins.getFormatBySecond2(leftTime)
                this.timer_1 = setInterval(() => {
                    leftTime--
                    this._lb_time.string = TimerManager.Ins.getFormatBySecond2(leftTime)
                }, 1000)
                return
            }

            if (show) {
                let timea = (needTime - intRemainder - 1) * 60 * 60 * 24
                timea = timea + more

                this._lb_time.string = TimerManager.Ins.getFormatBySecond2(timea)

                // if (day < 7) {
                //     //第7天活动开了吗？
                //     let remidDay = Math.ceil(timea / (60 * 60 * 24))
                //     if (7 - day - remidDay > 0) {
                //         let cc = (7 - day - remidDay) * 60 * 60 * 24
                //         timea += cc
                //     }
                // }
                this.timer_1 = setInterval(() => {
                    timea--
                    this._lb_time.string = TimerManager.Ins.getFormatBySecond2(timea)
                }, 1000)
            }

        }
    }


    private stopTimer1() {
        if (this.timer_1) {
            clearInterval(this.timer_1)
            this.timer_1 = 0
        }
    }


}