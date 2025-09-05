/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-12-14 14:42:07
 * @LastEditors: yf
 * @LastEditTime: 2022-12-19 19:24:19
 */

import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { DoCommonOperationR_Activity_S2C, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActView39 extends ActivityBaseView {
    private _btn_1: ColorCostBtnComponent;
    private _btn_10: ColorCostBtnComponent;
    private _lb_time: GameLabel;
    private _gp_rewards: cc.Node;
    private _btn_help: CommonButtonComponent;
    private _img_costIocn: GameSprite;
    private _lb_costHave: GameLabel;
    private _node_effectTree: GameSpine;
    private _toggle_skip: cc.Toggle;


    private _blockSafeTimer: NodeJS.Timer
    private _initPosY = []
    private _tweens: cc.Tween[] = []
    private _index2gp: cc.Node[] = []
    init(root: cc.Node) {
        super.init(root)

        this._btn_1 = this.ResBase.getComponent("btn_1", ColorCostBtnComponent);
        this._btn_10 = this.ResBase.getComponent("btn_10", ColorCostBtnComponent);
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._gp_rewards = this.ResBase.getNode("gp_rewards");
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._img_costIocn = this.ResBase.getComponent("img_costIocn", GameSprite);
        this._lb_costHave = this.ResBase.getComponent("lb_costHave", GameLabel);
        this._node_effectTree = this.ResBase.getComponent("node_effectTree", GameSpine);
        this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);

        this._gp_rewards.children.forEach(c => {
            this._initPosY.push(c.y)
            this._index2gp.push(c)
        })

        this._node_effectTree.source = `activity/ui/39/effect/ui_shengdanshu_01/ui_shengdanshu_01`
    }

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/ActView39'
    }


    addEvents() {
        super.addEvents()
        this._btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        this._btn_1.addListener(BtnEventType.OnTouchTap, this._onBtn1Tap, this)
        this._btn_10.addListener(BtnEventType.OnTouchTap, this._onBtn10Tap, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        this._gp_rewards.children.forEach(c => {
            c.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this._onRewardTap, this)
        })
    }

    removeEvents() {
        super.removeEvents()
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        this._btn_1.removeListener(BtnEventType.OnTouchTap, this._onBtn1Tap, this)
        this._btn_10.removeListener(BtnEventType.OnTouchTap, this._onBtn10Tap, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        if (this._blockSafeTimer) {
            clearTimeout(this._blockSafeTimer)
        }
        this._tweens.forEach(e => {
            e.stop()
        })
        this._tweens.length = 0

        this._gp_rewards.children.forEach(c => {
            c.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this._onRewardTap, this)
        })
    }


    //     转盘活动, code = 15
    // [消耗, [[code, 权重, 奖励]]]
    public updateView(args?: any): void {
        super.updateView(args)

        this.decorateTimer(this._lb_time)

        let info = ActivityModule.Ins.getInfo(this.code);
        if (!info) return
        let config = info.config
        let actCost = config[0][0]

        this._updateCostNum()

        this._btn_1.cost = {
            type: actCost[0],
            code: actCost[1],
            num: 1
        }
        this._btn_10.cost = {
            type: actCost[0],
            code: actCost[1],
            num: 10
        }
        let allRewards = config[1]
        for (let i = 0; i < allRewards.length; i++) {
            let item = allRewards[i]
            let rewards: number[][] = item[2]

            let node = this._index2gp[i]
            if (node) {
                let img_icon = node.children[1].getComponent(GameSprite)
                let lb_num = node.children[2].getComponent(GameLabel)

                let loader = EntityDataLoader.Ins.getDataLoader({
                    type: rewards[0][0],
                    code: rewards[0][1],
                })

                img_icon.source = loader.icon
                lb_num.string = "X" + rewards[0][2]
            }
        }

    }

    private _updateCostNum() {
        let info = ActivityModule.Ins.getInfo(this.code);
        if (!info) return
        let config = info.config
        let actCost = config[0][0]
        let type = actCost[0]
        let data: IEntityData = {
            type: type,
            code: actCost[1]
        }
        let loader = EntityDataLoader.Ins.getDataLoader(data)
        this._img_costIocn.source = loader.icon
        this._lb_costHave.string = loader.hasNum + ""
    }

    public onDataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            this.updateView()
        }
    }

    public commonOperationHandle(source: any, args: any[]) {
        this._commonOperationHandle(source, args)
    }

    private async _commonOperationHandle(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        if (!this._toggle_skip.isChecked) {
            let data = JSON.parse(s2c.info)
            let bingo = []
            data.bingo.forEach(e => {
                if (bingo.indexOf(e) < 0) {
                    bingo.push(e)
                }
            })
            await this._makeEffect(bingo)
        }
        this._tweens.forEach(e => {
            e.stop()
        })
        this._tweens.length = 0
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
        this.updateView()
        if (this._blockSafeTimer)
            clearTimeout(this._blockSafeTimer)
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, false)
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW_LIST, false)
    }

    private _onBtn1Tap() {
        this._doOpe(1)
    }

    private _onBtn10Tap() {
        this._doOpe(10)
    }


    private _doOpe(times: number) {
        let info = this.info
        if (!info) return
        let config = info.config
        let actCost = config[0][0]
        let type = actCost[0]
        let data: IEntityData = {
            type: type,
            code: actCost[1]
        }
        let loader = EntityDataLoader.Ins.getDataLoader(data)
        if (loader.hasNum >= times) {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({ times: times })
            })
            ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, true)
            ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW_LIST, true)
            this._blockSafeTimer = setTimeout(() => {
                clearTimeout(this._blockSafeTimer)
                ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, false)
                ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW_LIST, false)
            }, 5000);
        } else {
            PopMgr.Ins.show(i18n`道具不足`)
        }
    }

    private async _makeEffect(bingo: number[]) {
        await this._shake()
        bingo.forEach(code => {
            let index = code - 1
            let gp = this._index2gp[index]
            gp.setSiblingIndex(this._gp_rewards.children.length)
        })

        let list = []
        bingo.forEach(code => {
            list.push(this._drop(code - 1))
        })
        await Promise.all(list)
        list.length = 0
        bingo.forEach(code => {
            list.push(this._playEffect2(code - 1))
        })
        await Promise.all(list)
        bingo.forEach(code => {
            let index = code - 1
            let gp = this._index2gp[index]
            gp.y = this._initPosY[index]
        })
        return
    }


    private async _shake() {
        return new Promise((resolve, reject) => {
            let spine = this._node_effectTree

            spine.play("ui_shengdanshu_01", false, true)
            spine.setCompleteListener(() => {
                spine.setCompleteListener(null);
                resolve(null);
            })
        })
    }
    private async _drop(index: number) {
        return new Promise((resolve, reject) => {
            let gp = this._index2gp[index]
            let targetY = -350
            let t = cc.tween(gp).to(1, { y: targetY }).call(resolve)
            this._tweens.push(t)
            t.start()
        })
    }

    private async _playEffect2(index: number) {
        return new Promise((resolve, reject) => {
            let gp = this._index2gp[index]
            gp.children[3].active = true
            let spine = gp.children[3].getComponent(GameSpine)
            spine.source = `activity/ui/39/effect/ui_shengdanshu_02/ui_shengdanshu_02`

            spine.play("ui_shengdanshu_02", false, true)
            spine.setCompleteListener(() => {
                spine.setCompleteListener(null);
                gp.children[3].active = false
                resolve(null);
            })
        })
    }

    private _onBtnHelpTap() {
        let worldPos = this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0))
        ActivityModule.Ins.showHelp(this.code, worldPos)
    }

    private _onRewardTap(source: any, args: any[]) {
        let event: cc.Event.EventTouch = args[0]
        let target = event.currentTarget
        let uuid = target.uuid
        let index = this._index2gp.findIndex(e => {
            return e.uuid == uuid
        })
        if (index >= 0) {
            let info = ActivityModule.Ins.getInfo(this.code);
            if (!info) return
            let config = info.config
            let allRewards = config[1]
            let item = allRewards[index]
            let rewards: number[][] = item[2]

            let loader = EntityDataLoader.Ins.getDataLoader({
                type: rewards[0][0],
                code: rewards[0][1],
            })
            loader.showDetails(EntityActionType.Detial)
        } else {
            PopMgr.Ins.show(i18n`找不到对应目标的数据`)
        }
    }
}

