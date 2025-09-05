import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { ItemLO } from "../../config/ItemLO";
import { ToyMakerEntryLO } from "../../config/ToyMakerEntryLO";
import { ToyMakerGradeLO } from "../../config/ToyMakerGradeLO";
import { ToyMakerPoolLO } from "../../config/ToyMakerPoolLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BaseView } from "../../core/view/compoment/BaseView";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BlackEffect } from "../../extension/components/BlackEffect";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GrayEffect } from "../../extension/components/GrayEffect";
import { GameButton } from "../../extension/game/GameButton";
import { GameRichText } from "../../extension/game/GameRichText";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EColorType_Common_Enum, EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { SClientReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { ToyMakerProxy } from "../../proxy/proxy/ToyMakerProxy";
import { BagModule } from "../bag/BagModule";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ResourseBarItemComponent, IResourseBarItemData } from "../common/component/ResourceBarItemComponent";
import { TimerComponent } from "../common/component/TimerComponent";
import { RewardList } from "../common/entites/base/RewardList";
import { ServerRewardList } from "../common/entites/base/ServerRewardList";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { IEntityParser } from "../common/entites/parsers/IEntityParser";
import { CommonRewardView } from "../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../common/entites/view/ICommonRewardData";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { GashaponMainView } from "../gasha/GashaponMainView";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { RechargeMgr } from "../recharge/RechargeMgr";
import { ToyMakerModule } from "./ToyMakerModule";
import { ToyMakerPreView } from "./ToyMakerPreView";
import { ToyMakerPropView, ToyMakerPropViewData } from "./ToyMakerPropView";
import { ToyMakerEventType } from "./types/ToyMakerEventType";
import { BTN_COLOR, PerformType } from "../../core/constant/ClientEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";

@RefClass
export class ToyMakerView extends BaseView {
    private _haveNum: cc.Label;
    private _allNum: cc.Label;
    private _btn_common: CommonButtonComponent;
    private _commonLabel: cc.Label;
    private _btn_senior: CommonButtonComponent;
    private _gp_height_free: TimerComponent;
    private _allProgressNum: cc.Label;
    private _haveProgressNum: cc.Label;
    private _btnClose: GameButton;

    private _bar: GameSprite;

    private _costIcon1: GameSprite;

    private _costNum1: cc.Label;

    private _costIcon10: GameSprite;

    private _costNum10: cc.Label;
    private _resourceBarItem0: ResourseBarItemComponent;
    private _resourceBarItem1: ResourseBarItemComponent;
    private _resourceBarItem2: ResourseBarItemComponent;

    private _daijiSpine: GameSpine; // 待机动画
    private _gachaSpine: GameSpine; // 抽卡动画

    private _highTips: GameRichText;

    private _rewardNode: GameButton;
    private _instructions: GameButton;
    private _rewardIcon: GameSprite;
    private _rewardIconGray: BlackEffect
    private _rewardIconTween: cc.Tween = null
    private _progressTween: cc.Tween = null
    //  private _rewardIconTween1: cc.Tween = null

    private _isPlaySpine: boolean = false

    private _isToyMaker = false
    private _spEffect: GameSpine;

    private _btn_common_Gray: GrayEffect;
    private _btn_senior_Gray: GrayEffect;

    private _costIcon1_Black: BlackEffect;
    private _costIcon10_Black: BlackEffect;

    private _popSpine: GameSpine;
    private _driftAnimContent: cc.Node;
    private _driftNode: cc.Node
    private _driftNodePool = new List<cc.Node>();

    private _animTargetPos: cc.Vec3;
    private _toggle_skip: cc.Toggle;


    private _haveProgressNum_new: cc.Label;
    private _allProgressNum_new: cc.Label;
    private _rewardNode_new: GameButton;
    private _rewardIcon_new_black: BlackEffect
    private _bar_new: GameSprite;
    private _rewardIcon_new: GameSprite;

    private _rewardIconTween_new: cc.Tween = null
    private _progressTween_new: cc.Tween = null

    private _starPos: cc.Vec3 = new cc.Vec3(-280, 550);

    private _isMaking: boolean = false

    private btn_enter_1: GameButton
    private btn_enter_2: GameButton

    // private _btnActive: GameButton;

