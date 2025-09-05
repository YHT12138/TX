/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-12-14 14:42:07
 * @LastEditors: yf
 * @LastEditTime: 2022-12-19 20:36:20
 */

import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { CommonRewardPreviewView } from "../../../common/entites/view/CommonRewardPreviewView";
import { ICommonRewardData } from "../../../common/entites/view/ICommonRewardData";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView346TaskPanel } from "./ActView346TaskPanel";


type actview346Config = {
    bgSource: string,

    itemBlackIcon: string,
    itemLightIcon: string,

    boxCloseIcon: string
    boxOpenIcon: string

    boxCanGetSpine: string
    boxCanGetSpineAni: string

    bigBoxCloseIcon: string
    bigBoxOpenIcon: string
}

const useConfig: { [key: number]: actview346Config } = {
    [2346]: {
        bgSource: 'activity/ui/346/ly_img_pintubg',
        itemBlackIcon: 'activity/ui/346/auto2/ly_img_pintua',
        itemLightIcon: 'activity/ui/346/auto2/ly_img_pintul',
        boxCloseIcon: 'activity/ui/346/auto/ly_icon_xiaobaoxiang1',
        boxCanGetSpine: 'activity/ui/346/effect/ui_xiangziNew/ui_xiangzi',
        boxCanGetSpineAni: 'ui_xiangzi',
        boxOpenIcon: 'activity/ui/346/auto/ly_icon_xiaobaoxiang2',
        bigBoxCloseIcon: 'activity/ui/346/auto/ly_icon_dabaoxiang1',
        bigBoxOpenIcon: 'activity/ui/346/auto/ly_icon_dabaoxiang2'
    },



    [3346]: {
        bgSource: 'activity/ui/346/xrms_img_pintubg',
        itemBlackIcon: 'activity/ui/346/auto2/xrms_img_apintu',
        itemLightIcon: 'activity/ui/346/auto2/xrms_img_pintu',

        boxCloseIcon: 'activity/ui/346/auto/xrms_icon_xiaobaoxiang1',
        boxCanGetSpine: 'activity/ui/346/effect/ui_xiangziNew/ui_xiangzi',
        boxCanGetSpineAni: 'ui_xiangzi',
        boxOpenIcon: 'activity/ui/346/auto/xrms_icon_xiaobaoxiang2',


        bigBoxCloseIcon: 'activity/ui/346/auto/xrms_icon_dabaoxiang1',
        bigBoxOpenIcon: 'activity/ui/346/auto/xrms_icon_dabaoxiang2'
    },

    [346]: {
        bgSource: 'activity/ui/346/sdj_img_pintubg',
        itemBlackIcon: 'activity/ui/346/auto2/sdj_img_pintu',
        itemLightIcon: 'activity/ui/346/auto2/sdj_img_pintul',

        boxCloseIcon: 'activity/ui/346/auto/sdj_icon_libao1',
        boxOpenIcon: 'activity/ui/346/auto/sdj_icon_libao2',
        boxCanGetSpine: 'activity/ui/346/effect/ui_xiangzi/ui_xiangzi',
        boxCanGetSpineAni: 'ui_xiangzi',
        bigBoxCloseIcon: 'activity/ui/346/auto/sdj_icon_sdbx1',
        bigBoxOpenIcon: 'activity/ui/346/auto/sdj_icon_sdbx2'


    }



}


@RefClass
export class ActView346 extends ActivityBaseView {
    private _gp_tasks: cc.Node;
    private _gp_boxs: cc.Node;
    private _img_viewBg: GameSprite;
    private _btn_help: CommonButtonComponent;
    private _lb_time: GameLabel;
    private _btn_bigBox: GameButton;
    private _img_bigBox: GameSprite;
    private _node_effectBigBox: GameSpine;
    private _ViewBg: GameSprite;

    private _taskArr = []
    private _boxArr = []
    private _bigRewardStatus = REWARD_STATUS.UNAVAILABLE
    private _bigBoxTween: cc.Tween
    private _originY: number

    private _useConfg: actview346Config = undefined

