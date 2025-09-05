
import { BaseItem } from "../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../config/ConstLO";
import { EightDiagramChapterLO } from "../../config/EightDiagramChapterLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameRichText } from "../../extension/game/GameRichText";
import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { ROLE_ACTION, RoleSpine } from "../../extension/game/RoleSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EightDiagramProxy } from "../../proxy/proxy/EightDiagramProxy";
import { CommonModule } from "../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityData } from "../common/entites/base/IEntityData";
import { PlayerModule } from "../player/PlayerModule";
import { SummonerModelHelpComp } from "../summoner/SummonerModelHelpComp";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { EightDMainView } from "./EightDMainView";
import { EightDOriAttView } from "./EightDOriAttView";
import { EightDiagramEventType } from "./EightDiagramEventType";
import { EightDiagramModule } from "./EightDiagramModule";



@RefClass
export class EightDEntranceView extends BaseView {
    private _hpNum: GameLabel;
    private _actNum: GameLabel;
    private _hero_model: RoleSpine;
    private _boxTime: GameLabel;
    private _btn_help: CommonButtonComponent;
    private _back_btn: CommonButtonComponent;
    private _rewTipsLb: GameRichText;
    private _ScrollView_reward: ScrollerListComponent<IEntityData>;
    private _oriAttrBtn: GameButton;
    private _boxMainNode: cc.Node;
    private _boxSp1: GameSpine;
    private _boxSp2: GameSpine;


    private _challenge_btn_1: GameButton;
    private _dxlx_img_qipao: cc.Node;
    private _bossModel: GameSpine;
    private _curLevelLb: GameLabel;

    private _timerHangUp: NodeJS.Timer = undefined;
    private _modelTween: cc.Tween = undefined;

    protected init(root: cc.Node): void {
        super.init(root)
        this._back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);

        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._hero_model = this.ResBase.getComponent("hero_model", RoleSpine);
        let comp123 = this._hero_model.getComponent(SummonerModelHelpComp) ?? this._hero_model.addComponent(SummonerModelHelpComp);
        this._boxTime = this.ResBase.getComponent("boxTime", GameLabel);
        this._actNum = this.ResBase.getComponent("actNum", GameLabel);
        this._hpNum = this.ResBase.getComponent("hpNum", GameLabel);
        this._rewTipsLb = this.ResBase.getComponent("rewTipsLb", GameRichText);
        this._curLevelLb = this.ResBase.getComponent("curLevelLb", GameLabel);
        this._ScrollView_reward = this.ResBase.getComponent("ScrollView_reward", ScrollerListComponent);
        this._ScrollView_reward.setItemComponent(BaseItem);
        this._oriAttrBtn = this.ResBase.getComponent("oriAttrBtn", GameButton);
        this._boxSp1 = this.ResBase.getComponent("boxSp1", GameSpine);
        this._boxSp2 = this.ResBase.getComponent("boxSp2", GameSpine);