    protected init(root: cc.Node): void {
        super.init(root)

        this._haveNum = this.ResBase.getComponent("haveNum", cc.Label);
        this._allNum = this.ResBase.getComponent("allNum", cc.Label);
        this._btn_common = this.ResBase.getComponent("btn_common", CommonButtonComponent);
        this._commonLabel = this.ResBase.getComponent("commonLabel", cc.Label);
        this._btn_senior = this.ResBase.getComponent("btn_senior", CommonButtonComponent);
        this._gp_height_free = this.ResBase.getComponent("gp_height_free", TimerComponent);
        this._haveProgressNum = this.ResBase.getComponent("haveProgressNum", cc.Label);
        this._allProgressNum = this.ResBase.getComponent("allProgressNum", cc.Label);
        this._btnClose = this.ResBase.getComponent("btnClose", GameButton);
        this._resourceBarItem0 = this.ResBase.getComponent("resourceBarItem0", ResourseBarItemComponent);
        this._resourceBarItem1 = this.ResBase.getComponent("resourceBarItem1", ResourseBarItemComponent);
        this._resourceBarItem2 = this.ResBase.getComponent("resourceBarItem2", ResourseBarItemComponent);

        this._costIcon1 = this.ResBase.getComponent("costIcon1", GameSprite);
        this._costNum1 = this.ResBase.getComponent("costNum1", cc.Label);

        this._costIcon10 = this.ResBase.getComponent("costIcon10", GameSprite);
        this._costNum10 = this.ResBase.getComponent("costNum10", cc.Label);
        this._daijiSpine = this.ResBase.getComponent("daijiSpine", GameSpine);
        this._gachaSpine = this.ResBase.getComponent("gachaSpine", GameSpine);
        this._highTips = this.ResBase.getComponent("highTips", GameRichText);
        this._bar = this.ResBase.getComponent("bar", GameSprite);
        this._rewardNode = this.ResBase.getComponent("rewardNode", GameButton);
        this._instructions = this.ResBase.getComponent("instructions", GameButton);
        this._rewardIcon = this.ResBase.getComponent("rewardIcon", GameSprite);
        this._rewardIconGray = this.ResBase.getComponent("rewardIcon", BlackEffect);
        this._spEffect = this.ResBase.getComponent("spEffect", GameSpine);

        this._btn_common_Gray = this.ResBase.getComponent("btn_common", GrayEffect);
        this._btn_senior_Gray = this.ResBase.getComponent("btn_senior", GrayEffect);

        this._costIcon1_Black = this.ResBase.getComponent("costIcon1", BlackEffect);
        this._popSpine = this.ResBase.getComponent("popSpine", GameSpine);
        this._popSpine.node.active = false
        this._costIcon10_Black = this.ResBase.getComponent("costIcon10", BlackEffect);
        //  this._btnActive = this.ResBase.getComponent("btnActive", GameButton);
        this._driftAnimContent = this.ResBase.getNode("driftAnimContent");
        this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
        //默认不勾选
        this._toggle_skip.isChecked = false
        let loaclData = (UserCacheMgr.Ins.getData("toyMakerToggleText") as List<boolean>) || new List();
        if (loaclData.length == 0) {
            //将数据存入
            loaclData.clear();
            loaclData.push(this._toggle_skip.isChecked);
            UserCacheMgr.Ins.saveData('toyMakerToggleText', loaclData)
        }
        else {
            let localToggleState = loaclData[0];
            this._toggle_skip.isChecked = localToggleState
        }

        this.btn_enter_1 = this.ResBase.getComponent("btn_enter_1", GameButton);
        this.btn_enter_2 = this.ResBase.getComponent("btn_enter_2", GameButton);

        this._driftNode = this.ResBase.getNode("driftNode");
        this._driftNode.active = true;
        this._driftNode.removeFromParent();


        let targetNode = this._resourceBarItem2.node;
        let targetWorldPos = targetNode.parent.convertToWorldSpaceAR(targetNode.position);
        this._animTargetPos = this._driftAnimContent.convertToNodeSpaceAR(targetWorldPos);


        let pos1 = this._rewardIcon.node.getPosition();
        let pos2 = this._rewardIcon.node.parent.convertToWorldSpaceAR(pos1);
        let pos3 = this._driftAnimContent.convertToNodeSpaceAR(pos2);
        this._starPos.x = pos3.x;
        this._starPos.y = pos3.y



        this._haveProgressNum_new = this.ResBase.getComponent("haveProgressNum_new", cc.Label);
        this._allProgressNum_new = this.ResBase.getComponent("allProgressNum_new", cc.Label);
        this._bar_new = this.ResBase.getComponent("bar_new", GameSprite);

        this._rewardNode_new = this.ResBase.getComponent("rewardNode_new", GameButton);
        this._rewardIcon_new = this.ResBase.getComponent("rewardIcon_new", GameSprite);

        this._rewardIcon_new_black = this.ResBase.getComponent("rewardIcon_new", BlackEffect);
    }

    constructor() {
        super()
        this.skinName = 'toyMaker/prefabs/view/toyMakerView'
        this.isOpaque = true
    }

    public initRunData(args?: any): void {
        this._spEffect.node.active = false
        this._popSpine.node.active = false
        this._bar.fillRange = 0
        this._isPlaySpine = false
        this._isMaking = false
        this.updateCommonBtn();
        this.updateSpecialBtn();
        this.updateCost()
        this.updateGrade()
        this.updateGrade222()
        this.playDaijiSpine();
    }

    private onBtnHelp() {
        if (this._isPlaySpine) {
            return
        }
        UIMgr.Ins.open(ToyMakerPreView, UILayerType.View)
    }

    CountdownOver() {
        //延后。防止数据刷新冲突
        let timer = setTimeout(() => {
            ToyMakerModule.Ins.requestCommonInfo()
            clearTimeout(timer)
            timer = undefined
        }, 500);
    }


    updateCommonBtn() {
        //普通抓取更新
        let commonInfo = ToyMakerModule.Ins.getCommonInfo();
        let isfree = commonInfo.cTimes > 0
        this._commonLabel.string = isfree ? i18n('免费') : i18n('初级鉴定');

        if (!isfree) {
            //倒计时显示
            this._gp_height_free.showNode()
            let ti = JSON.parse(ToyMakerEntryLO.store.getValue(1).timesCosts)[1]
            let leftTime = commonInfo.reTimesStartDt + ti - TimerManager.Ins.getServerTime()
            this._gp_height_free.setLeftTime(leftTime, this.CountdownOver, this)
        }
        else {
            this._gp_height_free.setLeftTime(-1)
        }

        let config = ToyMakerEntryLO.get(1);
        let costInfo = config.itemCosts.entites[0]

        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costInfo.entity.type, costInfo.entity.code);
        let icon = loader.icon;
        this._costIcon1.source = icon;
        if (isfree) {
            this._costNum1.string = 'x0'
        }
        else {
            this._costNum1.string = 'x' + costInfo.entity.num
        }

