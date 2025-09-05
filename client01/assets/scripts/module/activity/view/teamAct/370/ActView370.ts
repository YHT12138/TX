import { ListView } from "../../../../../component/ui/list/ListView";
import { CreepLO } from "../../../../../config/CreepLO";
import { HeroLO } from "../../../../../config/HeroLO";
import { BTN_COLOR } from "../../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../../core/popMessage/PopMgr";
import { MsgUtils } from "../../../../../core/utils/MsgUtils";
import { NumberFormatUtils } from "../../../../../core/utils/NumberFormatUtils";
import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../../extension/game/GameButton";
import { GameLabel } from "../../../../../extension/game/GameLabel";
import { GameSpine, MODEL_QUALITY } from "../../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../../../extension/game/RoleSpine";
import { UILayerType } from "../../../../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../../../proxy/proto/CommonProto";
import { Challenge_TeamExpedition_C2S, GetTeamExpeditionRewards_TeamExpedition_C2S, TeamType_TeamExpedition_Enum } from "../../../../../proxy/proto/TeamExpeditionProto";
import { TeamExpeditionProxy } from "../../../../../proxy/proxy/TeamExpeditionProxy";
import { BattleMgr } from "../../../../battle/BattleMgr";
import { BattleModule } from "../../../../battle/BattleModule";

import { BattleShellController } from "../../../../battle/view/BattleShellController";
import { IBattleShellView } from "../../../../battle/view/IBattleShellView";

import { CommonButtonComponent } from "../../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../../../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../../../../hero/HeroModule";
import { NoticeMgr } from "../../../../notice/NoticeMgr";
import { NoticeType } from "../../../../notice/NoticeType";
import { TeamExpeditionModule } from "../../../../TeamExpeditionModule/TeamExpeditionModule";
import { TeamExpeditionModuleEventType } from "../../../../TeamExpeditionModule/TeamExpeditionModuleEventType";
import { TeamPlayerState } from "../../../../TeamExpeditionModule/TeamHallMainView";
import { TeamHelpComp } from "../../../../TeamExpeditionModule/TeamHelpComp";
import { TeamHelpCompEvent } from "../../../../TeamExpeditionModule/TeamHelpCompEvent";
import { TeamMemberItem, TeamMemberItemData } from "../../../../TeamExpeditionModule/TeamMemberItem";
import { ActivityModule } from "../../../ActivityModule";
import { ActivityBaseView } from "../../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../../types/ActivityModuleEventType";
import { ActView370RewardItemCompData } from "./ActView370RewardItemComp";
import { ActView370RewardView } from "./ActView370RewardView";
type ActResConfig = {
    tittleBg: string,
    tittleBgY: number,

    mianBg: string

    tittleLb1FontSize: number,
    tittleLb1Color: string,
    tittleLb1LbOutLineWidth: number,
    tittleLb1Y: number,
    tittleLb1String: string,
    /**是否显示标签 */
    isShowTittleLb1: boolean,


    spine1: string,
    spine1AniName: string,
    spine2: string,
    spine2AniName: string,
    spine3: string,
    spine3AniName: string,
    moduleY: number
}

