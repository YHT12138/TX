/*
 * @Author: yg
 * @Date: 2022/11/25
 * @Description: 排位赛匹配界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BattleRecord_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { QualifyingProxy } from "../../../proxy/proxy/QualifyingProxy";
import { BattleModule } from "../../battle/BattleModule";
import { BattleTeamModule } from "../../battleTeam/BattleTeamModule";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { PlayerModule } from "../../player/PlayerModule";
import { SummonerModelHelpComp } from "../../summoner/SummonerModelHelpComp";
import { SummonerUtils } from "../../summoner/utils/SummonerUtils";
import { QualifyingMatchingComp } from "../items/QualifyingMatchingComp";
import { QualifyingStageItem } from "../items/QualifyingStageItem";
import { QualifyingModule } from "../QualifyingModule";
import { QualifyingRecordKeyStr } from "../types/QualifyingEnum";
import { QualifyingModuleEventType } from "../types/QualifyingModuleEventType";
import { QualifyingUtils } from "../utils/QualifyingUtils";

export const MatchAnimTime = 3;
export const AutoCloseTime = 5;

export interface IQualifyingMatchViewData {
    isModel?: boolean;
}

@RefClass
export class QualifyingMatchView extends BaseView {
    private _leftPlayerSpine: GameSpine;
    private _rightPlayerSpine: GameSpine;
    private _leftPlayerBottom: cc.Node;
    private _leftPlayerName: cc.Label;
    private _leftPlayerGrade: cc.Label;
    private _leftPlayerHeroList: ListView;
    private _rightPlayerBottom: cc.Node;
    private _rightPlayerName: cc.Label;
    private _rightPlayerGrade: cc.Label;
    private _rightPlayerHeroList: ListView;
    private _countDownTips: cc.Label;
    private _touchBtn: GameButton;
    private _tipsGp: cc.Node;
    private _leftQualifyingStageItem: QualifyingStageItem;
    private _rightQualifyingStageItem: QualifyingStageItem;
    private _vsEffect: GameSprite;
    private _viewBg: GameSprite;
    private _bottomBg: GameSprite;
    private _rightPlayerScroll: QualifyingMatchingComp;
    //private _titleEffect: GameSpine;
    private _rightPlayerEffect: GameSpine;
    private _leftPlayerEffect: GameSpine;
    private _leftPlayerHeroList2: ListView;
    private _rightPlayerHeroList2: ListView;

    private _countDownTimer: number;
    private _leftTime: number;

    private _forceCloseTimer: number;
    private _isMatchEnd: boolean;

    private _record: BattleRecord_GameDef_S2C;

    private _param: IQualifyingMatchViewData;

    private _curRecord: BattleRecord_GameDef_S2C;

    public constructor() {
        super();
        this.skinName = "qualifying/prefabs/qualifyingMatchView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._leftPlayerSpine = this.ResBase.getComponent("leftPlayerSpine", GameSpine);
        let comp123 = this._leftPlayerSpine.getComponent(SummonerModelHelpComp) ?? this._leftPlayerSpine.addComponent(SummonerModelHelpComp);
        this._rightPlayerSpine = this.ResBase.getComponent("rightPlayerSpine", GameSpine);
        let comp124 = this._rightPlayerSpine.getComponent(SummonerModelHelpComp) ?? this._rightPlayerSpine.addComponent(SummonerModelHelpComp);

        this._leftPlayerBottom = this.ResBase.getNode("leftPlayerBottom");
        this._leftPlayerName = this.ResBase.getComponent("leftPlayerName", cc.Label);
        this._leftPlayerGrade = this.ResBase.getComponent("leftPlayerGrade", cc.Label);
        this._leftPlayerHeroList = this.ResBase.getComponent("leftPlayerHeroList", ListView);
        this._leftPlayerHeroList.setItemComponent(BaseItem);
        this._rightPlayerBottom = this.ResBase.getNode("rightPlayerBottom");
        this._rightPlayerName = this.ResBase.getComponent("rightPlayerName", cc.Label);
        this._rightPlayerGrade = this.ResBase.getComponent("rightPlayerGrade", cc.Label);
        this._rightPlayerHeroList = this.ResBase.getComponent("rightPlayerHeroList", ListView);
        this._rightPlayerHeroList.setItemComponent(BaseItem);
        this._countDownTips = this.ResBase.getComponent("countDownTips", cc.Label);
        this._touchBtn = this.ResBase.getComponent("touchBtn", GameButton);
        this._tipsGp = this.ResBase.getNode("tipsGp");
        this._leftQualifyingStageItem = this.ResBase.getComponent("leftQualifyingStageItem", QualifyingStageItem);
        this._rightQualifyingStageItem = this.ResBase.getComponent("rightQualifyingStageItem", QualifyingStageItem);
        this._vsEffect = this.ResBase.getComponent("vsEffect", GameSprite);
        this._viewBg = this.ResBase.getComponent("viewBg", GameSprite);
        this._bottomBg = this.ResBase.getComponent("bottomBg", GameSprite);
        this._rightPlayerScroll = this.ResBase.getComponent("rightPlayerScroll", QualifyingMatchingComp);
        //this._titleEffect = this.ResBase.getComponent("titleEffect", GameSpine);
        this._rightPlayerEffect = this.ResBase.getComponent("rightPlayerEffect", GameSpine);
        this._leftPlayerEffect = this.ResBase.getComponent("leftPlayerEffect", GameSpine);
        this._leftPlayerHeroList2 = this.ResBase.getComponent("leftPlayerHeroList2", ListView);
        this._leftPlayerHeroList2.setItemComponent(BaseItem);
        this._rightPlayerHeroList2 = this.ResBase.getComponent("rightPlayerHeroList2", ListView);
        this._rightPlayerHeroList2.setItemComponent(BaseItem);

        this._leftQualifyingStageItem.showStageNameBg = false;
        this._leftQualifyingStageItem.showStageName = false;
        this._leftQualifyingStageItem.stageNameFontSize = 50;
        this._rightQualifyingStageItem.showStageNameBg = false;
        this._rightQualifyingStageItem.showStageName = false;
        this._rightQualifyingStageItem.stageNameFontSize = 50;
    }

    protected addEvents(): void {
        super.addEvents();
        this._touchBtn.addListener(BtnEventType.OnTouchTap, this._onTouchBtnClick, this);

        QualifyingModule.Ins.addListener(QualifyingModuleEventType.BattleRecordUpdate, this._onBattleRecordUpdate, this);
        QualifyingModule.Ins.addListener(QualifyingModuleEventType.MatchFail, this._onMatchFail, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._touchBtn.removeListener(BtnEventType.OnTouchTap, this._onTouchBtnClick, this);

        QualifyingModule.Ins.removeListener(QualifyingModuleEventType.BattleRecordUpdate, this._onBattleRecordUpdate, this);
        QualifyingModule.Ins.removeListener(QualifyingModuleEventType.MatchFail, this._onMatchFail, this);
    }

    public updateView(arg?: IQualifyingMatchViewData): void {
        super.updateView(arg);
        this._param = arg;

        this._updateMyInfo();
        this._doOpenAnim();
        this._isMatchEnd = false;
        this._leftTime = AutoCloseTime;
        this._record = undefined;
    }

    private _doOpenAnim(): void {
        this._viewBg.node.active = false;
        this._bottomBg.node.active = false;
        this._vsEffect.node.active = false;
        this._leftPlayerBottom.active = false;
        this._rightPlayerBottom.active = false;
        this._tipsGp.active = false;
        this._rightPlayerScroll.node.active = false;
        this._rightPlayerSpine.source = '';

        //this._titleEffect.play('ui_paiweisai_1_01', false, true);
        //this._leftPlayerEffect.play('ui_paiweisai_1_03', false, true);
        //this._rightPlayerEffect.play('ui_paiweisai_1_04', false, true);
        //this._leftPlayerEffect.setCompleteListener(() => {
            //this._leftPlayerEffect.setCompleteListener(null);
            this._viewBg.node.active = true;
            this._bottomBg.node.active = true;
            this._leftPlayerBottom.active = true;
            this._doRightPlayerAnim();

            let battleConfig = BattleModule.Ins.getConfig(EBattleType_Battle_Enum.EBattleTypeQualifying);
            battleConfig.isModal = this._param?.isModel ?? false;
            QualifyingProxy.Ins.StartMatchRequest([]);
            // 防卡死
            this._clearForceCloseTimer();
            this._forceCloseTimer = TimeMgr.Ins.callLater(AutoCloseTime + MatchAnimTime + 2, () => {
                this.close();
            })
        //})
    }

    private _doRightPlayerAnim(): void {
        this._rightPlayerScroll.node.active = true;
    }

    private _updateMyInfo(): void {
        let info = QualifyingModule.Ins.info;
        let level = info?.level ?? 1;
        let grade = info?.grade ?? 0;
        this._leftQualifyingStageItem.level = level;
        this._leftPlayerName.string = PlayerModule.Ins.playerInfo.name;
        // this._leftPlayerGrade.string = `积分：${grade}`;
        this._leftPlayerGrade.string = QualifyingUtils.getLevelName(level);

        this._leftPlayerSpine.qualityLevel = SummonerUtils.getSummonerModelQuality();
        this._leftPlayerSpine.play(ROLE_ACTION.DJ, true);
        this._leftPlayerSpine.source = SummonerUtils.getSummonerSkinPath();

        let heros = BattleTeamModule.Ins.getOnPosHerosInfo(MODULE_Common_Enum.Qualifying);
        let listData: IEntityData[] = [];
        let listData2: IEntityData[] = [];
        heros.forEach((hero) => {
            let data: IEntityData = { type: EEntityType_Common_Enum.EEntityTypeHero, code: hero.code, originData: hero };
            if (listData.length < 3) {
                listData.push(data);
            } else {
                listData2.push(data);
            }
        });
        this._leftPlayerHeroList.dataProvider = listData;
        this._leftPlayerHeroList2.dataProvider = listData2;
    }

    private _updateEnemyInfo(record: BattleRecord_GameDef_S2C): void {
        if (record) {
            this._record = record;
            let defenceKeyStr: QualifyingRecordKeyStr = JSON.parse(this._record.defenceKeyStr);
            this._rightQualifyingStageItem.level = defenceKeyStr.oldLevel;
            this._rightPlayerName.string = this._record.defenceBaseInfo.name;
            // this._rightPlayerGrade.string = `积分：${defenceKeyStr.oldGrade}`;
            this._rightPlayerGrade.string = QualifyingUtils.getLevelName(defenceKeyStr.oldLevel);

            this._rightPlayerSpine.qualityLevel = SummonerUtils.getSummonerModelQuality();
            this._rightPlayerSpine.play(ROLE_ACTION.DJ, true);
            this._rightPlayerSpine.source = SummonerUtils.getSummonerSkinPath(this._record.defenceBaseInfo.dermaCode);

            let heros = this._record.defenceTeam;
            let listData: IEntityData[] = [];
            let listData2: IEntityData[] = [];
            heros?.forEach((hero) => {
                let data: IEntityData = { type: EEntityType_Common_Enum.EEntityTypeHero, code: hero.code, originData: hero };
                if (listData.length < 3) {
                    listData.push(data);
                } else {
                    listData2.push(data);
                }
            });
            this._rightPlayerHeroList.dataProvider = listData;
            this._rightPlayerHeroList2.dataProvider = listData2;
        }
    }

    private _updateTime(): void {
        if (this._leftTime <= 0) {
            this.close();
        } else {
            this._countDownTips.string = i18n`${this._leftTime}s后自动开始比赛`;
            this._leftTime--;
        }
    }

    private _startBattle(): void {
        if (this._record) {
            QualifyingModule.Ins.dispatchEvent(QualifyingModuleEventType.StartBattle, this._record.battleUuid);
        }
    }

    private _onBattleRecordUpdate(target: QualifyingModule, args: any[]): void {
        this._curRecord = args[0];
        TimeMgr.Ins.callLater(MatchAnimTime, this._onMatchSucc.bind(this));
    }

    private _onMatchSucc(): void {
        this._tipsGp.active = true;
        this._clearCountDownTimer();
        this._countDownTimer = TimeMgr.Ins.callInterval(1, this._updateTime.bind(this));
        this._updateTime();

        this._rightPlayerScroll.node.active = false;
        this._rightPlayerBottom.active = true;
        this._updateEnemyInfo(this._curRecord);

        this._vsEffect.node.active = true;
        //this._vsEffect.play('ui_paiweisai_1_02', false, true);
        this._isMatchEnd = true;
    }

    private _onMatchFail(): void {
        TimeMgr.Ins.callLater(MatchAnimTime, () => {
            PopMgr.Ins.show('暂无可挑战的对手，请稍后！');
            this.close();
        });
    }

    private _onTouchBtnClick(): void {
        if (this._isMatchEnd) {
            this.close();
        }
    }

    private _clearCountDownTimer(): void {
        if (this._countDownTimer) {
            TimeMgr.Ins.remove(this._countDownTimer);
            this._countDownTimer = undefined;
        }
    }

    private _clearForceCloseTimer(): void {
        if (this._forceCloseTimer) {
            TimeMgr.Ins.remove(this._forceCloseTimer);
            this._forceCloseTimer = undefined;
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clearCountDownTimer();
        this._clearForceCloseTimer();
        this._startBattle();
    }
}