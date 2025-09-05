/*
 * @Author: yg
 * @Date: 2023/04/19
 * @Description: 
 */

import { AvatarLO } from "../../../../config/AvatarLO";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { MathUtils } from "../../../../core/utils/MathUtils";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { Mathf } from "../../../../extension/basecore/Mathf";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine, MODEL_QUALITY } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { SClientReward_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { BagItemUseData } from "../../../bag/BagItemUseView";
import { BagNonselectableItemUsePanel } from "../../../bag/BagNonselectableItemUsePanel";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { ItemDataLoader } from "../../../common/entites/loader/ItemDataLoader";
import { GuildModule } from "../../../guild/GuildModule";
import { HeroDynamicModel } from "../../../hero/HeroDynamicModel";
import { CommonRankAndRewardPanel } from "../../../rank/view/CommonRankAndRewardPanel";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { Act363ConfigType, Act363DataType } from "../../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { Act363GiftView, IAct363GiftViewData } from "./Act363GiftView";
import { Act363GrowView, IAct363GrowViewData } from "./Act363GrowView";
import { Act363EventType, TreeStage } from "./ActView363";



@RefClass
export class ActView1363 extends ActivityBaseView {
    protected _treeImg: GameSprite;
    private _ButtonGift: GameButton;
    private _ButtonReward: GameButton;
    private _ButtonHelp: GameButton;
    private _ButtonRank: GameButton;
    private _fertilizerBtn: GameButton;
    private _cutBtn: GameButton;
    private _waterBtn: GameButton;
    private _pestBtn: GameButton;
    private _curNum: GameLabel;
    private _heroDynamicModel: HeroDynamicModel;
    private _eventEffect: GameSpine;

    private _numEffect: GameSpine;
    private _eventGroup: cc.Node;
    private _rewardRed: GameSprite;
    private _numUpTxt: GameLabel;
    private _eventSurplusNum: GameLabel;
    private _sp_use: GameSpine;
    private _bigestSp: GameSpine;
    protected _residentSp: GameSpine;

    private _curReward: SClientReward_GameDef_S2C;

    private _numUpEffectInitY: number;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/363/ActView1363";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._treeImg = this.ResBase.getComponent("treeImg", GameSprite);
        this._ButtonGift = this.ResBase.getComponent("ButtonGift", GameButton);
        this._ButtonReward = this.ResBase.getComponent("ButtonReward", GameButton);
        this._ButtonHelp = this.ResBase.getComponent("ButtonHelp", GameButton);
        this._ButtonRank = this.ResBase.getComponent("ButtonRank", GameButton);
        this._fertilizerBtn = this.ResBase.getComponent("fertilizerBtn", GameButton);
        this._cutBtn = this.ResBase.getComponent("cutBtn", GameButton);
        this._waterBtn = this.ResBase.getComponent("waterBtn", GameButton);
        this._pestBtn = this.ResBase.getComponent("pestBtn", GameButton);
        this._curNum = this.ResBase.getComponent("curNum", GameLabel);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._heroDynamicModel.qualityLevel = MODEL_QUALITY.LOW;
        // this._heroDynamicModel.code = 41000310;

        this._eventEffect = this.ResBase.getComponent("eventEffect", GameSpine);

        this._numEffect = this.ResBase.getComponent("numEffect", GameSpine);
        this._numEffect.play('shuijingqiu', true);
        this._eventGroup = this.ResBase.getNode("eventGroup");
        this._rewardRed = this.ResBase.getComponent("rewardRed", GameSprite);
        this._numUpTxt = this.ResBase.getComponent("numUpTxt", GameLabel);
        this._numUpEffectInitY = this._numUpTxt.node.y;
        this._eventSurplusNum = this.ResBase.getComponent("eventSurplusNum", GameLabel);
        this._sp_use = this.ResBase.getComponent("sp_use", GameSpine);
        this._bigestSp = this.ResBase.getComponent("bigestSp", GameSpine);
        this._residentSp = this.ResBase.getComponent("residentSp", GameSpine);

    }

    protected addEvents(): void {
        super.addEvents();
        this._ButtonGift.addListener(BtnEventType.OnTouchTap, this._onGiftBtnClick, this);
        this._ButtonReward.addListener(BtnEventType.OnTouchTap, this._onRewardBtnClick, this);
        this._ButtonHelp.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._ButtonRank.addListener(BtnEventType.OnTouchTap, this._onRankBtnClick, this);
        this._fertilizerBtn.addListener(BtnEventType.OnTouchTap, this._onFertilizerBtnClick, this);
        this._cutBtn.addListener(BtnEventType.OnTouchTap, this._onCutBtnClick, this);
        this._waterBtn.addListener(BtnEventType.OnTouchTap, this._onWaterBtnClick, this);
        this._pestBtn.addListener(BtnEventType.OnTouchTap, this._onPestBtnClick, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._opCallBack, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._ButtonGift.removeListener(BtnEventType.OnTouchTap, this._onGiftBtnClick, this);
        this._ButtonReward.removeListener(BtnEventType.OnTouchTap, this._onRewardBtnClick, this);
        this._ButtonHelp.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._ButtonRank.removeListener(BtnEventType.OnTouchTap, this._onRankBtnClick, this);
        this._fertilizerBtn.removeListener(BtnEventType.OnTouchTap, this._onFertilizerBtnClick, this);
        this._cutBtn.removeListener(BtnEventType.OnTouchTap, this._onCutBtnClick, this);
        this._waterBtn.removeListener(BtnEventType.OnTouchTap, this._onWaterBtnClick, this);
        this._pestBtn.removeListener(BtnEventType.OnTouchTap, this._onPestBtnClick, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._opCallBack, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);

        this._closeClear();
        this._sp_use.setCompleteListener(null)
        this._sp_use.node.active = false
        this._bigestSp.node.active = false
        this._bigestSp.setCompleteListener(null)
        this.stopTween_view()
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        this.stopTween_view()
        this.runTween_view()
        this._ButtonGift.node.active = false

        this._sp_use.node.active = false
        this._bigestSp.node.active = false
        let avaCode = this.info.config.t_const.model_pf
        if (avaCode) {
            let model = AvatarLO.get(avaCode).model
            this._heroDynamicModel.model = ResPathUtils.getModelPath(`${model}/${model}`);
        }
        else {
            let model = 'DC_skin_02';
            this._heroDynamicModel.model = ResPathUtils.getModelPath(`${model}/${model}`);
        }
        this._updateTreeImg();
        this._updateGrowNum();
        this._updateBtn();
        this._updateEventSurplusNum();
        this._updateTopBar();
        this._updateGrowGiftRed();

        this._eventGroup.active = true;
        this._eventEffect.node.active = false;
        this._numUpTxt.node.active = false;
    }

    protected _updateTreeImg(): void {
        this._treeImg.source = this._getCurTreeConfig().treeImg;
        let data: Act363DataType = this.data;
        let growNum = data?.score ?? 0;
        let treeStage = this._getTreeStage(growNum);
        let str = ''
        let pos = cc.v2(0, -58)
        if (treeStage == TreeStage.Big) {
            str = 'ui_sanjie_xx'
            pos.x = 3
        }
        else if (treeStage == TreeStage.Small) {
            str = 'ui_yijie_xx'
            pos.x = 3
        }
        else if (treeStage == TreeStage.Middle) {
            str = 'ui_erjie_xx'
        }
        this._residentSp.play(str, true, true)
        this._residentSp.node.setPosition(pos)
    }

    private _updateGrowNum(): void {
        let data: Act363DataType = this.data;
        let growNum = data?.score ?? 0;
        this._curNum.string = growNum.toString();
    }

    private _updateBtn(): void {
        let treeConfig = this._getCurTreeConfig();
        this._fertilizerBtn.node.setPosition(treeConfig.eventPos[0]);
        this._cutBtn.node.setPosition(treeConfig.eventPos[1]);
        this._waterBtn.node.setPosition(treeConfig.eventPos[2]);
        this._pestBtn.node.setPosition(treeConfig.eventPos[3]);

        let data: Act363DataType = this.data;
        let event = data?.events ?? 0;
        this._cutBtn.node.active = MathUtils.checkBit(event, Act363EventType.Cut - 1);
        this._waterBtn.node.active = MathUtils.checkBit(event, Act363EventType.Water - 1);
        this._pestBtn.node.active = MathUtils.checkBit(event, Act363EventType.Pest - 1);
    }

    private _updateEventSurplusNum(): void {
        let data: Act363DataType = this.data;
        let config: Act363ConfigType = this.info?.config;
        let curEventNum = data?.evtNum ?? 0;
        let maxEventNum = config?.t_const?.event_limit ?? 6;
        let surplusNum = maxEventNum - curEventNum;
        this._eventSurplusNum.string = `打理次数：${Mathf.clamp(surplusNum, 0, maxEventNum)}/${maxEventNum}`;
    }

    private _updateTopBar(): void {
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.UPDATE_TOP_RESOURCE_BAR, this.code);
    }

    private _updateGrowGiftRed(): void {
        let config: Act363ConfigType = this.info?.config;
        if (!config) return;

        let red = false;
        if (GuildModule.Ins.isJoinGuild()) {
            let data: Act363DataType = this.data;
            let curNum = data?.score ?? 0;
            for (let i = 0; i < config.t_prog_reward.length; ++i) {
                let value = config.t_prog_reward[i];
                if (curNum >= value.num) {
                    if (!MathUtils.checkBit(data.proRwd ?? 0, value.id - 1)) {
                        red = true;
                        break;
                    }
                }
            }
        }

        this._rewardRed.node.active = red;
    }

    protected _getCurTreeConfig() {
        let data: Act363DataType = this.data;
        let growNum = data?.score ?? 0;
        let treeStage = this._getTreeStage(growNum);
        // 施肥，修剪， 浇水，除虫
        if (treeStage == TreeStage.Small) {
            return {
                treeImg: 'activity/ui/363/xrhd_img_didengji',
                eventPos: [cc.v2(20.5, -234.5), cc.v2(-122, -6), cc.v2(111, 77), cc.v2(-10, 38)],
                eventEffectConfig: {
                    [Act363EventType.Fertilizer]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_tiansha',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Cut]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_jiagu',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Water]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_duiqi',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Pest]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_xiushan',
                        pos: cc.v2(0, 0),
                    },
                },
                // upEffect: {
                //     effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                //     anim: 'ui_lmzs_shifei_03',
                //     pos: cc.v2(10, -150),
                //     scale: 0.25
                // }
            };
        } else if (treeStage == TreeStage.Middle) {
            return {
                treeImg: 'activity/ui/363/xrhd_img_zhongdengji',
                eventPos: [cc.v2(20.5, -138), cc.v2(-212.5, 105.5), cc.v2(162, 78.5), cc.v2(-64, 255.5)],
                eventEffectConfig: {
                    [Act363EventType.Fertilizer]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_tiansha',
                        pos: cc.v2(0, 100),
                    },
                    [Act363EventType.Cut]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_jiagu',
                        pos: cc.v2(0, 100),
                    },
                    [Act363EventType.Water]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_duiqi',
                        pos: cc.v2(0, 100),
                    },
                    [Act363EventType.Pest]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_xiushan',
                        pos: cc.v2(0, 0),
                    },
                },
                // upEffect: {
                //     effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                //     anim: 'ui_lmzs_shifei_03',
                //     pos: cc.v2(20, -100),
                //     scale: 0.6
                // }
            };
        } else {
            return {
                treeImg: 'activity/ui/363/xrhd_img_dadengji',
                eventPos: [cc.v2(-34.5, -116), cc.v2(-212.5, 200.5), cc.v2(162, 173.5), cc.v2(-64, 350.5)],
                eventEffectConfig: {
                    [Act363EventType.Fertilizer]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_tiansha',
                        pos: cc.v2(0, 100),
                    },
                    [Act363EventType.Cut]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_jiagu',
                        pos: cc.v2(0, 100),
                    },
                    [Act363EventType.Water]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_duiqi',
                        pos: cc.v2(0, 100),
                    },
                    [Act363EventType.Pest]: {
                        effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                        anim: 'ui_sanjie_xiushan',
                        pos: cc.v2(0, 100),
                    },
                },
                // upEffect: {
                //     effectSource: 'activity/ui/363/spine/1363/ui_chengbao',
                //     anim: 'ui_lmzs_shifei_03',
                //     pos: cc.v2(0, 0),
                //     scale: 1
                // }
            };
        }
    }

    protected _getTreeStage(growNum: number): TreeStage {
        let config: Act363ConfigType = this.info?.config;
        let stage = config?.t_const?.tree_section ?? [2500, 15000];
        if (growNum < stage[0]) {
            return TreeStage.Small;
        } else if (growNum < stage[1]) {
            return TreeStage.Middle;
        } else {
            return TreeStage.Big;
        }
    }

    private _doNumAddEffect(num: number): void {
        this._numUpTxt.string = `+${num}`;
        let tweenNode = this._numUpTxt.node;
        tweenNode.active = true;
        cc.Tween.stopAllByTarget(tweenNode);
        cc.tween(tweenNode)
            .set({ y: this._numUpEffectInitY })
            .to(0.5, { y: this._numUpEffectInitY + 50 })
            .call(() => {
                tweenNode.active = false;
            })
            .start();
    }

    private _opCallBack(target: ActivityModule, args: any[]): void {
        if (!args) return;

        let callInfo: { code: number, eventType: Act363EventType } = args[0][0];
        let code = callInfo.code;
        if (!code || code != this.code) return;

        this._handleReward();
        let s2c: DoCommonOperationR_Activity_S2C = args[1];
        this._curReward = s2c.clientReward;
        EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);

        let oldData: Act363DataType = this.data;
        let newData: Act363DataType = JSON.parse(s2c.info);
        let oldScore = oldData.score ?? 0;
        let newScore = newData.score ?? 0;

        let treeConfig = this._getCurTreeConfig();
        let eventEffectConfig = treeConfig.eventEffectConfig[callInfo.eventType];
        if (eventEffectConfig) {
            this._eventGroup.active = false;

            let oldTreeStage = this._getTreeStage(oldScore);
            let newTreeStage = this._getTreeStage(newScore);
            this._eventEffect.setCompleteListener(() => {
                this._eventEffect.setCompleteListener(null);

                //烟花和扫光一起出现的
                this._sp_use.node.active = true;
                this._sp_use.setCompleteListener(() => {
                    this._sp_use.setCompleteListener(null)
                    this._sp_use.node.active = false
                })
                this._sp_use.play('ui_yanhua', false, true)

                if (newTreeStage != oldTreeStage) {
                    // this._eventEffect.setCompleteListener(() => {
                    //     this._eventEffect.setCompleteListener(null);
                    //    
                    //     this._eventEffect.node.active = false;
                    //     this._eventGroup.active = true;
                    //     this._handleReward();
                    // })
                    // let upEffect = treeConfig.upEffect;
                    // this._eventEffect.source = upEffect.effectSource;
                    // this._eventEffect.play(upEffect.anim, false, true);
                    // this._eventEffect.node.setPosition(upEffect.pos);
                    // this._eventEffect.node.scale = upEffect.scale;
                    // this._eventEffect.timeScale = 2;
                    this._updateTreeImg();
                }

                {
                    this._eventEffect.node.active = false;
                    this._eventGroup.active = true;
                    this._bigestSp.node.active = true
                    this._bigestSp.setCompleteListener(() => {
                        this._bigestSp.node.active = false
                        this._bigestSp.setCompleteListener(null)
                        this._handleReward();
                    })
                    let bigAct = 'ui_erjie_saoguang'
                    let pos = cc.v2(3, 35)
                    if (newTreeStage == TreeStage.Big) {
                        bigAct = 'ui_sanjie_saoguang'
                        pos.y = -7
                    } else if (newTreeStage == TreeStage.Small) {
                        bigAct = 'ui_yijie_saoguang'
                        pos.x = -12
                        pos.y = -75
                    }
                    this._bigestSp.node.setPosition(pos)
                    this._bigestSp.play(bigAct, false, true)
                }
            })
            this._eventEffect.node.active = true;
            this._eventEffect.source = eventEffectConfig.effectSource;
            this._eventEffect.play(eventEffectConfig.anim, false, true);
            this._eventEffect.node.setPosition(eventEffectConfig.pos);
            this._eventEffect.node.scale = 1;
            this._eventEffect.timeScale = 1;
        } else {
            this._updateTreeImg();
            this._handleReward();
            this._eventGroup.active = true;
        }

        if (newScore != oldScore) {
            this._doNumAddEffect(newScore - oldScore);
        }
    }

    private _onDataUpdate(source: any, args: any[]): void {
        let code: number = args && args[0];
        if (!code || code != this.code) return;

        this._updateGrowNum();
        this._updateBtn();
        this._updateEventSurplusNum();
        this._updateTopBar();
        this._updateGrowGiftRed();
    }

    protected _onGiftBtnClick(): void {
        let param: IAct363GiftViewData = {
            actCode: this.code
        }
        UIMgr.Ins.open(Act363GiftView, UILayerType.View, param);
    }

    private _onRewardBtnClick(): void {
        let param: IAct363GrowViewData = {
            actCode: this.code,
            prefix: '建设进度达到'
        }
        UIMgr.Ins.open(Act363GrowView, UILayerType.View, param);
    }

    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
            worldPos: this._ButtonHelp.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    protected _onRankBtnClick(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "Act1363Rank" });
    }

    private _onFertilizerBtnClick(): void {
        this._doOperate(Act363EventType.Fertilizer);
    }

    private _onCutBtnClick(): void {
        this._doOperate(Act363EventType.Cut);
    }

    private _onWaterBtnClick(): void {
        this._doOperate(Act363EventType.Water);
    }

    private _onPestBtnClick(): void {
        this._doOperate(Act363EventType.Pest);
    }

    private _doOperate(type: Act363EventType): void {
        if (!GuildModule.Ins.isJoinGuild()) {
            PopMgr.Ins.show('需加入蝶屋后才能进行建设');
            return;
        }

        switch (type) {
            case Act363EventType.Cut:
            case Act363EventType.Water:
            case Act363EventType.Pest:
                ActivityModule.Ins.doCommonOperation({
                    code: this.code,
                    jsonArgs: JSON.stringify({
                        type: type,
                    })
                }, { eventType: type })
                break;
            case Act363EventType.Fertilizer:
                let config: Act363ConfigType = this.info?.config;
                if (!config) return;

                let itemCode = config.t_const.muck_item;
                let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeItem, code: itemCode, num: 1 }) as ItemDataLoader;
                if (loader.hasNum <= 0) {
                    PopMgr.Ins.show(`${loader.name}不足`);
                    return;
                }
                let param: BagItemUseData = {
                    type: undefined,
                    itemInfo: loader,
                    customUseFunc: (num) => {
                        if (num > 0) {
                            ActivityModule.Ins.doCommonOperation({
                                code: this.code,
                                jsonArgs: JSON.stringify({
                                    type: Act363EventType.Fertilizer,
                                    muck: num
                                })
                            }, { eventType: type })
                        }
                    }
                };
                UIMgr.Ins.open(BagNonselectableItemUsePanel, UILayerType.View, param);
                break;
        }
    }

    private _closeClear(): void {
        this._eventEffect.setCompleteListener(null);

        this._handleReward();
    }

    private _handleReward(): void {
        if (this._curReward) {
            EntityDataParser.Ins.handleClientRewardAndCost(this._curReward, undefined, true);
            this._curReward = undefined;
        }
    }



    private _tween1: cc.Tween = undefined


    private runTween_view() {
        this.stopTween_view();
        this._tween1 = cc.tween(this._cutBtn.node.parent)
            .by(1, { y: 10 })
            .by(1, { y: -10 })
            .union()
            .repeatForever()
            .start()



    }

    private stopTween_view() {
        this._cutBtn.node.parent.setPosition(0, 0)
        if (this._tween1) {
            this._tween1.stop();
            this._tween1 = undefined
        }
    }



}