const useResConfig: { [key: number]: ActResConfig } = {
    [370]: {
        tittleBg: 'activity/ui/teamAct/auto/qdhd_img_biaotoudi',
        tittleBgY: -139,
        tittleLb1FontSize: 72,
        tittleLb1Color: '#FFFCC5',
        tittleLb1LbOutLineWidth: 5,
        tittleLb1Y: -129,
        mianBg: 'activity/ui/teamAct/qdhd_bg_zdtz',
        tittleLb1String: '组队挑战',
        isShowTittleLb1: true,
        spine1: undefined,
        spine1AniName: undefined,
        spine2: undefined,
        spine2AniName: undefined,
        spine3: undefined,
        spine3AniName: undefined,
        moduleY: -155

    },
    [1370]: {
        tittleBg: 'activity/ui/teamAct/auto/xrhd_img_biaotidi',
        tittleBgY: -120,
        tittleLb1FontSize: 40,
        tittleLb1Color: '#fc946b',
        tittleLb1LbOutLineWidth: 3,
        tittleLb1Y: -120,
        mianBg: 'activity/ui/teamAct/xrhd_img_kstz',
        tittleLb1String: '酷暑挑战',
        isShowTittleLb1: true,
        spine1: undefined,
        spine1AniName: undefined,
        spine2: undefined,
        spine2AniName: undefined,
        spine3: undefined,
        spine3AniName: undefined,
        moduleY: -155


    },
    [2370]: {
        tittleBg: 'activity/ui/teamAct/auto/qixi_img_qqtz',
        tittleBgY: -120,
        tittleLb1FontSize: 40,
        tittleLb1Color: '#fc946b',
        tittleLb1LbOutLineWidth: 3,
        tittleLb1Y: -120,
        mianBg: 'activity/ui/teamAct/qixi_bg_qqtz',
        tittleLb1String: '鹊桥挑战',
        isShowTittleLb1: false,
        spine1: 'activity/ui/teamAct/spine/2370/ui_feng',
        spine1AniName: 'ui_feng',
        spine2: 'activity/ui/teamAct/spine/2370/ui_qqtz',
        spine2AniName: 'ui_qqtz',
        spine3: 'activity/ui/teamAct/spine/2370/ui_xingxing',
        spine3AniName: 'ui_xingxing',
        moduleY: -120
    }

}






/**
 * 组队打boss
 */
@RefClass
export class ActView370 extends ActivityBaseView implements IBattleShellView {
    protected _btn_help: GameButton;
    protected _btn_reward: GameButton;
    protected _btn_challenge: CommonButtonComponent;
    protected _model: GameSpine;
    protected _lb_time: cc.Label;
    protected _lb_layers: cc.Label;
    protected _teamHangupNum: cc.Label;
    protected _lb_boss_name: cc.Label;
    protected _killFlag: GameSprite;

    protected _teamName: GameLabel;
    private _battle_layer: cc.Node;
    protected _hasTeam: cc.Node;
    private TeamMainNode: TeamHelpComp;
    private _buttom_content: GameButton;
    private _tittleBg: GameSprite;
    private _titleLb1: cc.Label;
    private _img_bg_1: GameSprite;

    private _spine1: GameSpine;
    private _spine2: GameSpine;
    private _spine3: GameSpine;




    // 当前进行战斗的uuid
    protected _battleUuid: string = "";
    // 当前循环周期配置
    protected curCycleConfig = undefined;
    // curIndex
    protected _curIndex: number = 0;

    protected _challangeData: undefined;

    protected teamParentNode: ListView;

    private _shellController: BattleShellController;

    constructor() {
        super();
        this.skinName = 'activity/prefabs/views/teamAct/370/ActView370'
    }