        this._challenge_btn_1 = this.ResBase.getComponent("challenge_btn", GameButton);
        this._dxlx_img_qipao = this.ResBase.getNode("dxlx_img_qipao");
        this._bossModel = this.ResBase.getComponent("bossModel", GameSpine);
        this._boxMainNode = this.ResBase.getNode("boxMainNode");
        this._boxSp2.play('ui_dxlx_sx_man', true, false);

    }

    constructor() {
        super()
        this.skinName = 'EightDiagram/prefab/eightDEntranceView';
        this.isOpaque = true;
    }




    public initRunData(args?: any): void {
        if (args && args.change) {
            this._clearInfo();
            this._updatePlayerHpAndAct();
            this._updateModel();
            this._updateHangUpRewNode();
            //隐藏通关奖励，播放切换动画，，然后再更新奖励和模型
            this._oriBossSpine();
            this._modelTween = cc.tween(this._bossModel.node)
                .to(0.8, { rotation: 360 * 4, x: -400, y: 500, scale: 0 })
                .union()
                .call(() => {
                    this._stopTween();
                    this._changeBoss();
                })
                .start()
        }
        else {
            this._myUpdateView();
        }
    }

    private _changeBoss() {
        this._modelTween = cc.tween(this._bossModel.node)
            .set({ x: 0, y: 270, rotation: 0, scale: 0 })
            .to(0.8, { x: 0, y: 0, scale: 0.8 })
            .call(() => {
                this._stopTween();
                this._updatePassRewNode();
            })
            .start()
    }


    //还原boss
    private _oriBossSpine() {
        this._bossModel.node.scale = 0.8;
        this._bossModel.node.setPosition(0, 0);
        this._bossModel.node.rotation = 0;
    }


    private _myUpdateView(): void {
        this._clearInfo();
        this._updatePlayerHpAndAct();
        this._updateModel();
        this._updateHangUpRewNode();
        this._updatePassRewNode();
    }

    private _clearInfo() {
        this._stopHangUpTimer();
        this._stopTween();
    }

    private _stopTween() {
        if (this._modelTween) {
            this._modelTween.stop();
            this._modelTween = undefined;
        }
    }

    private _stopHangUpTimer() {
        if (this._timerHangUp) {
            clearInterval(this._timerHangUp);
            this._timerHangUp = undefined;
        }
    }

    private _updatePassRewNode() {
        let mainInfo = EightDiagramModule.Ins.mainData;
        let curLevel = mainInfo?.chapterInfo?.chapterCode;
        if (curLevel < 1) curLevel = 1;
        this._curLevelLb.string = `第\n${curLevel}\n章`;

        this._bossModel.node.active = true;
        this._bossModel.qualityLevel = MODEL_QUALITY.LOW;
        this._bossModel.source = 'model/QBT_01/QBT_01';//`model/${bossInfo.model}/${bossInfo.model}`;
        this._bossModel.play(ROLE_ACTION.DJ, true, false);
        this._oriBossSpine();


        let levelInfo = EightDiagramChapterLO.get(curLevel);
        let showRew: number[][] = JSON.parse(levelInfo.showRewards);
        let dataList: IEntityData[] = [];
        showRew.forEach((value) => {
            let one: IEntityData = {
                type: value[0],
                code: value[1],
                num: value[2]
            }
            dataList.push(one);
        })
        this._ScrollView_reward.dataProvider = dataList;
        let interval = levelInfo.interval;
        if (mainInfo?.chapterInfo?.chapterCode <= 1) {
            let maxC = ConstLO.get("EightDiagramHangUpRewards");
            if (maxC && maxC.constValue) {
                let one = JSON.parse(maxC.constValue);
                interval = one[0];
            };
        }
        let baseNum = Math.floor(24 * 60 * 60 / levelInfo.interval);
        let rewInfo: number[][] = JSON.parse(levelInfo.hangUpRewards);
        baseNum *= rewInfo[0][2];
        let itemLoader = EntityDataLoader.Ins.getDataLoader({ type: rewInfo[0][0], code: rewInfo[0][1] });
        this._rewTipsLb.string = `<color=#82deef>通关后挂机效率提升为</c><color=#82deef>约${baseNum}个${itemLoader.name}/天</color>`;
    }

    private _updateHangUpRewNode() {
        this._stopHangUpTimer();
        let mainInfo = EightDiagramModule.Ins.mainData;
        let max = 24 * 60 * 60;
        let maxC = ConstLO.get("EightDiagramHangUpLimit");
        if (maxC && maxC.constValue) {
            max = JSON.parse(maxC.constValue);
        }
        let preDt = mainInfo.lGetDt;
        let curDt = TimerManager.Ins.getServerTime(false);
        let passTime = curDt - preDt;
        passTime = Math.min(passTime, max);
        this._boxTime.string = `挂机时长:${TimerManager.Ins.getFormatBySecond1(passTime)}`;
        this._dxlx_img_qipao.active = passTime >= max;
        this._boxSp2.node.active = passTime >= max;
        if (EightDiagramModule.Ins.mainData?.rewards) {
            this._boxSp1.node.active = true;
        }
        else {
            this._boxSp1.node.active = false;
        }

        this._timerHangUp = setInterval(() => {
            if (passTime >= max) {
                this._stopHangUpTimer();
                return;
            }
            passTime++;
            this._dxlx_img_qipao.active = passTime >= max;
            this._boxSp2.node.active = passTime >= max;
            this._boxTime.string = `挂机时长:${TimerManager.Ins.getFormatBySecond1(passTime)}`;
        }, 1000);
    }

    private _updatePlayerHpAndAct() {
        let mainInfo = EightDiagramModule.Ins.mainData;
        let hpNum = 0;
        let actNum = 0;
        if (mainInfo?.chapterInfo.chapterCode && mainInfo?.chapterInfo.life) {
            hpNum = mainInfo?.chapterInfo.life ?? 0;
            actNum = mainInfo?.chapterInfo.atk ?? 0;
        }
        else {
            //读表
            let oriAttrDataList = EightDiagramModule.Ins.oriAttrDataList;
            let fightCap = PlayerModule.Ins.playerInfo.fightCap;
            for (let i = 0; i < oriAttrDataList.length; i++) {
                let one = oriAttrDataList[i];
                if (fightCap >= one.fightNum) {
                    hpNum = one.hpNum;
                    actNum = one.actNum;
                }
                else { break; }
            }
        }
        this._hpNum.string = `${hpNum}`;
        this._actNum.string = `${actNum}`;
    }

    private _updateModel() {
        this._hero_model.source = SummonerUtils.getSummonerSkinPath();
    }

    private _openHelpView() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.EightDiagram,
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _closeView() {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        this.close();

    }

    private _openOriAttView() {
        UIMgr.Ins.open(EightDOriAttView, UILayerType.View);
    }

    private _receiveHangUoReward() {
        EightDiagramProxy.Ins.GetHangUpRewardsRequest();

    }

    private _enterGameView() {
        if (EightDiagramModule.Ins.isPassGame()) {
            PopMgr.Ins.show('已通关全部关卡');
        }
        else {
            UIMgr.Ins.open(EightDMainView, UILayerType.View);
        }

        // this.close();
    }


    protected addEvents(): void {
        this._back_btn.addListener(BtnEventType.OnTouchEnd, this._closeView, this);
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this._openHelpView, this);
        this._oriAttrBtn.addListener(BtnEventType.OnTouchEnd, this._openOriAttView, this);
        this._challenge_btn_1.addListener(BtnEventType.OnTouchEnd, this._enterGameView, this);

        this._boxMainNode.on(cc.Node.EventType.TOUCH_END, this._receiveHangUoReward, this);



        EightDiagramModule.Ins.addListener(EightDiagramEventType.receiveHangupRew, this._updateHangUpRewNode, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.giveUp, this.updateView, this);

    }

    protected removeEvents(): void {
        this._back_btn.removeListener(BtnEventType.OnTouchEnd, this._closeView, this);
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this._openHelpView, this);
        this._oriAttrBtn.removeListener(BtnEventType.OnTouchEnd, this._openOriAttView, this);
        this._challenge_btn_1.removeListener(BtnEventType.OnTouchEnd, this._enterGameView, this);

        this._boxMainNode.off(cc.Node.EventType.TOUCH_END, this._receiveHangUoReward, this);


        EightDiagramModule.Ins.removeListener(EightDiagramEventType.receiveHangupRew, this._updateHangUpRewNode, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.giveUp, this.updateView, this);

        this._clearInfo();
    }






}