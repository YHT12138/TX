import { BaseComponent } from "../../extension/components/BaseComponent";
import { BaseItem } from "../../component/ui/item/BaseItem";
import { RuneLO } from "../../config/RuneLO";
import { RuneUnlockLO } from "../../config/RuneUnlockLO";
import { HERO_RUNE_LEVEL } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GrayEffect } from "../../extension/components/GrayEffect";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { Rune_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { BattleFormationRuneSelectView, IBattleFormationRuneSelectViewData } from "../battleFormation/views/BattleFormationRuneSelectView";
import { HangUpModule } from "../hangup/HangUpModule";
import { HeroModule } from "../hero/HeroModule";
import { IHeroRuneDetailViewData, RuneDetailView } from "./RuneDetailView";
import { RuneModule } from "./RuneModule";
import { RuneSelectView, RuneSelectViewData } from "./RuneSelectView";
import { RuneModuleEventType } from "./types/RuneModuleEventType";
import { GameSpine } from "../../extension/game/GameSpine";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroRuneDataLoader } from "../common/entites/loader/HeroRuneDataLoader";
import { GameLabel } from "../../extension/game/GameLabel";



const { ccclass, property } = cc._decorator;


export interface RuneBaseItemCompData {
    runeData: Rune_GameDef_S2C;
    pos: number;
    heroUuid: string;
    isMyself: boolean;
    /**队伍id，多队伍英雄培养用 */
    teamId?: number;
}

@ccclass
export class RuneBaseItemComp extends BaseComponent {


    @property(GameSprite)
    runeIcon: GameSprite = undefined

    @property(GameSpine)
    runeEffect?: GameSpine = undefined


    @property(GameButton)
    emptyButton: GameButton = undefined

    @property(GameSprite)
    emptyIcon: GameSprite = undefined


    @property(cc.Node)
    choose: cc.Node = undefined



    @property(cc.Label)
    runeLevel: cc.Label = undefined


    @property(cc.Node)
    addIcon: cc.Node = undefined


    @property(cc.Node)
    lockIcon: cc.Node = undefined

    @property(cc.Node)
    lockIcon2: cc.Node = undefined


    @property(cc.Label)
    lockLb: cc.Label = undefined


    @property(cc.Node)
    redPoint: cc.Node = undefined


    @property(GrayEffect)
    nodeGray: GrayEffect = undefined

    private _data: RuneBaseItemCompData = null
    get data() {
        return this._data
    }
    set data(value: RuneBaseItemCompData) {

        this._data = value
        this.updateItem()

    }


