/*
 * @Descripttion: 限时挑战活动界面
 * @version: 
 * @Author: yf
 * @Date: 2021-10-19 11:38:43
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:34:57
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { CreepLO } from "../../../config/CreepLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { IChosenItemDataInfo } from "../../../core/view/interfaces/IChosenItemDataInfo";
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { PositionType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { SelectFilterItemDataComponent } from "../../bag/view/SelectFilterItemDataComponent";
import { BattleModule } from "../../battle/BattleModule";
import { BattleModuleEventType } from "../../battle/types/BattleModuleEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonBattleChallengeViewData, CommonBattleChallengeView } from "../../common/view/CommonBattleChallengeView";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroDataComponent } from "../../hero/vos/HeroDataComponent";
import { ActivityModule } from "../ActivityModule"
import { ActivityBaseView } from "../base/ActivityBaseView"
import { ActivityModuleEventType } from "../types/ActivityModuleEventType"

@RefClass
export class ActView27 extends ActivityBaseView {
    private _list: ScrollerListComponent<IChosenItemDataInfo>;
    private _btn_next: CommonButtonComponent;
    private _btn_last: CommonButtonComponent;
    private _gp_hero: HeroDataComponent;
    private _gp_rewards: ListView;
    private _btn_fight: CommonButtonComponent;
    private _lb_time: cc.Label;
    private _btn_close: CommonButtonComponent;
    private _heroModel: HeroDynamicModel;
    private _img_passCur: GameSprite;

    private selectIndex = -1
    private pageIndex = 0
    private dataProvider: IChosenItemDataInfo[] = []
    private curCircleConfig = undefined
    private maxShowPageCount = 0

    private localCurrentId = 0
    private needSpecialChange = false
    private tween: cc.Tween
    private tween2: cc.Tween
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView27`
    }

    init(root: cc.Node) {
        super.init(root)
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._btn_next = this.ResBase.getComponent("btn_next", CommonButtonComponent);
        this._btn_last = this.ResBase.getComponent("btn_last", CommonButtonComponent);
        this._gp_hero = this.ResBase.getComponent("gp_hero", HeroDataComponent);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._btn_fight = this.ResBase.getComponent("btn_fight", CommonButtonComponent);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._heroModel = this.ResBase.getComponent("heroModel", HeroDynamicModel);
        this._img_passCur = this.ResBase.getComponent("img_passCur", GameSprite);

        this._list.setItemComponent(SelectFilterItemDataComponent)
    }

    initRunData() {
        this.selectIndex = -1
    }

    public updateView(params?: any) {
        super.updateView(params)

        let info = ActivityModule.Ins.getInfo(this.code)
        let data = ActivityModule.Ins.getData(this.code)

        if (!info || !data) {
            console.error("没有活动数据，code:", this.code)
            return
        }
        let curCycle = data.curCycle || 1
        let config = info.config
        for (let index in config[1]) {
            let item = config[1][index]
            if (item[0] == curCycle) {
                this.curCircleConfig = item[1]
            }
        }
        if (!this.curCircleConfig) {
            console.error("活动数据错误，code:", this.code)
            return
        }
        if (this.selectIndex == -1) {
            this.selectIndex = (data.currentId % 5 == 0) ? 4 : (data.currentId % 5 - 1)
            this.pageIndex = Math.floor((data.currentId - 1) / 5)
        }
        this.maxShowPageCount = Math.ceil(data.currentId / 10) * 2
        this.decorateTimer(this._lb_time)
        this.updateHeroAndRewards()
        this.updateTopTabbar()
    }

    updateHeroAndRewards() {
        let index = this.pageIndex * 5 + this.selectIndex
        let data = ActivityModule.Ins.getData(this.code)
        let info = ActivityModule.Ins.getInfo(this.code)
        let rewardConfig = this.curCircleConfig[index][3];

        let arr = GeneralConfig.convertRewardList(rewardConfig)
        this._gp_rewards.dataProvider = arr

        let creeps = this.curCircleConfig[index][2];
        let creep = creeps[0][0]
        creeps.forEach((e: any) => {
            e[1] && (creep = e[0])
        })
        let creepConfig = CreepLO.get(creep)
        let heroId = creepConfig.heroId
        this._gp_hero.data = {
            vo: { code: heroId }
        }
        UIUtils.setGrey(this._btn_fight.node, (index + 1) != data.currentId)
        if ((index + 1) < data.currentId) {
            UIUtils.setGrey(this._heroModel.node, true)
            this._heroModel.isFreeze = true
        } else {
            UIUtils.setGrey(this._heroModel.node, false)
            this._heroModel.isFreeze = false

        }
        this._img_passCur.node.active = (index + 1) < data.currentId

    }


    public updateTopTabbar() {
        this.dataProvider = [];
        let info = ActivityModule.Ins.getInfo(this.code)
        let data = ActivityModule.Ins.getData(this.code)
        let beginId = this.pageIndex * 5 + 1
        let endId = this.pageIndex * 5 + 5
        for (let index in this.curCircleConfig) {
            let itemConfig = this.curCircleConfig[index]
            let id = itemConfig[0]
            if (id < beginId || id > endId)
                continue
            let itemData: IChosenItemDataInfo = {
                text: `${id}`,
                vo: {
                    type: EEntityType_Common_Enum.EEntityTypeHero,
                    code: 0
                },
                iconSource: "",
                choseSource: "ui/common/border/common_img_touxiangkuangxz.png",
                chosen: false
            }
            let creeps = itemConfig[2];
            let creep = creeps[0][0]
            creeps.forEach((e: any) => {
                e[1] && (creep = e[0])
            })
            let creepConfig = CreepLO.get(creep)
            itemData.vo.code = creepConfig.heroId

            if (data.currentId > itemConfig[0] || data.passed) {
                itemData.iconSource = "activity/ui/27/yxtz_img_yitongguan.png"
            }
            this.dataProvider.push(itemData)
        }

        this.dataProvider[this.selectIndex].chosen = true;

        this._list.dataProvider = this.dataProvider

        this._btn_next.node.active = this.pageIndex != this.maxShowPageCount - 1
        this._btn_last.node.active = this.pageIndex != 0

        this.localCurrentId = data.currentId
    }

    private onItemTap(args: any, index: number, data: any) {
        this.dataProvider[this.selectIndex].chosen = false
        this._list.updateItem(this.selectIndex, this.dataProvider[this.selectIndex])
        this.selectIndex = index
        this.dataProvider[this.selectIndex].chosen = true
        this._list.updateItem(this.selectIndex, this.dataProvider[this.selectIndex])
        this.updateHeroAndRewards()
    }

    private pageUp() {
        if (this.pageIndex < this.maxShowPageCount - 1) {
            this.pageIndex++
            this.updateView()
        }
    }
    private pageDown() {
        if (this.pageIndex > 0) {
            this.pageIndex--
            this.updateView()
        }
    }

    private fight() {
        let index = this.pageIndex * 5 + this.selectIndex
        let data = ActivityModule.Ins.getData(this.code)
        if (index + 1 > data.currentId) {
            PopMgr.Ins.show(i18n("请先通关前置关卡"))
            return
        }
        let rewardConfig = this.curCircleConfig[index][3];

        let creeps = this.curCircleConfig[index][2]
        let commonBattleChallengeViewData: CommonBattleChallengeViewData = {
            rewards: rewardConfig,
            enemy: {
                positionType: PositionType_Battle_Enum.Normal,
                type: EEntityType_Common_Enum.EEntityTypeCreep,
                creeps: creeps,
                fightCap: this.curCircleConfig[index][5] || 0
            },
            showRewardNum: true,
            onFightCB: () => {
                ActivityModule.Ins.doCommonOperation({
                    code: this.code,
                });
            },
        }
        UIMgr.Ins.open(CommonBattleChallengeView, UILayerType.View, commonBattleChallengeViewData)

    }

    public onDataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            let newId = this.data && this.data.currentId
            if (newId > this.localCurrentId) {
                //战斗完特别表现
                this.needSpecialChange = true
            } else {
                this.selectIndex = -1
                this.updateView()
            }
        }
    }

    public onFightEnd() {
        if (this.needSpecialChange) {
            if (!this.tween) {
                this._btn_fight.blockClickEvent = true
                UIUtils.setGrey(this._heroModel.node, true)
                this.tween = cc.tween<cc.Node>(this._heroModel.node).to(1, { x: -360 - 200, opacity: 0 }).call(() => {
                    this._btn_fight.blockClickEvent = false
                    this.selectIndex = -1
                    this.updateView()
                    this._heroModel.node.x = 360 + 200
                }).to(1, { x: 0, opacity: 255 })
                this.tween2 = cc.tween<cc.Node>(this._img_passCur.node).to(1, { x: -360 - 200, opacity: 0 }).call(() => {
                    this._img_passCur.node.active = false
                    this._img_passCur.node.x = 0
                    this._img_passCur.node.opacity = 255
                })
            }
            this._img_passCur.node.active = true
            this.tween.start()
            this.tween2.start()
        }
    }

    addEvents() {
        super.addEvents()
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this.onFightEnd, this)

        this._list.addItemTouchEvent(this.onItemTap, this)

        this._btn_fight.addListener(BtnEventType.OnTouchTap, this.fight, this)
        this._btn_next.addListener(BtnEventType.OnTouchTap, this.pageUp, this)
        this._btn_last.addListener(BtnEventType.OnTouchTap, this.pageDown, this)
    }

    removeEvents() {
        super.removeEvents()
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this.onFightEnd, this)

        this._list.removeItemTouchEvent(this.onItemTap, this)

        this._btn_fight.removeListener(BtnEventType.OnTouchTap, this.fight, this)
        this._btn_next.removeListener(BtnEventType.OnTouchTap, this.pageUp, this)
        this._btn_last.removeListener(BtnEventType.OnTouchTap, this.pageDown, this)

        this.tween = undefined
        this.tween2 = undefined
    }


}