    init(root: cc.Node): void {
        super.init(root);
        this._btn_help = this.ResBase.getComponent("btn_help", GameButton);
        this._btn_reward = this.ResBase.getComponent("btn_reward", GameButton);
        this._btn_challenge = this.ResBase.getComponent("btn_challenge", CommonButtonComponent);
        this._model = this.ResBase.getComponent("model", GameSpine);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._lb_layers = this.ResBase.getComponent("lb_layers", cc.Label);
        this._lb_boss_name = this.ResBase.getComponent("lb_boss_name", cc.Label);
        this._killFlag = this.ResBase.getComponent("killFlag", GameSprite);

        this._hasTeam = this.ResBase.getNode("hasTeam");
        this.TeamMainNode = this.ResBase.getComponent("TeamMainNode", TeamHelpComp);
        this._teamName = this.ResBase.getComponent("teamName", GameLabel);
        this._teamHangupNum = this.ResBase.getComponent("teamHangupNum", cc.Label);
        this._buttom_content = this.ResBase.getComponent("buttom_content", GameButton);
        this.teamParentNode = this.ResBase.getComponent("teamParentNode", ListView);
        this.teamParentNode.setItemComponent(TeamMemberItem);
        this._battle_layer = this.ResBase.getNode("battle_layer");
        let runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);
        this._shellController = new BattleShellController(runtime);
        this._tittleBg = this.ResBase.getComponent("tittleBg", GameSprite);
        this._titleLb1 = this.ResBase.getComponent("titleLb1", cc.Label);
        this._img_bg_1 = this.ResBase.getComponent("img_bg_1", GameSprite);
        this._spine1 = this.ResBase.getComponent("spine1", GameSpine);
        this._spine2 = this.ResBase.getComponent("spine2", GameSpine);
        this._spine3 = this.ResBase.getComponent("spine3", GameSpine);


    }

    initRunData() {
        super.initRunData();


    }

    addEvents(): void {
        super.addEvents();
        // 挑战
        this._btn_challenge.addListener(BtnEventType.OnTouchEnd, this._onChallengeBarrierBtnHandler, this);

        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
        this._btn_reward.addListener(BtnEventType.OnTouchEnd, this._onRewardDetailBtnHandler, this);
        /**
         * 战斗模块
         */
        // BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.updateModelAndInfo, this);

        this.TeamMainNode.addListener(TeamHelpCompEvent.updateInfo, this.updateTeamInfo, this);

        NoticeMgr.Ins.addNoticeListener(NoticeType.TeamBossReward, this._btn_reward.node, { scale: 0.7 });

        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.BATTLE_START, this.battleStart, this);
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.BATTLE_END, this.battleEnd, this);

        let runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);
        if (!this._shellController.isFocus() && runtime.hasBattle()) {
            this._shellController.link(this, this._battle_layer);
        }

        this._buttom_content.addListener(BtnEventType.OnTouchStart, this.onClick, this);
    }

    removeEvents(): void {
        super.removeEvents();

        this._shellController.unlink(this, BattleMgr.Ins.liveRoot);

        this._btn_challenge.removeListener(BtnEventType.OnTouchEnd, this._onChallengeBarrierBtnHandler, this);

        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
        this._btn_reward.removeListener(BtnEventType.OnTouchEnd, this._onRewardDetailBtnHandler, this);

        // BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.updateModelAndInfo, this);

        this.TeamMainNode.removeListener(TeamHelpCompEvent.updateInfo, this.updateTeamInfo, this);
        NoticeMgr.Ins.removeNoticeListener(NoticeType.TeamBossReward);
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.BATTLE_START, this.battleStart, this);
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.BATTLE_END, this.battleEnd, this);
        this._buttom_content.removeListener(BtnEventType.OnTouchStart, this.onClick, this);
    }


    updateView(args: any): void {
        super.updateView(args);

        let info = this.info;
        let data = this.data;



        if (!info || !data) {
            console.error("没有活动数据，code:", this.code);
            return;
        }

        this.curCycleConfig = this.info.config;
        if (!this.curCycleConfig) {
            console.error("活动数据错误，code:", this.code);
            return;
        }



        let resConfig = useResConfig[this.code] ?? useResConfig[370];
        this._updateRes(resConfig)
        this.TeamMainNode.init({ teamType: TeamType_TeamExpedition_Enum.TeamBoss, TeamChallengeTitleStr: resConfig.tittleLb1String })

        // 倒计时
        this.decorateTimer(this._lb_time);
        // 更新模型或…
        this.updateModelAndInfo()

        let playerState = this.TeamMainNode.getSelfState()
        //确定身份
        if (playerState == TeamPlayerState.unTeam) {
            //无队伍
            this._hasTeam.active = false;
        } else {
            this._hasTeam.active = true;
            let teamInfo = this.TeamMainNode.getTeamInfo();
            if (teamInfo.teamInfo && teamInfo.teamInfo.team) {
                this._teamName.string = teamInfo.teamInfo.team.name;
                //
                let fc = 0;
                let members: TeamMemberItemData[] = [];
                for (let i = 0; i < teamInfo.teamInfo.team.members.length; i++) {
                    let m = teamInfo.teamInfo.team.members[i];
                    members.push({
                        playerInfo: m.baseInfo,
                        labelStr: "",
                        teamType: TeamType_TeamExpedition_Enum.TeamBoss,
                    })
                    fc += m.baseInfo.fightCap;
                }

                if (teamInfo.teamInfo.team.members.length < 3) {
                    for (let j = members.length; j < 3; j++) {
                        members.push({
                            playerInfo: undefined,
                            labelStr: "",
                            teamType: TeamType_TeamExpedition_Enum.TeamBoss,
                        })
                    }
                }

                this._teamHangupNum.string = NumberFormatUtils.formatNumStyle1(fc);
                this.teamParentNode.dataProvider = members;
            } else {
                this._teamHangupNum.string = "0";
                this.teamParentNode.dataProvider = [];
            }
        }
    }


    private _updateRes(resConfig: ActResConfig) {
        this._tittleBg.source = resConfig.tittleBg
        this._tittleBg.node.y = resConfig.tittleBgY
        this._img_bg_1.source = resConfig.mianBg
        if (resConfig.isShowTittleLb1) {
            this._titleLb1.fontSize = resConfig.tittleLb1FontSize
            this._titleLb1.node.color = (new cc.Color()).fromHEX(resConfig.tittleLb1Color)
            let com = this._titleLb1.node.getComponent(cc.LabelOutline)
            if (com) com.width = resConfig.tittleLb1LbOutLineWidth
            this._titleLb1.node.y = resConfig.tittleLb1Y
            this._titleLb1.string = resConfig.tittleLb1String
            this._titleLb1.node.opacity = 255
        }
        else {
            this._titleLb1.node.opacity = 0
        }


        if (resConfig.spine1) {
            this._spine1.node.active = true;
            this._spine1.play(resConfig.spine1AniName, true, true)
        }
        else {
            this._spine1.node.active = false
        }

        if (resConfig.spine2) {
            this._spine2.node.active = true;
            this._spine2.play(resConfig.spine2AniName, true, true)
        }
        else {
            this._spine2.node.active = false
        }


        if (resConfig.spine3) {
            this._spine3.node.active = true;
            this._spine3.play(resConfig.spine3AniName, true, true)
        }
        else {
            this._spine3.node.active = false
        }

        this._model.node.y = resConfig.moduleY


    }

    private updateTeamInfo() {
        this.updateView({});
    }


    private onClick() {
        for (let i = 0; i < this.teamParentNode.content.node.children.length; i++) {
            let n = this.teamParentNode.content.node.children[i];
            let c = n.getComponent(TeamMemberItem);
            if (c.btnNode.active) {
                c.btnNode.active = false;
            }
        }
    }

    /**
     * 更新模型或…
     */
    updateModelAndInfo(args1?, args2?) {
        if (args2 && args2[0]) {
            let code = args2[0]
            if (code != this.code) return
        }



        let heroCfg: HeroLO = null;
        let info = ActivityModule.Ins.getInfo(this.code);

        let teamData = this.TeamMainNode.getTeamInfo();
        this._killFlag.node.active = false;

        if (!teamData) {
            return;
        }
        let data = teamData.teamInfo;

        let playerState = this.TeamMainNode.getSelfState()
        if (playerState == TeamPlayerState.captain) {
            //队长
            this._btn_challenge.color = BTN_COLOR.YELLOW;
        } else {
            this._btn_challenge.color = BTN_COLOR.GRAY;

        }
        let sectionId = 0;
        if (playerState == TeamPlayerState.unTeam) {
            sectionId = teamData.sectionId || 0;
        } else {
            sectionId = data.sectionId;
        }

        this._curIndex = sectionId;
        this._btn_challenge.label.string = i18n("挑战");
        let layerId = this._curIndex + 1;
        if (layerId > this.curCycleConfig.length) {
            this._killFlag.node.active = true
            layerId = this.curCycleConfig.length;
            this._btn_challenge.label.string = i18n("挑战完毕");
            this._btn_challenge.color = BTN_COLOR.GRAY;
        }

        this._lb_layers.string = i18n`当前层数：${layerId}/${this.curCycleConfig.length}`;

        if (this.curCycleConfig[layerId - 1]) {

            let creeps = this.curCycleConfig[layerId - 1][2];
            if (creeps) {
                this._model.node.opacity = 255;
                this._model.node.scaleX = this._model.node.scaleY = 0.8
                let creepsCodeTmpObj = JSON.parse(creeps);
                let creep = creepsCodeTmpObj[0][0];
                creepsCodeTmpObj.forEach(item => {
                    item[1] && (creep = item[0])
                });
                let creepConfig = CreepLO.get(creep);
                creepConfig && (heroCfg = HeroLO.get(creepConfig.heroId));
                if (heroCfg) {
                    let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, creepConfig.heroId) as HeroDataLoader;
                    this._model.setLoadCompletedHandle(() => {
                        this._model.play(ROLE_ACTION.DJ, true, true);
                        this._model.setLoadCompletedHandle(null);
                    });
                    this._model.qualityLevel = MODEL_QUALITY.HIGH;
                    this._model.source = heroDataLoader.model;
                    let preName = 'Boss'
                    this._lb_boss_name.string = i18n`${preName}.${HeroModule.Ins.getHeroNameFromLo(heroCfg)}`;
                    // this._lb_boss_level.string = `Lv.${heroCfg.initStar}`;
                }
            }
        }
    }

    /**
     * 点击挑战
     */
    private _onChallengeBarrierBtnHandler() {
        if (this.data.currentId > this.curCycleConfig.length) {
            PopMgr.Ins.show(i18n("已通关"));
            return;
        }
        let playerState = this.TeamMainNode.getSelfState()
        if (playerState == TeamPlayerState.captain) {
            if (this._curIndex >= this.curCycleConfig.length) {
                MsgUtils.Ins.addMidMsg("挑战完毕")
            } else {
                let c2s = new Challenge_TeamExpedition_C2S();
                c2s.sectionId = this._curIndex + 1;
                TeamExpeditionProxy.Ins.ChallengeRequest(c2s, [this._onChallengeBattleHandler.bind(this)])
            }
        } else {
            MsgUtils.Ins.addMidMsg("只有队长才可以进行挑战")
        }

    }

    private _onChallengeBattleHandler() {

    }



    /**
     * 打开奖励详情
     */
    private _onRewardDetailBtnHandler(): void {
        let teamInfo = this.TeamMainNode.getTeamInfo();
        let targets = teamInfo.targeted || new List<number>();
        let dataList: ActView370RewardItemCompData[] = []
        this.curCycleConfig.forEach((value) => {
            let b: IEntityData[] = []
            value[3].forEach((rew) => {
                b.push({ type: rew[0], code: rew[1], num: rew[2] })
            })
            let a: ActView370RewardItemCompData = {
                rank: `第${value[0]}关`,
                dataList: b,
                id: value[0],
                isGot: targets.indexOf(value[0]) >= 0,
                canGot: teamInfo.sectionId >= value[0],
                callback: (id: number) => {
                    let s2c = new GetTeamExpeditionRewards_TeamExpedition_C2S();
                    s2c.sectionId = id;
                    TeamExpeditionProxy.Ins.GetTeamExpeditionRewardsRequest(s2c, [this.getRewardCallBack.bind(this)])
                }
            }
            dataList.push(a)
        })

        dataList.sort((a, b) => {
            if (!a.isGot && !b.isGot) {
                return a.id - b.id
            } else {
                return a.isGot ? 1 : -1
            }
        })

        UIMgr.Ins.open(ActView370RewardView, UILayerType.View, dataList)
    }


    private getRewardCallBack() {
        if (UIMgr.Ins.isOpen(ActView370RewardView)) {
            this._onRewardDetailBtnHandler();
        }
    }

    private battleStart(target, args) {
        let battleType = args[0];
        if (battleType == EBattleType_Battle_Enum.EBattleTypeTeamExpedition) {
            if (this._shellController.isFocus()) {
                this._shellController.start();
            } else {
                this._shellController.link(this, this._battle_layer);
            }
        }

    }

    private battleEnd(target, args) {

        let battleType = args[0];
        if (battleType == EBattleType_Battle_Enum.EBattleTypeTeamExpedition) {
            this._shellController.unlink(this, BattleMgr.Ins.liveRoot);
        }
    }

    //实现即可，不用自己调用
    public onStartLoadResources(): void {
    }

    public onFinishLoadResources(): void {

    };

    public onBattleFrameShow() {

    };

    public onBattleFrameHide() {

    };

    protected onClose(): void {

        let config = BattleModule.Ins.getConfig(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);
        if (this._shellController) {
            this._shellController.clear(config.isModal);
        }
        super.onClose();
    }
}