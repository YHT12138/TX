import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { NewMagpieEventLO } from "../../../../config/NewMagpieEventLO";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GrayEffect } from "../../../../extension/components/GrayEffect";

import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ENewMagpieEventType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { IEntityData } from "../../../common/entites/base/IEntityData";

import { ActivityModule } from "../../ActivityModule";

import { Act348ResConfig as Act348ResConfig, ActView348Info } from "./ActView348";


const { ccclass, property } = cc._decorator;



export interface ActView348ItemCompData {
    /**展示标记位置，一般是上一次点击的位置 */
    showPos: boolean,
    /**展示提示箭头，当前可以点击的位置 */
    showTips: boolean,
    /**格子数据 */
    eventId: number,
    /**点击回调 */
    clickCb(data: ActView348ItemCompData, node: cc.Node): void
    /**最后宝箱 */
    isEndBox?: boolean,
    /**活动code */
    actCode: number
}


@ccclass
export class ActView348ItemComp extends BaseComponent {


    @property(GameSprite)
    bg: GameSprite = undefined

    @property(cc.Node)
    pos: cc.Node = undefined

    @property(cc.Node)
    tips: cc.Node = undefined

    @property(BaseItem)
    baseItem: BaseItem = undefined

    @property(GameSprite)
    itemShow: GameSprite = undefined

    @property(GameSpine)
    itemShowLight_1: GameSpine = undefined


    @property(GameSprite)
    typeIcon: GameSprite = undefined


    @property(cc.Node)
    clickNode: cc.Node = undefined

    @property(GameSpine)
    spineUse: GameSpine = undefined




    @property(cc.Node)
    nextLb: cc.Node = undefined

    @property(GrayEffect)
    GrayEffect_1: GrayEffect = undefined

    private _data: ActView348ItemCompData = undefined
    private _tween: cc.Tween = undefined

    private _resConfig: Act348ResConfig = undefined