        //判断道具是否足够
        if (isfree || costInfo.hasNum >= costInfo.entity.num) {
            // this._btn_common_Gray.enabled = false;
            // this._btn_common.color = BTN_COLOR.BLUE;
            this._costIcon1_Black.enabled = false
        }
        else {
            // this._btn_common_Gray.enabled = true;
            // this._btn_common.color = BTN_COLOR.GRAY;
            this._costIcon1_Black.enabled = true;
        }
    }

    updateSpecialBtn() {
        let config = ToyMakerEntryLO.get(2);
        let costInfo = config.itemCosts.entites[0]
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costInfo.entity.type, costInfo.entity.code);
        let icon = loader.icon;
        this._costIcon10.source = icon;
        this._costNum10.string = 'x' + costInfo.entity.num


        if (costInfo.hasNum >= costInfo.entity.num) {
            // this._btn_senior_Gray.enabled = false;
            // this._btn_senior.color = BTN_COLOR.YELLOW;
            this._costIcon10_Black.enabled = false
        }
        else {
            // this._btn_senior_Gray.enabled = true;
            // this._btn_senior.color = BTN_COLOR.GRAY;
            this._costIcon10_Black.enabled = true;
        }

    }

    showReward() {
        //更新道具，更新按钮
        this.updateCommonBtn();
        this.updateSpecialBtn()
        this.updateCost();


        if (!this._isMaking || !this._isToyMaker) {
            return
        }
        this._isMaking = false

        let playSpEff = () => {
            this._spEffect.setAnimation(0, 'ui_feixing', false)

            this._spEffect.node.scaleX = 1//this._isToyMaker ? 1 : -1
            this._spEffect.setCompleteListener(() => {
                this._spEffect.setCompleteListener(null)
                this._spEffect.node.active = false;
                this.updateGrade()
            })
        }
        this._spEffect.node.active = true

        if (this._spEffect.isLoaded) {
            playSpEff();
        } else {
            this._spEffect.setLoadCompletedHandle(() => {
                this._spEffect.setLoadCompletedHandle(null);
                playSpEff();
            });
        }
    }

    updateCost() {
        let config1 = ToyMakerEntryLO.get(1);
        let config2 = ToyMakerEntryLO.get(2);

        let costInfo1 = config1.itemCosts.entites[0];
        let type1 = costInfo1.type
        let code1 = costInfo1.code
        let hasNum1 = costInfo1.hasNum

        let resourceBarItem1Data: IResourseBarItemData = {
            type: type1,
            code: code1,
            num: hasNum1,
            clickFunc: (() => {
                if (this._isPlaySpine) {
                    return
                }
                let loader = EntityDataLoader.Ins.getDataLoader({ code: code1, type: type1, num: 1 })
                if (loader) {
                    loader.showBuyView();
                }
            })
        }
        this._resourceBarItem1.setData(resourceBarItem1Data)


        let costInfo2 = config2.itemCosts.entites[0];
        let type2 = costInfo2.type
        let code2 = costInfo2.code
        let hasNum2 = costInfo2.hasNum


        let resourceBarItem2Data: IResourseBarItemData = {
            type: type2,
            code: code2,
            num: hasNum2,
            clickFunc: (() => {
                if (this._isPlaySpine) {
                    return
                }
                let loader = EntityDataLoader.Ins.getDataLoader({ code: code2, type: type2, num: 1 })
                if (loader) {
                    loader.showBuyView();
                }
            })
        }
        this._resourceBarItem2.setData(resourceBarItem2Data)





        //let loader = EntityDataLoader.Ins.getDataLoaderByType(EEntityType_Common_Enum.EEntityTypeMoney) as CurrencyDataLoader

        let resourceBarItem0Data: IResourseBarItemData = {
            type: EEntityType_Common_Enum.EEntityTypeMoney,
            code: EPropertyType_Property_Enum.EPropertyTypeDiamond,

            //num: loader.hasNum,
            clickFunc: (() => {
                if (this._isPlaySpine) {
                    return
                }
                //审核服配置 屏蔽充值界面
                if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
                    RechargeMgr.Ins.openRechargeView();
                }
            })
        }
        this._resourceBarItem0.setData(resourceBarItem0Data)
        
        let hTimes = ToyMakerModule.Ins.getSpecialInfo().hTimes;
        //更新次数
        let a = i18n('<color=#ffffff><outline color=#171419  width=2>再高级鉴定</color></outline>')
        let times = i18n`<color=#ffffff><outline color=#171419  width=2>${10 - hTimes % 10}次 ,</color></outline>`
        let b = i18n('<color=#ffffff> <outline color=#171419  width = 2 >必得</color></outline>')
        let c = i18n('<color=#FAD980><outline color=#171419  width=2 ><size=30> 橙色风物志 </color></outline></size>')
        let d = i18n('<color=#ffffff> <outline color=#171419  width = 2 >及以上!</color></outline>')
        this._highTips.string = a + times + b + c + d

        // NoticeMgr.Ins.updateNotice(NoticeType.LivingRoomMenu)
        ToyMakerModule.Ins.updateRedPoint()

    }

    updateItem() {
        this.updateCost();
    }

    //积分低级
    updateGrade() {
        let commonInfo = ToyMakerModule.Ins.getCommonInfo()
        //领取过的记录
        let rewardList = commonInfo.gradeTargeted ? commonInfo.gradeTargeted : new List<number>()
        //总积分
        let grade = commonInfo.grade;
        //加上之前消耗掉的才是总积分
        rewardList.forEach((value, index) => {
            let config = ToyMakerGradeLO.get(value);
            grade += config.grade
        })
        let levelConfig: ToyMakerGradeLO = null
        //找到自己要领取的档位
        ToyMakerGradeLO.store.foreach((key, value, index) => {
            if (levelConfig) return
            if (value.entryCode == 1) {
                let configGrade = value.code
                if (rewardList.contains(configGrade)) return
                levelConfig = value
            }

        })
        if (levelConfig) {
            this._haveProgressNum.string = String(grade);
            this._allProgressNum.string = '/' + String(levelConfig.grade);
            let pre = this._bar.fillRange
            let cur = (grade / levelConfig.grade)
            if (cur < pre && pre >= 1) {
                //说明重置了
                this._bar.fillRange = 0
            }
            let startNum = cur > pre ? pre : 0;
            let endNum = cur
            this.stopProgressTween();
            if (pre == cur) {
                this._bar.fillRange = cur
            }
            else {
                this._progressTween = cc.tween(this._bar)
                    .by(0.5, { fillRange: endNum - startNum })
                    .start()
            }

            this.stopRewardIconTween()
            //恢复原位
            this._rewardIcon.node.setPosition(0, 6)
            if ((grade / levelConfig.grade) >= 1) {
                this._rewardIconGray.enabled = false
                this._rewardIconTween = cc.tween(this._rewardIcon.node)
                    .by(1, { y: 20 })
                    .by(1, { y: -20 })
                    .union()
                    .repeatForever()
                    .start()
            }
            else {
                this._rewardIconGray.enabled = true
            }
        }


        //显示即将领取或者可以领取的奖励icon
        let rewardInfo = JSON.parse(levelConfig.reward);
        let itemIcon = ItemLO.get(rewardInfo[0][1]).icon
        this._rewardIcon.source = ResPathUtils.getShuzhiPath(itemIcon)

    }


    /**新增高级积分 */
    updateGrade222() {
        return
        let commonInfo = ToyMakerModule.Ins.getSpecialInfo()
        //领取过的记录
        let rewardList = commonInfo.gradeTargeted ? commonInfo.gradeTargeted : new List<number>()
        //总积分
        let grade = commonInfo.grade;
        //加上之前消耗掉的才是总积分
        rewardList.forEach((value, index) => {
            let config = ToyMakerGradeLO.get(value);
            grade += config.grade
        })
        let levelConfig: ToyMakerGradeLO = null
        //找到自己要领取的档位
        ToyMakerGradeLO.store.foreach((key, value, index) => {
            if (levelConfig) return
            if (value.entryCode == 2) {
                let configGrade = value.code
                if (rewardList.contains(configGrade)) return
                levelConfig = value
            }

        })
        if (levelConfig) {
            this._haveProgressNum_new.string = String(grade);
            this._allProgressNum_new.string = '/' + String(levelConfig.grade);
            let pre = this._bar_new.fillRange
            let cur = (grade / levelConfig.grade)
            if (cur < pre && pre >= 1) {
                //说明重置了
                this._bar_new.fillRange = 0
            }
            let startNum = cur > pre ? pre : 0;
            let endNum = cur
            this.stopProgressTween222();
            if (pre == cur) {
                this._bar_new.fillRange = cur
            }
            else {
                this._progressTween_new = cc.tween(this._bar_new)
                    .by(0.5, { fillRange: endNum - startNum })
                    .start()
            }

            this.stopRewardIconTween222()
            //恢复原位
            this._rewardIcon_new.node.setPosition(0, 6)
            if ((grade / levelConfig.grade) >= 1) {
                this._rewardIcon_new_black.enabled = false
                this._rewardIconTween_new = cc.tween(this._rewardIcon_new.node)
                    .by(1, { y: 20 })
                    .by(1, { y: -20 })
                    .union()
                    .repeatForever()
                    .start()
            }
            else {
                this._rewardIcon_new_black.enabled = true
            }
        }


        //显示即将领取或者可以领取的奖励icon
        let rewardInfo = JSON.parse(levelConfig.reward);
        let itemIcon = ItemLO.get(rewardInfo[0][1]).icon
        this._rewardIcon_new.source = ResPathUtils.getShuzhiPath(itemIcon)


    }

    stopRewardIconTween() {
        if (this._rewardIconTween) {
            this._rewardIconTween.stop();
            this._rewardIconTween = null
        }
    }
    stopProgressTween() {
        if (this._progressTween) {
            this._progressTween.stop();
            this._progressTween = null
        }
    }


    stopProgressTween222() {
        if (this._progressTween_new) {
            this._progressTween_new.stop();
            this._progressTween_new = null
        }
    }

    stopRewardIconTween222() {
        if (this._rewardIconTween_new) {
            this._rewardIconTween_new.stop();
            this._rewardIconTween_new = null
        }
    }





    onRewardBtnTap() {

        if (this._isPlaySpine) {
            return
        }
        let commonInfo = ToyMakerModule.Ins.getCommonInfo()
        //领取过的记录
        let rewardList = commonInfo.gradeTargeted ? commonInfo.gradeTargeted : new List<number>()

        let levelConfig: ToyMakerGradeLO = null
        //找到自己要领取的档位
        ToyMakerGradeLO.store.foreach((key, value, index) => {
            if (levelConfig) return
            if (value.entryCode == 1) {
                let configGrade = value.code
                if (rewardList.contains(configGrade)) return
                levelConfig = value
            }
        })


        if (commonInfo.grade >= levelConfig.grade) {
            ToyMakerProxy.Ins.ReceiveGradeRewardRequest({ entryCode: 1, code: 0 }, []) // code = 0  一键领取
        }
        else {
            PopMgr.Ins.show(i18n('积分不足'))

        }

        return

    }


    rewardBtn222() {
        if (this._isPlaySpine) {
            return
        }
        let commonInfo = ToyMakerModule.Ins.getSpecialInfo()
        //领取过的记录
        let rewardList = commonInfo.gradeTargeted ? commonInfo.gradeTargeted : new List<number>()

        let levelConfig: ToyMakerGradeLO = null
        //找到自己要领取的档位
        ToyMakerGradeLO.store.foreach((key, value, index) => {
            if (levelConfig) return
            if (value.entryCode == 2) {
                let configGrade = value.code
                if (rewardList.contains(configGrade)) return
                levelConfig = value
            }
        })

        if (commonInfo.grade >= levelConfig.grade) {
            ToyMakerProxy.Ins.ReceiveGradeRewardRequest({ entryCode: 2, code: 0 }, []) // code = 0  一键领取
        }
        else {
            PopMgr.Ins.show(i18n('积分不足'))

        }

        return

    }


    toyMakerGadeRewardCallBack(args1, args2) {
        if (!args2) {
            return
        }
        if (args2[0] == 1) {
            this.updateGrade();
            this._playRewardAnim()
        }
        else {
            this.updateGrade222()
        }




    }


    protected addEvents(): void {
        this._btn_common.addListener(BtnEventType.OnTouchTap, this.commonMaker, this)
        this._btn_senior.addListener(BtnEventType.OnTouchTap, this.specialMaker, this)
        this.btn_enter_1.addListener(BtnEventType.OnTouchTap, this.openView1, this)

        ToyMakerModule.Ins.addListener(ToyMakerEventType.toyMaker, this.toyMakerCallBack, this)
        ToyMakerModule.Ins.addListener(ToyMakerEventType.toyMakerGadeReward, this.toyMakerGadeRewardCallBack, this)

        ToyMakerModule.Ins.addListener(ToyMakerEventType.toyMaker_once, this.toyMaker_OncTeneCallBack, this)
        ToyMakerModule.Ins.addListener(ToyMakerEventType.toyMaker_Ten, this.toyMaker_OncTeneCallBack, this)


        ToyMakerModule.Ins.addListener(ToyMakerEventType.toggleEvent, this.setToggleState, this)
        ToyMakerModule.Ins.addListener(ToyMakerEventType.timedEnd, this.updateCommonBtn, this)


        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this.showReward, this);

        ToyMakerEntryLO.store.foreach((key, value) => {
            let config = value.itemCosts.entites[0]
            let code = config.code
            BagModule.Ins.addItemListen(code, this.updateItem, this)
        })

        this._rewardNode.addListener(BtnEventType.OnTouchTap, this.onRewardBtnTap, this)
        this._rewardNode_new.addListener(BtnEventType.OnTouchTap, this.rewardBtn222, this)

        this._toggle_skip.node.on('toggle', this.toggleCallBack, this)

        // let pos=new cc.Vec3(90,45.5)
        NoticeMgr.Ins.addNoticeListener(NoticeType.toyMakerCommonRedpoint, this._btn_common.node, { x: 80, y: 30 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.toyMakerSeniorRedpoint, this._btn_senior.node, { x: 80, y: 30 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.toyMakerGradeRewardRedpoint, this._rewardNode.node, { x: 49.5, y: 0 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.toyMakerGradeRewardRedpoint_new, this._rewardNode_new.node, { x: 49.5, y: 0 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.gashapon, this.btn_enter_1.node, { x: 150, y: 35 })

        this._btnClose.addListener(BtnEventType.OnTouchTap, this.closeView, this)
        this._instructions.addListener(BtnEventType.OnTouchTap, this.onBtnHelp, this)

        //this._btnActive.addListener(BtnEventType.OnTouchTap,this.openActive,this)

    }


    // openActive() {

    // }



    toyMaker_OncTeneCallBack(args1, args2) {
        let data = args2[0]
        let code = data.code;
        let times = data.times
        let toggle = data.toggle
        this._toggle_skip.isChecked = toggle

        let config = ToyMakerEntryLO.get(code);
        let costInfo = config.itemCosts.entites[0]
        let hasNum = costInfo.hasNum;


        if (times == 1) {
            let canMaker = hasNum >= 1
            if (code == 1 && !canMaker) {
                let commonInfo = ToyMakerModule.Ins.getCommonInfo();
                canMaker = commonInfo.cTimes > 0
            }

            if (canMaker) {
                ToyMakerProxy.Ins.MakeRequest({ entryCode: code, times: times }, [])
            }
            else {
                PopMgr.Ins.show(i18n('道具不足'))
            }

        }
        else if (times == 10) {
            if (hasNum >= 10) {
                ToyMakerProxy.Ins.MakeRequest({ entryCode: code, times: times }, [])
            }
            else {
                PopMgr.Ins.show(i18n('道具不足'))
            }
        }


    }







    closeView() {
        if (this._isPlaySpine) {
            return
        }
        this.stopRewardIconTween()
        this.stopProgressTween()
        this.stopRewardIconTween222()
        this.stopProgressTween222()



        this._driftAnimContent.children.forEach((node) => {
            cc.Tween.stopAllByTarget(node);
            this._driftNodePool.push(node);
        });
        this._driftAnimContent.removeAllChildren();
        NoticeMgr.Ins.updateNotice(NoticeType.handBookEntryRedpoint)
        this.close()
    }


    protected removeEvents(): void {
        this._btn_common.removeListener(BtnEventType.OnTouchTap, this.commonMaker, this)
        this._btn_senior.removeListener(BtnEventType.OnTouchTap, this.specialMaker, this)

        this.btn_enter_1.removeListener(BtnEventType.OnTouchTap, this.openView1, this)

        ToyMakerModule.Ins.removeListener(ToyMakerEventType.toyMaker, this.toyMakerCallBack, this)

        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this.showReward, this);
        ToyMakerModule.Ins.removeListener(ToyMakerEventType.toyMakerGadeReward, this.toyMakerGadeRewardCallBack, this)


        ToyMakerModule.Ins.removeListener(ToyMakerEventType.toyMaker_once, this.toyMaker_OncTeneCallBack, this)
        ToyMakerModule.Ins.removeListener(ToyMakerEventType.toyMaker_Ten, this.toyMaker_OncTeneCallBack, this)

        ToyMakerModule.Ins.removeListener(ToyMakerEventType.toggleEvent, this.setToggleState, this)
        ToyMakerModule.Ins.removeListener(ToyMakerEventType.timedEnd, this.updateCommonBtn, this)


        ToyMakerEntryLO.store.foreach((key, value) => {
            let config = value.itemCosts.entites[0]
            let code = config.code
            BagModule.Ins.removeItemListen(code, this.updateItem, this)
        })

        this._rewardNode.removeListener(BtnEventType.OnTouchTap, this.onRewardBtnTap, this)

        this._toggle_skip.node.off('toggle', this.toggleCallBack, this)

        NoticeMgr.Ins.removeNoticeListener(NoticeType.gashapon);
        NoticeMgr.Ins.removeNoticeListener(NoticeType.toyMakerCommonRedpoint)
        NoticeMgr.Ins.removeNoticeListener(NoticeType.toyMakerSeniorRedpoint)
        NoticeMgr.Ins.removeNoticeListener(NoticeType.toyMakerGradeRewardRedpoint)
        NoticeMgr.Ins.removeNoticeListener(NoticeType.toyMakerGradeRewardRedpoint_new)

        this._btnClose.removeListener(BtnEventType.OnTouchTap, this.closeView, this)
        this._instructions.removeListener(BtnEventType.OnTouchTap, this.onBtnHelp, this)

        this._rewardNode_new.removeListener(BtnEventType.OnTouchTap, this.rewardBtn222, this)

        //this._btnActive.removeListener(BtnEventType.OnTouchTap,this.openActive,this)

        this._spEffect.setCompleteListener(null);
        this._gachaSpine.setCompleteListener(null);
        this._popSpine.setCompleteListener(null);
        this._isMaking = false;
    }

    toggleCallBack() {
        // let toggleState = this._toggle_skip.isChecked
        let loaclData = (UserCacheMgr.Ins.getData("toyMakerToggleText") as List<boolean>) || new List();
        //将数据存入
        loaclData.clear();
        loaclData.push(this._toggle_skip.isChecked);
        UserCacheMgr.Ins.saveData('toyMakerToggleText', loaclData)
    }

    setToggleState() {
        let loaclData = (UserCacheMgr.Ins.getData("toyMakerToggleText") as List<boolean>) || new List();
        let localToggleState = loaclData[0];
        this._toggle_skip.isChecked = localToggleState
    }

    toyMakerCallBack(args1, args2) {
        let data = args2[0];
        let code = data.code;
        // 先处理消耗
        this._isToyMaker = code == 1 ? true : false
        this._isMaking = true

        EntityDataParser.Ins.handleClientRewardAndCost(null, data.clientCost, false);

        // 生成 ServerRewardList
        let serverRewardList: ServerRewardList = new ServerRewardList();
        let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(data.clientReward);
        rewardList.parsers.forEach((parser: IEntityParser) => {
            serverRewardList.addParser(parser);
        });

        // let list: { showOnView: RewardList; showOnPop: RewardList } = EntityDataParser.Ins.processRewardList(rewardList.rewardList);
        let showOnPopList = new RewardList();

        data.bingo.forEach((value, index) => {
            let info = ToyMakerPoolLO.get(value);
            if (info) {
                showOnPopList.addEntity(info.reward.entites[0])
            }
        })

        //处理数据
        //EntityDataParser.Ins.handleClientRewardAndCost(data.clientReward, data.clientCost, false);
        if (this._toggle_skip.isChecked) {
            //展示
            // let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(data.clientReward);
            // UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: showOnPopList, isToyMakerView: true, ToyMakerType: code, serverReward: serverRewardList });

            let config = ToyMakerEntryLO.get(code);
            let costInfo = config.itemCosts.entites[0];
            let viewData: ICommonRewardData = {
                entityList: showOnPopList,
                serverReward: serverRewardList,
                mulConfig: {
                    toggleTag: "toyMakerToggleText",
                    getCost1: () => {
                        //道具
                        let itemInfo = EntityDataLoader.Ins.getDataLoader({ type: costInfo.type, code: costInfo.code, num: 1 });
                        return itemInfo;
                    },
                    getCost2() {
                        let itemInfo = EntityDataLoader.Ins.getDataLoader({ type: costInfo.type, code: costInfo.code, num: 10 });
                        return itemInfo;
                    },
                    getTip1: () => {
                        return i18n("再来一次");
                    },
                    getTip2: () => {
                        return i18n("再来十次");
                    },
                    getResourceBarData() {
                        return undefined;
                    },
                    confirmHandle: (num: number) => {
                        if (num > 1) {
                            ToyMakerModule.Ins.dispatchEvent(ToyMakerEventType.toyMaker_Ten, { toggle: this._toggle_skip.isChecked, code: code, times: 10 });
                        } else {
                            ToyMakerModule.Ins.dispatchEvent(ToyMakerEventType.toyMaker_once, { toggle: this._toggle_skip.isChecked, code: code, times: 1 });
                        }
                        UIMgr.Ins.close(CommonRewardView);
                    },
                    toggleChangedCallBakc(isChecked) {
                        ToyMakerModule.Ins.dispatchEvent(ToyMakerEventType.toggleEvent);
                    },
                },
            };
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
            return
        }


        //展示奖励个播放动画
        let lastNum = 1
        let reward: SClientReward_GameDef_S2C = data.clientReward
        //播放动画前确定球
        let maxColor = 3;
        if (data.clientReward.heroArtifacts) {
            lastNum = 2
            //有武器，根据武器品质
            reward.heroArtifacts.forEach((value) => {
                let config = HeroArtifactLO.get(value.code);
                if (config.color > maxColor) {
                    maxColor = config.color
                }
            })
        }
        let name = 'zhua' + code + lastNum;
        // this._spBg.play(name, false)
        this.playGachaSpine();

        // this.findNodeInSpine(maxColor)
        this._isPlaySpine = true;
        this._gachaSpine.setCompleteListener(() => {
            //展示
            // let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(data.clientReward);
            // let list: { showOnView: RewardList; showOnPop: RewardList } = EntityDataParser.Ins.processRewardList(rewardList.rewardList);

            this._gachaSpine.setCompleteListener(null)
            this.playDaijiSpine();
            this._isPlaySpine = false

            this._popSpine.node.active = true
            let playPop = () => {
                this._popSpine.setAnimation(0, 'ui_wwj_tanchuang', false)
                this._popSpine.setCompleteListener(() => {
                    this._popSpine.node.active = false
                    this._popSpine.setCompleteListener(null)

                    let config = ToyMakerEntryLO.get(code);
                    let costInfo = config.itemCosts.entites[0];
                    let viewData: ICommonRewardData = {
                        entityList: showOnPopList,
                        serverReward: serverRewardList,
                        mulConfig: {
                            toggleTag: "toyMakerToggleText",
                            getCost1: () => {
                                //道具
                                let itemInfo = EntityDataLoader.Ins.getDataLoader({ type: costInfo.type, code: costInfo.code, num: 1 });
                                return itemInfo;
                            },
                            getCost2() {
                                let itemInfo = EntityDataLoader.Ins.getDataLoader({ type: costInfo.type, code: costInfo.code, num: 10 });
                                return itemInfo;
                            },
                            getTip1: () => {
                                return i18n("再来一次");
                            },
                            getTip2: () => {
                                return i18n("再来十次");
                            },
                            getResourceBarData() {
                                return undefined;
                            },
                            confirmHandle: (num: number) => {
                                if (num > 1) {
                                    ToyMakerModule.Ins.dispatchEvent(ToyMakerEventType.toyMaker_Ten, { toggle: this._toggle_skip.isChecked, code: code, times: 10 });
                                } else {
                                    ToyMakerModule.Ins.dispatchEvent(ToyMakerEventType.toyMaker_once, { toggle: this._toggle_skip.isChecked, code: code, times: 1 });
                                }
                                UIMgr.Ins.close(CommonRewardView);
                            },
                            toggleChangedCallBakc(isChecked) {
                                ToyMakerModule.Ins.dispatchEvent(ToyMakerEventType.toggleEvent);
                            },
                        },
                    };

                    UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
                    // UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: showOnPopList, isToyMakerView: true, ToyMakerType: code, serverReward: serverRewardList });
                })
            }

            if (this._popSpine.isLoaded) {
                playPop();
            } else {
                this._popSpine.setLoadCompletedHandle(() => {
                    this._popSpine.setLoadCompletedHandle(null);
                    playPop();
                });
            }
        })

        AudioMgr.Ins.playSound(AudioConfig.UI_RollToy);
    }

    private _colorRef_ = {
        [EColorType_Common_Enum.EColorTypeBlue]: 1,
        [EColorType_Common_Enum.EColorTypePurple]: 2,
        [EColorType_Common_Enum.EColorTypeOrange]: 3,
        [EColorType_Common_Enum.EColorTypeRed]: 4,
        [EColorType_Common_Enum.EColorTypeLegend]: 5,
    }

    /**
     * 已弃用 2024/8/19
     * 在Spine模型中寻找特定节点并进行替换
     * 此函数主要用于根据显示编号在Spine模型中找到相应的节点，并替换为指定的其他节点
     * @param showNum 显示编号，用于确定要替换的节点
    /
    findNodeInSpine(showNum: number) {
        let textIndex = this._colorRef_[showNum] || 1;
        // let skeletonData = this._spBg.skeletonData;
        let nameList = ["zqiu0", "tx_0", "gqiu0", "cqiug0"]
        let nameIndex = [21, 26, 22, 23]
        // let attachments = this._spBg.skeletonData.getRuntimeData().skins[0].attachments

        let setAtta = () => {
            let skin = this._spBg.skeletonData.getRuntimeData().skins[0];
            for (let i = 0; i < nameList.length; i++) {
                const name = `${nameList[i]}6`
                const nameAttach = `${nameList[i]}1`
                let targetName = `${nameList[i]}${textIndex}`
                let idx = nameIndex[i];
                // console.log("测试", idx, name, targetName);
                let att1 = skin.getAttachment(idx, name);
                let att2 = skin.getAttachment(idx, targetName);
                if (att1 && att2) {
                    skin.setAttachment(idx, name, att2);
                } else {
                    // console.log("失败", att1, att2);
                }
                // let attachmentData = skin.getAttachment(idx, nameAttach);
                // console.log("attachmentData", attachmentData);
                // if(attachmentData){
                //     if (attachmentData[name] && attachmentData[targetName]) {
                //         attachmentData[name] = attachmentData[targetName]
                //         break;
                //     }
                // }
            }
        }

        if (this._spBg.isLoaded) {
            setAtta();
        } else {
            this._spBg.setLoadCompletedHandle(() => {
                this._spBg.setLoadCompletedHandle(null);
                setAtta();
            });
        }
        return
    }
    */

    //普通抓取
    commonMaker() {
        if (this._isPlaySpine) {
            return
        }

        let config = ToyMakerEntryLO.get(1);
        let costInfo = config.itemCosts.entites[0]
        let hasNum = costInfo.hasNum;
        let commonInfo = ToyMakerModule.Ins.getCommonInfo();
        let isfree = commonInfo.cTimes > 0

        if (hasNum == 1 || isfree) {
            ToyMakerProxy.Ins.MakeRequest({ entryCode: 1, times: 1 }, [])
        }
        else if (hasNum >= 2) {
            //打开选择界面
            let data: ToyMakerPropViewData = {
                type: 1,
                toyMakerType: 1
            }
            UIMgr.Ins.open(ToyMakerPropView, UILayerType.View, data)
        }
        else if (hasNum == 0) {
            costInfo.showBuyView()
        }
    }

    //高级抓取
    specialMaker() {
        if (this._isPlaySpine) {
            return
        }
        let config = ToyMakerEntryLO.get(2);
        let costInfo = config.itemCosts.entites[0]
        let hasNum = costInfo.hasNum;
        if (hasNum == 1) {
            ToyMakerProxy.Ins.MakeRequest({ entryCode: config.code, times: 1 }, [])
        }
        else if (hasNum >= 2) {
            //打开选择界面
            let data: ToyMakerPropViewData = {
                type: 1,
                toyMakerType: 2
            }
            UIMgr.Ins.open(ToyMakerPropView, UILayerType.View, data)
        }
        else if (hasNum == 0) {
            costInfo.showBuyView()
        }
    }

    public destroy(): void {
        super.destroy();
        if (this._driftNode) {
            this._driftNode.destroy();
        }
        this._driftNodePool.forEach((node) => node.destroy());
    }

    private _playRewardAnim(): void {
        let worldPos: cc.Vec3 = this._starPos;
        let times: number = 1;
        for (let i = 0; i < times; ++i) {
            let node = this._driftNodePool.pop() ?? cc.instantiate(this._driftNode);
            let comp = node.getComponent(GameSprite)
            if (comp) {
                comp.spriteFrame = this._rewardIcon.spriteFrame
            }
            this._driftAnimContent.addChild(node);
            cc.tween(node)
                .set({ position: worldPos, scale: 0 })
                .delay((times - i - 1) * 0.18)
                .to(0.5, { scale: 2 }, { easing: cc.easing.backInOut })
                .to(0.5, { position: this._animTargetPos })
                .call(() => {
                    node.removeFromParent();
                    this._driftNodePool.push(node);
                })
                .start();
        }
    }

    private openView1() {
        this.close();
        UIMgr.Ins.open(GashaponMainView, UILayerType.View);
    }

    // 播放抽卡动画
    private playGachaSpine() {
        this._daijiSpine.node.active = false;
        this._daijiSpine.reset();
        this._gachaSpine.node.active = true;
        this._gachaSpine.play("xunzhao", false);
    }

    // 播放待机动画
    private playDaijiSpine() {
        this._gachaSpine.node.active = false;
        this._gachaSpine.reset();
        this._daijiSpine.node.active = true;
        this._daijiSpine.play("daiji", true);
    }
}