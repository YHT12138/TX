import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { StaircaseTowerLO } from "../../config/StaircaseTowerLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView"
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GetCommonRankR_Ranking_S2C, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { EndlessTowerProxy } from "../../proxy/proxy/EndlessTowerProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleVo } from "../battle/vos/BattleVo";
import { CommonModule } from "../common/CommonModule";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityData } from "../common/entites/base/IEntityData";
import { CommonStageInfoView, ICommonStageInfoViewData } from "../common/view/CommonStageInfoView";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { RankModule } from "../rank/RankModule";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { SummonerModelHelpComp } from "../summoner/SummonerModelHelpComp";
import { SummonerSkinModule } from "../summoner/SummonerSkinModule";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { EndlessTowerDayRewView } from "./EndlessTowerDayRewView";
import { EndlessTowerLevelRewView } from "./EndlessTowerLevelRewView";
import { EndlessTowerModule } from "./EndlessTowerModule";
import { EndlessTowerEventType } from "./comp/EndlessTowerEventType";
import { EndlessTowerItemComp, EndlessTowerItemCompData } from "./comp/EndlessTowerItemComp";

@RefClass
export class EndlessTowerView extends BaseView {
    private _scroComp: ScrollerListComponent<EndlessTowerItemCompData>;
    private _btn_close: GameButton;
    private _helpBtn: CommonButtonComponent;
    private _rankNameUse: GameLabel;
    private _lookRankBtn: GameButton;
    private _dayRewBtn: GameButton;
    private _challengeBtn: CommonButtonComponent;
    private _summonerModel: GameSpine;
    private _rewardBtn: GameButton;
    private _rewBtnUseIcon: GameSprite;
    //基准点，与主角同高
    private _widYNode: cc.Node;
    private _achieveLb: GameLabel;

    //原始位置//scaley=正数
    private _oriPos: cc.Vec2 = new cc.Vec2(-250, -50);
    //scaley=负数
    private _rightPos: cc.Vec2 = new cc.Vec2(230, 220);
    //scaley正数
    private _leftPos: cc.Vec2 = new cc.Vec2(-220, 220);

    private _modelScale: number = 0.2;



    //记录移动前的位置，
    private _movePrePos: cc.Vec3 = undefined;

    private _timerOutScro: NodeJS.Timeout = undefined;
    private _modelTween: cc.Tween<cc.Node> = undefined;
    private _scroTween: cc.Tween<cc.Node> = undefined;


    private _isMoveIng: boolean = false;

    public constructor() {
        super()
        this.skinName = 'endlessTower/prefab/endlessTowerView';
        this.isOpaque = true;

    }
    public init(root: cc.Node) {
        super.init(root)
        this._scroComp = this.ResBase.getComponent("content", ScrollerListComponent);
        this._scroComp.setItemComponent(EndlessTowerItemComp)
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._rankNameUse = this.ResBase.getComponent("rankNameUse", GameLabel);
        this._lookRankBtn = this.ResBase.getComponent("lookRankBtn", GameButton);
        this._dayRewBtn = this.ResBase.getComponent("dayRewBtn", GameButton);

        this._challengeBtn = this.ResBase.getComponent("challengeBtn", CommonButtonComponent);
        this._summonerModel = this.ResBase.getComponent("summonerModel", GameSpine);
        let comp123 = this._summonerModel.getComponent(SummonerModelHelpComp) ?? this._summonerModel.addComponent(SummonerModelHelpComp);
        this._rewardBtn = this.ResBase.getComponent("rewardBtn", GameButton);
        this._rewBtnUseIcon = this.ResBase.getComponent("rewBtnUseIcon", GameSprite);
        this._widYNode = this.ResBase.getNode("widYNode");
        this._achieveLb = this.ResBase.getComponent("achieveLb", GameLabel);

    }

    public updateView(args: any): void {
        this._clearInfo();
        this._updateTowerList();
        this._updateRank();
        this._updateAchieveIcon();

    }