    get data() {
        return this._data
    }
    set data(value: ActView348ItemCompData) {
        this._data = value
        this.GrayEffect_1.enabled = false
        this.itemShowLight_1.node.active = false
        this.stopTween()
        this.pos.x = -20
        let prop = false
        let showEndLight = false
        let source = undefined
        if (value.showTips) {
            this.tips.opacity = 255
            let originY = 150
            this.tips.y = originY
            let offectY = 15
            let time = 0.5;
            this._tween = cc.tween(this.tips)
                .to(time, { y: originY + offectY })
                .to(time, { y: originY })
                .union()
                .repeatForever()
                .start()
        }
        else {
            this.tips.opacity = 0
        }
        this.bg.source = this._resConfig.itemBaseIcon
        if (value.showPos) {
            this.pos.getComponent(GameSprite).source = this._resConfig.itemPosIcon
            this.pos.opacity = 255
        }
        else {
            this.pos.opacity = 0
        }

        let type = undefined
        let eventConfig: NewMagpieEventLO = undefined
        if (this._data.isEndBox) {
            type = ENewMagpieEventType_Activity_Enum.Chapter
            // this.tips.y = 110
        }
        else {
            // this.tips.y = 150
            if (this._data.eventId) {
                eventConfig = NewMagpieEventLO.get(this._data.eventId[1])
                type = eventConfig.type
            }
            else {
                this.baseItem.node.active = false
                this.typeIcon.node.opacity = 0
                this.itemShow.node.opacity = 0
                this.itemShowLight_1.node.active = false
                this.spineUse.node.active = false
                this.pos.x = 0
                this.nextLb.opacity = 0
                return
            }
        }

        let spineSource = undefined
        let playSpineName = undefined



        let nodeY = 40
        if (type == ENewMagpieEventType_Activity_Enum.Chapter) {
            let Data348: ActView348Info = ActivityModule.Ins.getData(this._data.actCode)
            if (Data348.curLayer.length == 1) {
                showEndLight = true
                // source = 'activity/ui/348/auto/ychd_img_csm'
                source = this._resConfig.nextIcon
            }
            else {
                source = undefined
                spineSource = 'activity/ui/348/spine/ui_migong_baoxiang_03';
                playSpineName = 'ui_migong_baoxiang_03'
            }
        }
        else if (type == ENewMagpieEventType_Activity_Enum.Box) {
            prop = true
            this.itemShowLight_1.node.active = true

            this.itemShow.source = 'activity/ui/348/auto/ychd_img_bx2'
            this.itemShowLight_1.source = 'activity/ui/348/spine/ui_migong_baoxiang_01'
            this.itemShowLight_1.play('ui_migong_baoxiang_01', true, true)

        }
        else if (type == ENewMagpieEventType_Activity_Enum.BigBox) {
            this.itemShowLight_1.node.active = true
            prop = true
            this.itemShow.source = 'activity/ui/348/auto/ychd_img_bx1'
            this.itemShowLight_1.source = 'activity/ui/348/spine/ui_migong_baoxiang_02'
            this.itemShowLight_1.play('ui_migong_baoxiang_02', true, true)
        }
        else if (type == ENewMagpieEventType_Activity_Enum.Shop) {
            // source = 'activity/ui/348/auto/ychd_img_shangdian'
            source = this._resConfig.itemShopIcon
            nodeY = 73
        }
        else if (type == ENewMagpieEventType_Activity_Enum.RandEvent) {
            source = 'activity/ui/348/auto/ychd_img_wenhao'
            nodeY = 73
        }
        else if (type == ENewMagpieEventType_Activity_Enum.Chose) {
            source = 'activity/ui/348/auto/ychd_img_cwdz'
            nodeY = 73
        }
        else if (type == ENewMagpieEventType_Activity_Enum.RandomBoxWithLimit) {
            // this.itemShowLight_1.node.active = true
            // this.itemShow.source = 'activity/ui/348/auto/ychd_img_bx1'
            // this.itemShowLight_1.source = 'activity/ui/348/spine/ui_migong_baoxiang_02'
            // this.itemShowLight_1.play('ui_migong_baoxiang_02', true, true)
            // source = 'activity/ui/348/auto/ychd_img_libao'
            source = this._resConfig.giftBag

            nodeY = 50

        }

        this.baseItem.node.active = prop
        this.typeIcon.node.y = nodeY


        if (prop) {
            this.itemShow.node.opacity = 255
            let rew = eventConfig.rewards[0]
            let propData: IEntityData = {
                type: rew[0],
                code: rew[1],
                num: rew[2],
            }
            this.baseItem.data = propData
        }
        else {
            this.itemShow.node.opacity = 0
        }




        if (source) {
            this.typeIcon.source = source
            this.typeIcon.node.opacity = 255
        }
        else {
            this.typeIcon.node.opacity = 0
        }

        //覆盖图片
        if (spineSource) {
            this.typeIcon.node.opacity = 0
            this.spineUse.node.active = true
            this.spineUse.source = spineSource;
            this.spineUse.play(playSpineName, true, true)
        }
        else {
            this.spineUse.node.active = false
        }

        if (showEndLight) {
            this.spineUse.source = 'activity/ui/348/spine/ui_migong_chuansongmen'
            this.spineUse.node.active = true;
            this.spineUse.play('ui_migong_chuansongmen', true, true)
            this.nextLb.opacity = 255
        }
        else {
            this.nextLb.opacity = 0
        }

        if (this.pos.opacity == 255) {
            this.baseItem.node.x = 20
            this.typeIcon.node.x = 20
        }
        else {
            this.baseItem.node.x = 0
            this.typeIcon.node.x = 0
        }


        this.checkNeedGray()

    }


    stopTween() {
        if (this._tween) {
            this._tween.stop();
            this._tween = undefined
        }
    }


    protected onEnable(): void {
        this.GrayEffect_1.enabled = false
        this.clickNode.on(cc.Node.EventType.TOUCH_END, this.clickFun, this)

    }

    protected onDisable(): void {
        this.clickNode.off(cc.Node.EventType.TOUCH_END, this.clickFun, this)
        this.stopTween()
        this.GrayEffect_1.enabled = false
        if (this.spineUse) {
            this.spineUse.node.active = false
            this.spineUse.setCompleteListener(null)
        }
    }



    clickFun() {
        if (this._data.clickCb) {
            this._data.clickCb(this._data, this.node)
        }
    }


    hideTips() {
        this.stopTween()
        this.tips.opacity = 0
    }


    checkNeedGray() {
        //满足要求的进来
        if (!this._data.isEndBox
            && !this._data.showPos
            && !this._data.showTips
            && this._data.eventId) {

            this.GrayEffect_1.enabled = true
            this.itemShowLight_1.node.active = false
            this.spineUse.node.active = false
        }
        else {
            if (this.GrayEffect_1.enabled) {
                this.GrayEffect_1.enabled = false
            }
        }
    }



    resetData() {
        this.stopTween()
        this.GrayEffect_1.enabled = false
        this.baseItem.node.active = false
        this.typeIcon.node.opacity = 0
        this.itemShow.node.opacity = 0
        this.itemShowLight_1.node.active = false
        this.spineUse.node.active = false
        this.nextLb.opacity = 0

        this.tips.opacity = 0
        this.pos.opacity = 0

        if (this.spineUse) {
            this.spineUse.node.active = false
            this.spineUse.setCompleteListener(null)
        }

        this._resConfig = undefined
    }

    public setResConfig(config: Act348ResConfig) {
        this._resConfig = config
    }

}
