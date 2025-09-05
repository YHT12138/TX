import { BaseComponent } from "../../extension/components/BaseComponent";
import { BaseItem } from "../../component/ui/item/BaseItem";
import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { HeroStarHandbookLO } from "../../config/HeroStarHandbookLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { List } from "../../extension/basecore/List";
import { BlackEffect } from "../../extension/components/BlackEffect";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { HeroProxy } from "../../proxy/proxy/HeroProxy";
import { IEntityData } from "../common/entites/base/IEntityData";
import { RewardList } from "../common/entites/base/RewardList";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonRewardPreviewView } from "../common/entites/view/CommonRewardPreviewView";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { HeroArtifactEventType } from "../hero_artifact/types/HeroArtifactEventType";
import { HeroDermaModule } from "../hero_derma/HeroDermaModule";
import { HeroDermaModuleEventType } from "../hero_derma/types/HeroDermaModuleEventType";
import { MagicalModule } from "../magical/MagicalModule";
import { MagicalModuleEventType } from "../magical/types/MagicalModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { HandBookScoreRewardView } from "./HandBookScoreRewardView";


const { ccclass, property } = cc._decorator;
export interface handBookUpPartData {
    haveWillNum: number
    allWillNum: number
    text: string
}



@ccclass
export default class HandBookUpPartComponent extends cc.Component {



    @property(cc.Label)
    allProgressNum: cc.Label = null;



    @property(GameButton)
    btnGet: GameButton = null

    @property(GameButton)
    btnReview: GameButton = null



    @property(cc.Label)
    lbTips: cc.Label = null


    @property(BlackEffect)
    btnBlackEffect: BlackEffect = null

    @property(commonProgressBar)
    progressComp: commonProgressBar = null



    @property(cc.Label)
    hero_have_lb: cc.Label = null;

    @property(cc.Node)
    hero_have_bg: cc.Node = null;



    private _data: handBookUpPartData = null

    private _idLevel: number = null

    private _needNum: number = null

    set data(value: handBookUpPartData) {
        if (!value) return
        this._data = value;

        this.hero_have_bg.width = 432 * Math.min((this._data.haveWillNum / this._data.allWillNum), 1);

        this.hero_have_lb.string = i18n`${this._data.text}收集:  ${this._data.haveWillNum}/${this._data.allWillNum}`;


    }

    /**更新奖励部分信息 */
    updateReward() {
        //更新已经有的微星
        let commonInfo = HeroModule.Ins.getCommonInfo()
        let haveAllSatr = commonInfo.starExp;
        // this.haveStarNum.string = haveAllSatr as unknown as string
        //更新奖励进度
        let right = 0
        let rewardData = null

        let rewardlist = HeroStarHandbookLO.store;
        let starTargeted = commonInfo?.starTargeted ? commonInfo?.starTargeted : new List<number>()

        //领取的最大档位的id
        let lastId = 0
        starTargeted.forEach((value, index) => {
            if (value > lastId) {
                lastId = value
            }
        })
        //领取过的积分都减掉  
        haveAllSatr -= lastId

        let lastIndex = -1
        let allStarNum = 0
        rewardlist.foreach((key, value, index) => {
            //key是档次，value里面有道具
            //说明已经找到了当前领取的最大索引
            if (key > allStarNum) {
                allStarNum = key
            }


            if (lastIndex >= 0) return
            if (key == lastId) {
                lastIndex = index
            }
        })

        //this.allStarNum.string = '/' + allStarNum

        if (lastIndex >= 0) {
            ///说明找到了
            let nextValue = rewardlist.getValueByIndex(lastIndex + 1);
            if (nextValue) {
                right = nextValue.id - lastId;
                rewardData = nextValue.reward
                this._idLevel = nextValue.id
            }
            else {
                //没有下一档次了
                right = 10
                this._idLevel = lastId
                let lastValue = rewardlist.getValueByIndex(lastIndex);
                rewardData = lastValue.reward
            }
        }
        else {
            //没有找到 说明lastId没有更新，没有领取过任何奖励
            let firstValue = rewardlist.getValueByIndex(0)
            right = firstValue.id - 0
            rewardData = firstValue.reward
            this._idLevel = firstValue.id
        }


        // this.haveProgressNum.string = String(haveAllSatr)
        this.allProgressNum.string = i18n`${haveAllSatr}/${right}`;
        this._needNum = right
        this.progressComp.maxValue = right
        // this.progress.progress = haveAllSatr / right;
        this.progressComp.curValue = haveAllSatr
        //来一波手动红点,并且当前未领取过

        let curProgress = haveAllSatr / right
        if (curProgress >= 1 && !starTargeted.contains(this._idLevel)) {
            NoticeMgr.Ins.addNoticeImg(this.btnGet.node)
            this.lbTips.node.active = false

            this.btnBlackEffect.enabled = false
        }
        else {
            NoticeMgr.Ins.removeNoticeImg(this.btnGet.node)
            this.lbTips.node.active = curProgress < 1
            let num = right - haveAllSatr
            this.btnBlackEffect.enabled = true

            this.lbTips.string = i18n`还差${num}积分可获得奖励`
            //this._needNum = num
        }



        // if (rewardData) {
        //     let rew = JSON.parse(rewardData);
        //     let itemData: IEntityData = {
        //         code: rew[0][1],
        //         type: rew[0][0],
        //         num: rew[0][2]
        //     }
        //     this.baseItem.data = itemData
        // }


    }



    protected onEnable(): void {
        this.btnGet?.addListener(BtnEventType.OnTouchTap, this.onTapBtnGet, this)
        this.btnReview?.addListener(BtnEventType.OnTouchTap, this.onTapBtnReview, this)


        HeroModule.Ins.addListener(EHeroEventType.HeroStarHandBookReward, this.updateReward, this)

    }

    protected onDisable(): void {
        this.btnGet?.removeListener(BtnEventType.OnTouchTap, this.onTapBtnGet, this)
        this.btnReview?.removeListener(BtnEventType.OnTouchTap, this.onTapBtnReview, this)


        HeroModule.Ins.removeListener(EHeroEventType.HeroStarHandBookReward, this.updateReward, this)


    }

    onTapBtnGet() {
        if (HeroModule.Ins.getCommonInfo().starExp < this._idLevel) {
            //PopMgr.Ins.show('积分不足')
            let rewardList = new RewardList()
            let info = HeroStarHandbookLO.get(this._idLevel)
            JSON.parse(info.reward).forEach((vo) => {
                let loaderInfo = EntityDataLoader.Ins.getDataLoader({ type: vo[0], code: vo[1], num: vo[2] })
                if (loaderInfo) {
                    rewardList.addEntity(loaderInfo)
                }
            })
            UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, { entityList: rewardList, tip: i18n`${this._needNum}积分时，可获得以下奖励` })
            return
        }
        HeroProxy.Ins.GetHeroStarHandBookRewardRequest({ id: this._idLevel }, []);
    }

    onTapBtnReview() {
        UIMgr.Ins.open(HandBookScoreRewardView, UILayerType.View);
    }
}
