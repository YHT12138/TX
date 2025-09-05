/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-08-09 14:09:29
 * @LastEditors: yf
 * @LastEditTime: 2023-08-17 14:14:09
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { AvatarLO } from "../../../config/AvatarLO";
import { HeroLO } from "../../../config/HeroLO";
import { VoidDungeonCreepLO } from "../../../config/VoidDungeonCreepLO";
import { VoidDungeonLO } from "../../../config/VoidDungeonLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { IChosenItemDataInfo } from "../../../core/view/interfaces/IChosenItemDataInfo";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SelectFilterItemDataComponent } from "../../bag/view/SelectFilterItemDataComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroDynamicModel } from "../HeroDynamicModel";
import { HeroModule } from "../HeroModule";
import { HeroVoidChallengeFormationView } from "./HeroVoidChallengeFormationView";
import { HeroVoidChallengeLevelItem, HeroVoidChallengeLevelItemData } from "./HeroVoidChallengeLevelPanelItem";

@RefClass
export class HeroVoidChallengeLevelPanel extends BasePanel {
    private _list_level: ScrollerListComponent<HeroVoidChallengeLevelItemData>;
    private _btn_last: CommonButtonComponent;
    private _btn_next: CommonButtonComponent;
    private _heroDynamicModel: HeroDynamicModel;
    private _lb_name: GameLabel;
    private _list_rewards: ScrollerListComponent<IChosenItemDataInfo>;
    private _btn_challenge: CommonButtonComponent;