    init(root: cc.Node) {
        super.init(root)

        this._gp_tasks = this.ResBase.getNode("gp_tasks");
        this._gp_boxs = this.ResBase.getNode("gp_boxs");
        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._btn_bigBox = this.ResBase.getComponent("btn_bigBox", GameButton);
        this._img_bigBox = this.ResBase.getComponent("img_bigBox", GameSprite);
        this._node_effectBigBox = this.ResBase.getComponent("node_effectBigBox", GameSpine);
        this._ViewBg = this.ResBase.getComponent("ViewBg", GameSprite);

        this._originY = this._btn_bigBox.node.y
    }

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/346/ActView346'
    }


    addEvents() {
        super.addEvents()
        this._btn_bigBox.addListener(BtnEventType.OnTouchTap, this._onBtnBigboxTap, this)
        this._btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        this._gp_tasks.children.forEach(c => {
            c.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this._onTaskTap, this)
        })
        this._gp_boxs.children.forEach(c => {
            c.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this._onBoxTap, this)
        })
    }

    removeEvents() {
        super.removeEvents()
        this._btn_bigBox.removeListener(BtnEventType.OnTouchTap, this._onBtnBigboxTap, this)
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        this._gp_tasks.children.forEach(c => {
            c.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this._onTaskTap, this)
        })
        this._gp_boxs.children.forEach(c => {
            c.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this._onBoxTap, this)
        })
    }

    // 双旦赐福, code = 346
    // [任务,宝箱奖励，终极大奖]
    // 任务:[[code, target, enum.TaskSubType, desc, 奖励, jumpCode]]
    // 宝箱奖励: [[code, 奖励, 条件列表]]
    // 终极大奖: [[type,code,num]]
    public updateView(args?: any): void {
        super.updateView(args)

        this._useConfg = useConfig[this.code] ?? useConfig[346]

        this.decorateTimer(this._lb_time)
        this.decorateTitleImg(this._img_viewBg)

        this._updateTasks()
        this._updateBoxs()
        this._updateBigReward()

        this._ViewBg.source = this._useConfg.bgSource
    }


    private _updateTasks() {
        let info = this.info
        let data = this.data
        if (!info || !data) return
        let config = info.config

        let tasksData = data.tasks || []

        let tasksConfig = config[0]
        this._taskArr = []

        tasksConfig.forEach((e: any, index: number) => {
            let code = e[0]
            let target = e[1][0]
            let taskSubType = e[2]
            let desc = e[3]
            let rewards = e[4]
            let jumpCode = e[5]
            let key = 0
            let status = REWARD_STATUS.UNAVAILABLE

            for (let index in tasksData) {
                let item = tasksData[index]
                if (item.code == code) {
                    key = item.key
                    if (key >= target) {
                        status = REWARD_STATUS.AVAILABLE
                    }
                    if (item.gReward) {
                        status = REWARD_STATUS.RECEIVED
                    }
                }
            }
            this._taskArr.push({
                actCode: this.code,
                key: key,
                max: target,
                code: code,
                desc: desc,
                status: status,
                jumpCode: jumpCode,
                rewards: rewards,
            })
        })

        let allReceice = true
        this._gp_tasks.children.forEach((c, index) => {
            if (this._taskArr[index]) {
                let d = this._taskArr[index]
                let img_bg = c.children[0]
                let lb_id = c.children[1]
                let lb_desc = c.children[2]
                let spine = c.children[3]

                switch (d.status) {
                    case REWARD_STATUS.UNAVAILABLE:

                        img_bg.getComponent(GameSprite).source = `${this._useConfg.itemBlackIcon}${index + 1}`



                        spine.getComponent(GameSpine).source = ``
                        allReceice = false
                        break
                    case REWARD_STATUS.AVAILABLE:

                        img_bg.getComponent(GameSprite).source = `${this._useConfg.itemLightIcon}${index + 1}`




                        spine.getComponent(GameSpine).source = `activity/ui/346/effect/ui_pingtu_fangkuai/ui_pingtu_fangkuai`
                        spine.getComponent(GameSpine).play("ui_pingtu_fangkuai", true, true)
                        allReceice = false
                        break
                    case REWARD_STATUS.RECEIVED:
                        img_bg.getComponent(GameSprite).source = `${this._useConfg.itemLightIcon}${index + 1}`



                        spine.getComponent(GameSpine).source = ``
                        break
                }
                lb_id.getComponent(GameLabel).string = (index + 1) + ""
                lb_desc.getComponent(GameLabel).string = d.desc || ""
            }
        })
        if (allReceice) {
            this._gp_tasks.children.forEach((c, index) => {
                let lb_id = c.children[1]
                let lb_desc = c.children[2]
                lb_id.getComponent(GameLabel).string = ""
                lb_desc.getComponent(GameLabel).string = ""
            })
        }
    }


    // 宝箱奖励: [[code, 奖励, 条件列表]]
    private _updateBoxs() {
        let info = this.info
        let data = this.data
        if (!info) return
        let config = info.config

        let gRewards = data.gRewards || {}

        let boxsConfig = config[1]
        this._boxArr = []

        boxsConfig.forEach((e: any, index: number) => {
            let code = e[0]
            let rewards = e[1]
            let conditions: number[] = e[2]

            let status = REWARD_STATUS.UNAVAILABLE

            let allDone = true
            conditions.forEach(condition => {
                this._taskArr.forEach(e => {
                    if (e.code == condition && e.status == REWARD_STATUS.UNAVAILABLE) {
                        allDone = false
                    }
                })
            })
            if (allDone) status = REWARD_STATUS.AVAILABLE

            if (gRewards[code - 1]) {
                status = REWARD_STATUS.RECEIVED
            }
            this._boxArr.push({
                actCode: this.code,
                code: code,
                rewards: rewards,
                status: status
            })
        })

        this._gp_boxs.children.forEach((c, index) => {
            let d = this._boxArr[index]
            if (d) {
                let img_box = c.children[1]
                let spine = c.children[2]
                switch (d.status) {
                    case REWARD_STATUS.UNAVAILABLE:


                        img_box.getComponent(GameSprite).source = this._useConfg.boxCloseIcon


                        spine.getComponent(GameSpine).source = ``
                        break
                    case REWARD_STATUS.AVAILABLE:
                        img_box.getComponent(GameSprite).source = ``

                        spine.getComponent(GameSpine).source = this._useConfg.boxCanGetSpine
                        spine.getComponent(GameSpine).play(this._useConfg.boxCanGetSpineAni, true, true)







                        break
                    case REWARD_STATUS.RECEIVED:

                        img_box.getComponent(GameSprite).source = this._useConfg.boxOpenIcon



                        spine.getComponent(GameSpine).source = ``
                        break
                }

            }
        })
    }

    private _updateBigReward() {
        if (this._bigBoxTween) {
            this._bigBoxTween.stop()
            this._bigBoxTween = undefined
        }
        this._bigRewardStatus = REWARD_STATUS.UNAVAILABLE
        let allReceice = true
        this._boxArr.forEach(e => {
            if (e.status != REWARD_STATUS.RECEIVED)
                allReceice = false
        })

        if (allReceice) {
            this._bigRewardStatus = REWARD_STATUS.AVAILABLE
        }
        let data = this.data
        if (data && data.bigReward) {
            this._bigRewardStatus = REWARD_STATUS.RECEIVED
        }
        switch (this._bigRewardStatus) {
            case REWARD_STATUS.UNAVAILABLE:

                this._img_bigBox.source = this._useConfg.bigBoxCloseIcon

                this._node_effectBigBox.source = ``
                break
            case REWARD_STATUS.AVAILABLE:
                this._img_bigBox.source = this._useConfg.bigBoxCloseIcon




                this._node_effectBigBox.source = `activity/ui/7087/spine/ui_yukaxingguang_1/ui_yukaxingguang_1`
                this._node_effectBigBox.play("ui_yukaxingguang_1", true, true)


                let time = 0.5;
                let offectY = 15;
                this._bigBoxTween = cc
                    .tween<cc.Node>(this._btn_bigBox.node)
                    .to(time, { y: this._originY + offectY })
                    .to(time, { y: this._originY })
                    .union()
                    .repeatForever();
                this._bigBoxTween.start();

                break
            case REWARD_STATUS.RECEIVED:
                this._img_bigBox.source = this._useConfg.bigBoxOpenIcon



                this._node_effectBigBox.source = ``
                break
        }
    }

    private _onBtnHelpTap() {
        let worldPos = this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0))
        ActivityModule.Ins.showHelp(this.code, worldPos)
    }

    private _onBtnBigboxTap() {
        switch (this._bigRewardStatus) {
            case REWARD_STATUS.UNAVAILABLE:
                let info = this.info
                let data = this.data
                if (!info || !data) return
                let config = info.config
                let list = GeneralConfig.convertRewardListToList(config[2])
                let entityList = EntityDataLoader.Ins.getRewardList(list);
                let viewVo: ICommonRewardData = {
                    entityList: entityList,
                };
                UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, viewVo);
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: this.code,
                    jsonArgs: JSON.stringify({
                        type: 2
                    })
                })

                this._node_effectBigBox.source = `activity/ui/346/effect/ui_shuangdankaixiang_1/ui_shuangdankaixiang_1`
                this._node_effectBigBox.play("ui_shuangdankaixiang_1", false, true)
                this._node_effectBigBox.setCompleteListener(() => {
                    this._node_effectBigBox.source = ``
                    this._node_effectBigBox.setCompleteListener(undefined)
                })
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
        }
    }

    private _onTaskTap(source: any, args: any[]) {
        let event: cc.Event.EventTouch = args[0]
        let target = event.currentTarget
        let uuid = target.uuid
        let index = this._gp_tasks.children.findIndex(e => {
            return e.uuid == uuid
        })
        if (index >= 0) {
            let data = this._taskArr[index]
            switch (data.status) {
                case REWARD_STATUS.UNAVAILABLE:
                case REWARD_STATUS.AVAILABLE:
                    UIMgr.Ins.open(ActView346TaskPanel, UILayerType.View, data)

                    break
                case REWARD_STATUS.RECEIVED:
                    PopMgr.Ins.show(i18n`已领取`)
                    break
            }
        } else {
            PopMgr.Ins.show(i18n`找不到对应目标的数据`)
        }
    }

    private _onBoxTap(source: any, args: any[]) {
        let event: cc.Event.EventTouch = args[0]
        let target = event.currentTarget
        let uuid = target.uuid
        let index = this._gp_boxs.children.findIndex(e => {
            return e.uuid == uuid
        })
        if (index >= 0) {
            let data = this._boxArr[index]

            switch (data.status) {
                case REWARD_STATUS.UNAVAILABLE:
                    let list = GeneralConfig.convertRewardListToList(data.rewards)
                    let entityList = EntityDataLoader.Ins.getRewardList(list);
                    let viewVo: ICommonRewardData = {
                        entityList: entityList,
                    };
                    UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, viewVo);
                    break
                case REWARD_STATUS.AVAILABLE:
                    let c2s = {
                        code: this.code,
                        jsonArgs: JSON.stringify({
                            type: 1,
                            code: data.code
                        })
                    }
                    ActivityModule.Ins.getCommonReward(c2s, c2s)

                    let index = data.code - 1
                    let img_box = this._gp_boxs.children[index].children[1]
                    let spine = this._gp_boxs.children[index].children[2].getComponent(GameSpine)

                    img_box.getComponent(GameSprite).source=this._useConfg.boxOpenIcon



                    spine.source = `activity/ui/346/effect/ui_kaixiang/ui_kaixiang`
                    spine.play("ui_kaixiang", false, true)
                    spine.setCompleteListener(() => {
                        spine.source = ``
                    })
                    break
                case REWARD_STATUS.RECEIVED:
                    PopMgr.Ins.show(i18n`已领取`)
                    break
            }
        } else {
            PopMgr.Ins.show(i18n`找不到对应目标的数据`)
        }
    }

}