    private _updateTowerList() {

        //从大到小排序，再跳转到当前的页签
        let dataList: EndlessTowerItemCompData[] = [];
        let levelConfig = StaircaseTowerLO.store;
        levelConfig.foreach((key, value) => {
            let oneData: EndlessTowerItemCompData = {
                levelConfig: value
            }
            dataList.push(oneData)
        })

        dataList.sort((b, a) => {
            return a.levelConfig.id - b.levelConfig.id;
        })

        let curPassLevel = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;
        let curIndex = dataList.length - curPassLevel - 1;
        this._scroComp.dataProvider = dataList;
        this._timerOutScro = setTimeout(() => {
            this._scroComp.scrollToIndex(curIndex);
            this._clearTimerScro();
            this._timerOutScro = setTimeout(() => {
                this._updateModel();
                this.checkPosition(0.1);
                this._clearTimerScro();
            }, 100);
        }, 100);
    }

    //校验基准点的位置与主角位置差距，用动作移动过去
    private checkPosition(forceTime?: number) {
        this._scroComp.scrollerView.enabled = false;
        let widY = this._widYNode.y;
        let summonerY = this._summonerModel.node.y;
        let off = summonerY - widY;

        //偏移有最小值，不能小于界面的一半；
        let minHeight = this._scroComp.scrollerView.node.height / 2;
        let curContentY = this._scroComp.content.y;
        if (curContentY - off < minHeight) {
            off = curContentY - minHeight;
        }
        this._stopScroTween();
        this._stopModelTween();

        if (off == 0) {
            //已经到顶了不需要滚动
            this._isMoveIng = false;
            return
        }


        if (forceTime == undefined) {
            forceTime = Math.abs(off / 1000)
        }
        this._scroTween = cc.tween(this._scroComp.content)
            .by(forceTime, { y: -off })
            .call(() => {
                //@ts-ignore
                this._scroComp.onScrollerChange();
                this._stopScroTween();
            })
            .start()


        this._modelTween = cc.tween(this._summonerModel.node)
            .by(forceTime, { y: -off })
            .call(() => {
                this._isMoveIng = false;
                this._stopModelTween();
            })
            .start()

    }

    private _updateAchieveIcon() {
        //可以领取的成就奖励的第一个，没有就下一个，全部领取完毕就最后一个
        let passId = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;
        let hasGet = EndlessTowerModule.Ins.challengeInfo?.achieveReward ?? new List();
        let source = '';

        let config = EndlessTowerModule.Ins.getAllAchievement();
        let keys = Object.keys(config);
        if (keys.length == hasGet.length) {
            //全部领取完毕
            let cccc: number[][] = config[keys[keys.length - 1]];
            let loader = EntityDataLoader.Ins.getDataLoader({ type: cccc[0][0], code: cccc[0][1], num: cccc[0][2] });
            source = loader.icon;
            this._achieveLb.string = i18n('达标奖励');
        }
        else {
            for (let i = 0; i < keys.length; i++) {
                let value = keys[i];
                let level = Number(value);
                if (passId >= level && hasGet && !hasGet.contains(level)) {
                    let cccc: number[][] = config[level];
                    let loader = EntityDataLoader.Ins.getDataLoader({ type: cccc[0][0], code: cccc[0][1], num: cccc[0][2] });
                    source = loader.icon;
                    this._achieveLb.string = i18n('可领取');
                    break;
                }
            }
            if (!source) {
                //显示下一个
                let min = Number.MAX_VALUE;
                for (let i = 0; i < keys.length; i++) {
                    let value = keys[i];
                    let level = Number(value);
                    if (level < min && passId < level && hasGet && !hasGet.contains(level)) {
                        min = level
                        let cccc: number[][] = config[level];
                        let loader = EntityDataLoader.Ins.getDataLoader({ type: cccc[0][0], code: cccc[0][1], num: cccc[0][2] });
                        source = loader.icon;
                        this._achieveLb.string = i18n`差${min - passId}层`;
                        break;
                    }
                }

            }
        }
        this._rewBtnUseIcon.source = source;
    }