    private _type: number
    private _maxUnPassId: number
    private _curIndex = 0
    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroVoid/heroVoidChallengeLevelPanel`
    }

    protected init(root: cc.Node): void {
        super.init(root)
        this._list_level = this.ResBase.getComponent("list_level", ScrollerListComponent);
        this._btn_last = this.ResBase.getComponent("btn_last", CommonButtonComponent);
        this._btn_next = this.ResBase.getComponent("btn_next", CommonButtonComponent);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._lb_name = this.ResBase.getComponent("lb_name", GameLabel);
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._btn_challenge = this.ResBase.getComponent("btn_challenge", CommonButtonComponent);

        this._list_level.setItemComponent(HeroVoidChallengeLevelItem)
        this._list_rewards.setItemComponent(SelectFilterItemDataComponent)
    }

    public initRunData(args?: any): void {
        if (args) {
            this._type = args.type
        }
    }

    public updateView(): void {
        let info = HeroModule.Ins.voidDungeonInfo
        if (info.info) {

            let canChoseHeros = info.info.heroesPool
            if (!canChoseHeros || canChoseHeros.length <= 0) {
                PopMgr.Ins.show(`可选队士数量为0`)
                this.close()
                return
            }

            this._updateLevelList()
            this._updateLevelInfo()
        } else {
            PopMgr.Ins.show(`获取数据失败`)
            this.close()
            return
        }
    }


    private _updateLevelList() {
        let config = VoidDungeonLO.store
        let arr: HeroVoidChallengeLevelItemData[] = []
        let creepsPoolConfig = VoidDungeonCreepLO.store
        let hasPass = HeroModule.Ins.voidDungeonInfo.info.dungeonRewardDt || (new Dictionary())
        let maxUnPass = -1
        config.foreach((key, e) => {
            if (e.type == this._type) {
                let creepsPool = JSON.parse(e.creepsPool)
                let creep = 0
                for (let i = 0; i < creepsPool.length; i++) {
                    if (creepsPool[i]) {
                        creep = creepsPool[i]
                        break
                    }
                }
                let creepHeroCode = creepsPoolConfig.getValue(creep)?.code || 0
                let passed = !!hasPass.getValue(e.id)
                if (!passed && maxUnPass < 0) {
                    maxUnPass = arr.length
                }
                arr.push({
                    index: arr.length,
                    id: e.id,
                    code: creepHeroCode,
                    selected: false,
                    rewards: e.rewards,
                    hasPass: passed,
                    canFight: false
                })
            }
        })


        this._maxUnPassId = -1
        if (maxUnPass >= 0) {
            let tempIndex = (Math.floor(maxUnPass / 5) + 1) * 5
            if (tempIndex > arr.length) {
                tempIndex = arr.length
            }
            arr.splice(tempIndex, arr.length - tempIndex)
            this._list_level.dataProvider = arr
            this._list_level.scrollToIndex(tempIndex - 5)
            this._curIndex = maxUnPass
            arr.forEach(e => {
                if (e.index == maxUnPass) {
                    e.canFight = true
                    this._maxUnPassId = e.id
                }
            })
        } else {
            //通关了
            this._list_level.dataProvider = arr
            this._list_level.scrollToIndex(arr.length - 1)
            this._curIndex = arr.length - 1
        }
        this._list_level.dataProvider[this._curIndex].selected = true
        this._list_level.updateItem(this._curIndex, this._list_level.dataProvider[this._curIndex])
    }


    private _updateLevelInfo() {
        let data = this._list_level.dataProvider[this._curIndex]
        if (data && data.code) {
            this._heroDynamicModel.code = data.code
            let config = HeroLO.get(data.code)
            this._lb_name.string = AvatarLO.get(config.avatarCode).name

            let rewards = JSON.parse(data.rewards) as number[][]
            let arr: IChosenItemDataInfo[] = []
            let hasPass = HeroModule.Ins.voidDungeonInfo.info.dungeonRewardDt || (new Dictionary())
            let passed = !!hasPass.getValue(data.id)

            rewards.forEach(e => {
                arr.push({
                    choseSource: "resources/ui/common/btn/common_btn_yilingqu.png",
                    vo: {
                        type: e[0],
                        code: e[1],
                        num: e[2],
                    },
                    setGrey: passed,
                    chosen: passed,
                })
            })

            this._list_rewards.dataProvider = arr

            this._btn_challenge.node.active = data.canFight
            if (passed) {
                UIUtils.setGrey(this._heroDynamicModel.node, true)
            } else {
                UIUtils.setGrey(this._heroDynamicModel.node, false)
            }
        } else {
            this._lb_name.string = "获取怪物code失败"
            this._btn_challenge.node.active = false
            this._list_rewards.dataProvider = []
        }

        this._btn_last.node.active = this._curIndex > 0
        this._btn_next.node.active = this._curIndex < this._list_level.dataProvider.length - 1


    }

    protected addEvents() {
        this._btn_challenge.addListener(BtnEventType.OnTouchTap, this._onBtnChallengeTap, this)
        this._btn_next.addListener(BtnEventType.OnTouchTap, this._onBtnNextTap, this)
        this._btn_last.addListener(BtnEventType.OnTouchTap, this._onBtnLastTap, this)

        this._list_level.addItemTouchEvent(this._onLevelItemTap, this)

    }
    protected removeEvents(): void {
        this._btn_challenge.removeListener(BtnEventType.OnTouchTap, this._onBtnChallengeTap, this)
        this._btn_next.removeListener(BtnEventType.OnTouchTap, this._onBtnNextTap, this)
        this._btn_last.removeListener(BtnEventType.OnTouchTap, this._onBtnLastTap, this)
    }


    private _onBtnLastTap() {
        if (this._curIndex > 0) {
            this._onLevelItemTap(undefined, this._curIndex - 1, this._list_level.dataProvider[this._curIndex - 1])
        }
    }

    private _onBtnNextTap() {
        if (this._curIndex < this._list_level.dataProvider.length - 1) {
            this._onLevelItemTap(undefined, this._curIndex + 1, this._list_level.dataProvider[this._curIndex + 1])
        }
    }


    private _onLevelItemTap(args: any, index: number, data: HeroVoidChallengeLevelItemData) {
        this._list_level.dataProvider.forEach((e, index) => {
            if (e.selected) {
                e.selected = false
                this._list_level.updateItem(index, e)
            }
        })

        this._curIndex = index
        data.selected = true
        this._list_level.updateItem(index, data)

        this._updateLevelInfo()

    }

    private _onBtnChallengeTap() {
        UIMgr.Ins.open(HeroVoidChallengeFormationView, UILayerType.View, {
            type: this._type,
            id: this._maxUnPassId,
        })
    }
}