    updateItem() {
        this.lockIcon2.active = false;
        // this.choose.opacity = 0
        let data = this._data.runeData;
        this.redPoint.active = false
        this.nodeGray.enabled = false
        if (data) {
            this.emptyButton.node.active = false
            this.runeIcon.node.active = true;
            // this.choose_btn.node.active = true
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, data.code) as HeroRuneDataLoader;
            this.runeIcon.source = loader.icon;
            this.runeLevel.node.active = false;
            if (this.runeEffect) {
                if (loader.effectSource) {
                    this.runeEffect.node.active = true;
                    this.runeEffect.source = loader.effectSource;
                    this.runeEffect.play(loader.effectAnim, true, false);
                    // 特效里包含了等级文本
                    this.runeLevel.node.active = false;
                } else {
                    this.runeEffect.node.active = false;
                }
            }
            this.runeLevel.string = HERO_RUNE_LEVEL[loader.level]
            this.addIcon.opacity = 0
            this.lockIcon.opacity = 0
        }
        else {
            //空
            this.emptyButton.node.active = true
            this.runeIcon.node.active = false;
            if (this.runeEffect) {
                this.runeEffect.node.active = false;
            }
            // this.choose_btn.node.active = false
            this.runeLevel.node.active = false
            this.emptyIcon.source = this.getEmptyIcon()
            this.lockIcon2.getComponent(GameSprite).source = this.getEmptyIcon()
            this.addIcon.opacity = 255
            this.updateLockAndAddIcon()
        }
        // this.lockIcon.opacity=0

    }
    updateRedPoint() {
        this.redPoint.active = this._data.isMyself && !this._data.teamId && RuneModule.Ins.checkOneRuneBaseItemHaveRedpoint(this._data.pos)
    }

    updateLockAndAddIcon() {
        if (!this._data.isMyself) {
            // 不是看自己的，直接压灰
            this.lockLb.string = ''
            this.lockIcon.opacity = 255
            this.nodeGray.enabled = true
            return;
        }

        let pos = this._data.pos;
        let a = RuneUnlockLO.get(pos);
        let lockNum = (a.condition)

        // //如果锁住就隐藏addicon
        // this.lockIcon.opacity = 0
        let b = HangUpModule.Ins.challengeInfo
        let curNum = b.sectionId

        //代表通关，不处理，隐藏就好
        if (curNum > lockNum) {
            this.lockIcon.opacity = 0
            this.updateRedPoint()
            return
        }

        this.addIcon.opacity = 0
        this.lockIcon.opacity = 255
        this.lockIcon2.opacity = 255
        let min = 99999999999

        //离当前最近的解锁是
        RuneUnlockLO.store.foreach((key, value, index) => {
            let level = value.condition;
            if (level >= curNum) {
                //未解锁里面找最小的那个
                if (level < min) {
                    min = level
                }
            }
        })
        if (lockNum == min) {
            // this.lockIcon.opacity = 0
            this.lockIcon2.active = true;
            this.lockIcon2.getChildByName("lockNum").getComponent(GameLabel).string = String(lockNum) + i18n('关')
            this.lockLb.string = ''
            // return
        }
        if (lockNum > min) {
            this.lockLb.string = ''
            //灰置
            // this.nodeGray.enabled = true
            return
        }
        // this.lockIcon.getChildByName("bg").active = true;
        this.lockLb.string = String(lockNum) + i18n('关')
    }





    onEnable() {
        this.emptyButton.addListener(BtnEventType.OnTouchTap, this.openChooseRuneView, this)
        this.node.on(cc.Node.EventType.TOUCH_END, this.onNodeClick, this)

    }

    onDisable() {
        this.emptyButton.removeListener(BtnEventType.OnTouchTap, this.openChooseRuneView, this)
        this.node.off(cc.Node.EventType.TOUCH_END, this.onNodeClick, this)

    }

    //点击，用于处理选中框
    onNodeClick() {

        if (this.lockIcon.opacity == 255) {
            return
        }

        // PopMgr.Ins.show(this._data.pos)
        //被点击的设置自己的选中状态
        if (this._data && this._data.runeData) {
            this.choose.opacity = 255
        }
        else {
            this.choose.opacity = 0
        }
        RuneModule.Ins.dispatchEvent(RuneModuleEventType.chooseRuneEvent, this._data)

    }

    /**设置选中框透明度 */
    setChooseType(value: number) {
        this.choose.opacity = value
    }


    //空按钮相应
    openChooseRuneView() {
        if (!this._data.isMyself) {
            return;
        }

        if (this.lockIcon.opacity == 255) {
            let pos = this._data.pos;
            let a = RuneUnlockLO.get(pos);
            let lockNum = (a.condition)
            PopMgr.Ins.show(i18n`通关第${lockNum}关解锁`)
            return
        }

        if (this.data.teamId) {
            let param: IBattleFormationRuneSelectViewData = {
                runeData: this._data.runeData,
                pos: this._data.pos,
                heroUuid: this.data.heroUuid,
                teamId: this.data.teamId
            }
            UIMgr.Ins.open(BattleFormationRuneSelectView, UILayerType.View, param);
        } else {
            let data: RuneSelectViewData = {
                runeData: this._data.runeData,
                pos: this._data.pos,
                heroUUid: this.data.heroUuid
            }
            UIMgr.Ins.open(RuneSelectView, UILayerType.View, data)
        }
    }


    getEmptyIcon() {
        let pos = this.data.pos
        if (pos < 10) {
            return 'rune/ui/fuwen_img_fwklan'
        }
        else if (pos < 19) {
            return 'rune/ui/fuwen_img_fwkhong'
        }
        else {
            return 'rune/ui/fuwen_img_fwklv'
        }
    }



}