    private _updateRank() {
        let rank1Name1 = i18n('虚位以待');
        let rank1Name2 = i18n('虚位以待');
        let rank1Name3 = i18n('虚位以待');
        this._rankNameUse.string = `${rank1Name1}\n${rank1Name2}\n${rank1Name3}`;

        RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeEndlessTower, RankingSubType_Ranking_Enum.Zero, 0, (info: GetCommonRankR_Ranking_S2C) => {
            if (info.err > 0) {
                return;
            }
            if (info.ranks && info.ranks.length > 0) {
                for (let i = 0; i < 3; i++) {
                    let one = info.ranks.get(i)
                    if (one) {
                        if (i == 0) {
                            rank1Name1 = one.playerBaseInfo.name;
                        }
                        else if (i == 1) {
                            rank1Name2 = one.playerBaseInfo.name;
                        }
                        else {
                            rank1Name3 = one.playerBaseInfo.name;
                        }
                    }
                }
            }
            this._rankNameUse.string = `${rank1Name1}\n${rank1Name2}\n${rank1Name3}`;
        });
    }



    private _updateModel() {
        this._summonerModel.qualityLevel = MODEL_QUALITY.HIGH;
        let summonerSource = SummonerUtils.getSummonerSkinPath();
        this._summonerModel.source = summonerSource;
        this._summonerModel.play(ROLE_ACTION.DJ, true, true);
        this._summonerModel.node.scale = this._modelScale;


        let curPassLevel = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;
        let fakePos: cc.Vec2 = undefined;
        let scaleY = 1;
        if (curPassLevel == 0) {
            fakePos = this._oriPos;
        }
        else if (curPassLevel % 2 == 1) {
            //朝左边
            scaleY = -1;
            fakePos = this._rightPos;
        }
        else if (curPassLevel % 2 == 0) {
            fakePos = this._leftPos;
        }
        //找到当前对应的节点
        let children = this._scroComp.content.children;
        for (let i = 0; i < children.length; i++) {
            let one = children[i];
            let oneLevel = one.getComponent(EndlessTowerItemComp).data.levelConfig.id;
            if ((oneLevel == curPassLevel) || (oneLevel == 1 && curPassLevel == 0)) {
                fakePos = one.convertToWorldSpaceAR(fakePos);
                fakePos = this._summonerModel.node.parent.convertToNodeSpaceAR(fakePos);
                this._summonerModel.node.setPosition(fakePos);
                this._summonerModel.node.scaleX = scaleY * this._modelScale;
                break;
            }
        }
    }

    private _clearTimerScro() {
        if (this._timerOutScro) {
            clearTimeout(this._timerOutScro);
            this._timerOutScro = undefined;
        }
    }

    private _stopModelTween() {
        if (this._modelTween) {
            this._modelTween.stop();
            this._modelTween = undefined;
        }
    }
    private _stopScroTween() {
        if (this._scroTween) {
            this._scroTween.stop();
            this._scroTween = undefined;
        }
    }


    private _clearInfo() {
        this._clearTimerScro();

        this._stopModelTween();
        this._stopScroTween();

        this._movePrePos = undefined;
        this._isMoveIng = false;
    }

    protected addEvents(): void {
        this._btn_close.addListener(BtnEventType.OnTouchEnd, this._closeFun, this);
        this._helpBtn.addListener(BtnEventType.OnTouchEnd, this._onBtnHelpTap, this);
        this._lookRankBtn.addListener(BtnEventType.OnTouchEnd, this._openRankView, this);
        this._challengeBtn.addListener(BtnEventType.OnTouchEnd, this._moveToBossChallenge, this);
        this._rewardBtn.addListener(BtnEventType.OnTouchEnd, this._openAchieveView, this);
        this._dayRewBtn.addListener(BtnEventType.OnTouchEnd, this._dayRewBtnFun, this);
        EndlessTowerModule.Ins.addListener(EndlessTowerEventType.updateAchievement, this._updateAchieveIcon, this);



        NoticeMgr.Ins.addNoticeListener(NoticeType.EndlessTowerDayRew, this._dayRewBtn.node, { x: 40, y: 30 });
        NoticeMgr.Ins.addNoticeListener(NoticeType.EndlessTowerAchievement, this._rewardBtn.node, { x: 40, y: 30 });


        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeEndlessTower);
    }

    protected removeEvents(): void {
        this._clearInfo();
        this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._closeFun, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this._onBtnHelpTap, this);
        this._lookRankBtn.removeListener(BtnEventType.OnTouchEnd, this._openRankView, this);
        this._challengeBtn.removeListener(BtnEventType.OnTouchEnd, this._moveToBossChallenge, this);
        this._rewardBtn.removeListener(BtnEventType.OnTouchEnd, this._openAchieveView, this);
        this._dayRewBtn.removeListener(BtnEventType.OnTouchEnd, this._dayRewBtnFun, this);
        EndlessTowerModule.Ins.removeListener(EndlessTowerEventType.updateAchievement, this._updateAchieveIcon, this);

        NoticeMgr.Ins.removeNoticeListener(NoticeType.EndlessTowerDayRew);
        NoticeMgr.Ins.removeNoticeListener(NoticeType.EndlessTowerAchievement);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeEndlessTower);
    }

    private _onCloseBattleResultView(target: BattleModule, args: any[]): void {
        let battleVo: BattleVo = args[0];
        if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeEndlessTower) {
            if (battleVo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                //怪物消失，玩家行走到下一层;
                let curPassLevel = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;
                let children = this._scroComp.content.children;
                for (let i = 0; i < children.length; i++) {
                    let one = children[i];
                    let comp = one.getComponent(EndlessTowerItemComp)
                    let oneLevel = comp.data.levelConfig.id;
                    if (oneLevel == curPassLevel) {
                        comp.passFun();
                        break;
                    }
                }
                this._levelPassMove();
                this._updateAchieveIcon();
                this._updateRank();
            }
            else {
                //玩家回到原点
                this._updateModel();
                this._isMoveIng = false;
            }
        }
    }

    private _levelPassMove() {
        this._stopModelTween();
        let curPassLevel = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;
        let fakePos: cc.Vec2 = undefined;
        let scaleY = 1;
        if (curPassLevel == 0) {
            fakePos = this._oriPos;
        }
        else if (curPassLevel % 2 == 1) {
            //朝左边
            scaleY = -1;
            fakePos = this._rightPos;
        }
        else if (curPassLevel % 2 == 0) {
            fakePos = this._leftPos;
        }

        //找到当前对应的节点
        let children = this._scroComp.content.children;
        for (let i = 0; i < children.length; i++) {
            let one = children[i];
            let oneLevel = one.getComponent(EndlessTowerItemComp).data.levelConfig.id;
            if (oneLevel == curPassLevel) {
                fakePos = one.convertToWorldSpaceAR(fakePos);
                fakePos = this._summonerModel.node.parent.convertToNodeSpaceAR(fakePos);
                this._modelTween = cc.tween(this._summonerModel.node)
                    .call(() => {
                        this._summonerModel.play(ROLE_ACTION.PB, true, true);
                    })
                    .to(0.9, { x: fakePos.x, y: fakePos.y })
                    .call(() => {
                        this._summonerModel.play(ROLE_ACTION.DJ, true, true);
                        this._summonerModel.node.scaleY = this._modelScale;
                        this._summonerModel.node.scaleX = this._modelScale * scaleY;
                        this._stopModelTween();
                        this.checkPosition();
                    })
                    .start();
                break;
            }
        }
    }

    private _dayRewBtnFun() {
        let info = EndlessTowerModule.Ins.challengeInfo?.dailyReward;
        let levelC = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;
        if (info && levelC != 0) {
            let level = info.level;
            if (level == 0) {
                level = levelC;
            }
            let rew = EndlessTowerModule.Ins.getDayRewByLevel(level);
            if (rew && rew.length > 0) {
                UIMgr.Ins.open(EndlessTowerDayRewView, UILayerType.View);
                return;
            }
        }
        PopMgr.Ins.show(i18n('暂无可领取奖励'));
    }


    protected _closeFun(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        this.close()
    }

    private _onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.EndlessTower,
            worldPos: undefined,
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    private _openRankView() {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "EndlessTower" });
    }

    //移动到怪物面前，打开挑战界面
    private _moveToBossChallenge() {
        if (this._isMoveIng) {
            return
        }
        this._isMoveIng = true;
        this._stopModelTween();
        this._dealyChallenge();
    }

    private _dealyChallenge() {
        //模型走动，碰面后打开界面，
        let curPassLevel = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;

        let maxLevel = this._scroComp.dataProvider[0].levelConfig.id;
        if (curPassLevel >= maxLevel) {
            PopMgr.Ins.show(i18n('已通关'));
            this._isMoveIng = false;
            return
        }

        this._movePrePos = this._summonerModel.node.position;

        //找到当前对应的节点
        let children = this._scroComp.content.children;
        for (let i = 0; i < children.length; i++) {
            let one = children[i];
            let comp = one.getComponent(EndlessTowerItemComp);
            let oneLevel = comp.data.levelConfig.id;
            if (oneLevel == curPassLevel + 1) {
                let fakePos = comp.bossSpine.node.position;
                if (curPassLevel % 2 == 1) {
                    fakePos.x += 60;
                    fakePos.y -= 20;
                }
                else if (curPassLevel % 2 == 0) {
                    fakePos.x -= 60;
                    fakePos.y -= 20;
                }
                fakePos = one.convertToWorldSpaceAR(fakePos);
                fakePos = this._summonerModel.node.parent.convertToNodeSpaceAR(fakePos);
                this._modelTween = cc.tween(this._summonerModel.node)
                    .call(() => {
                        this._summonerModel.play(ROLE_ACTION.PB, true, true);
                    })
                    .to(0.9, { position: fakePos })
                    .call(() => {
                        this._summonerModel.play(ROLE_ACTION.DJ, true, true);
                        this._openChallengeView();
                        this._stopModelTween();
                    })
                    .start();
                break;
            }
        }
    }

    //打开挑战界面
    private _openChallengeView() {
        let curPassLevel = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;
        let nextConfig = StaircaseTowerLO.get(curPassLevel + 1);
        if (!nextConfig) {
            return;
        }

        let creepDic = new Dictionary<number, string>();
        let creep: number[][] = JSON.parse(nextConfig.creep);
        creep.forEach((value, index) => {
            creepDic.setValue(index + 1, JSON.stringify(value));
        })

        let rewInfo: IEntityData[] = [];
        let passRew = EndlessTowerModule.Ins.getPassRewByLevel(nextConfig.id);
        passRew.forEach((value) => {
            let c: IEntityData = {
                type: value[0],
                code: value[1],
                num: value[2],
            }
            rewInfo.push(c);
        })

        let data: ICommonStageInfoViewData = {
            creeps: creepDic,
            rewardList: rewInfo,
            fightCapacity: nextConfig.fightCapacity,
            challengeCB: this._challengeProxy.bind(this),
            isShowFormationBtn: true,
            viewCloseFun: () => {
                if (this._movePrePos) {
                    this._summonerModel.node.setPosition(this._movePrePos);
                    this._movePrePos = undefined;
                    this._isMoveIng = false;
                }
                else {
                    this._updateModel();
                }
            }
        }

        UIMgr.Ins.open(CommonStageInfoView, UILayerType.View, data);
    }

    //挑战服务器请求
    private _challengeProxy(): boolean {
        EndlessTowerProxy.Ins.EndlessTowerBattleRequest();
        return true
    }


    private _openAchieveView() {
        UIMgr.Ins.open(EndlessTowerLevelRewView, UILayerType.View);
    }
}