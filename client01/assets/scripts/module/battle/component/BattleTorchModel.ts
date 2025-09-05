import { VehiclesLO } from '../../../config/VehiclesLO';
import { TimerManager } from '../../../core/manager/TimerManager';
import { UIMgr } from '../../../core/manager/UIMgr';
import { ResPathUtils } from '../../../core/utils/ResPathUtils';
import { UnlockMgr } from '../../../core/utils/UnlockMgr';
import { BtnEventType } from '../../../extension/components/GameBtn/BtnEventType';
import { GameButton } from '../../../extension/game/GameButton';
import { GameSpine, MODEL_QUALITY } from '../../../extension/game/GameSpine';
import { GameSprite } from '../../../extension/game/GameSprite';
import { EaseType } from '../../../extension/view/types/EaseType';
import { UILayerType } from '../../../extension/view/types/UILayerType';
import { EaseUtils } from '../../../extension/view/utils/EaseUtils';
import { EBattleType_Battle_Enum } from '../../../proxy/proto/BattleProto';
import { MODULE_Common_Enum } from '../../../proxy/proto/CommonProto';
import { TournamentModule } from '../../Tournament/TournamentModule';
import { TournamentModuleEventType } from '../../Tournament/TournamentModuleEventType';
import { HangUpModule } from '../../hangup/HangUpModule';
import { HangUpModuleEventType } from '../../hangup/HangUpModuleEventType';
import { HangupTorchView } from '../../hangup/HangupTorchView';
import { HorseModule } from '../../horse/HorseModule';
import { HorseEventType } from '../../horse/comp/HorseEventType';
import { SummonerModelHelpComp } from '../../summoner/SummonerModelHelpComp';
import { BattleUpdateFlowFlag } from '../define/BattleClientDef';
import { BattleBaseModel } from './BattleBaseModel';
const { ccclass, property, menu } = cc._decorator;

const TORCH_ATTACK_ANIMATION_NAME = "gongji" //gongji2
const TORCH_STAND_ANIMATION_NAME = "daiji"

@ccclass
@menu("业务组件/Battle/BattleTorchModel")
export class BattleTorchModel extends BattleBaseModel {

    @property(GameSpine)
    model: GameSpine = undefined;

    @property(GameSprite)
    horseLow: GameSprite = null;

    @property(GameSpine)
    horseHight: GameSpine = null;

    @property(GameButton)
    btn: GameButton = undefined;

    @property(GameButton)
    food_pop_btn: GameButton = undefined;

    @property(GameSprite)
    food_pop_icon: GameSprite = undefined;

    @property(cc.Label)
    lb_rate: cc.Label = undefined;

    @property(cc.Label)
    lb_name: cc.Label = undefined;

    @property(cc.Label)
    lb_time: cc.Label = undefined;

    _tween: cc.Tween = undefined;

    _skillCode: number = 0;
    _auto: boolean = false;
    _showCD: boolean = false;

    _code: number = -1;

    private _hasAddListener: boolean = false;

    onDataChanged() {
        let forceUpdate = this.updateModel();
        this.updatePosition();
        this.updateAuto(forceUpdate);

        if (!this._hasAddListener) {
            if (this._data.battleType == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
                HangUpModule.Ins.addListener(HangUpModuleEventType.HangupTorchItemChanged, this.updateTip, this);
                HangUpModule.Ins.addListener(HangUpModuleEventType.TurretInfoUpdate, this.updateCD, this);
            } else if (this._data.battleType == EBattleType_Battle_Enum.EBattleTypeHangUpCompetition) {
                TournamentModule.Ins.addListener(TournamentModuleEventType.HangupTorchItemChanged, this.updateTip, this);
                TournamentModule.Ins.addListener(TournamentModuleEventType.TurretInfoUpdate, this.updateCD, this);
            }
            this._hasAddListener = true;
        }
    }


    //刷新模型与大小
    private updateModel() {
        let updateFlag = false;
        if (this._data.updateFlag & BattleUpdateFlowFlag.MODLE) {
            if (this._code != 1) {
                this.model.qualityLevel = MODEL_QUALITY.LOW
                let newPath = "model/" + this._data.model + "/" + this._data.model;
                console.log("torchmodel --  newPath",newPath);
                if (this.model.source != newPath) {
                    if (this._data.isModelMulTex) {
                        this.model.qualityLevel = MODEL_QUALITY.LOW;
                    } else {
                        this.model.qualityLevel = MODEL_QUALITY.NORMAL;
                    }
                    this.model.source = newPath;
                }
                let horseSource = HorseModule.Ins.getCurWearHorseSource();
                if (horseSource[0] != this.horseHight.source || horseSource[1] != this.horseLow.source) {
                    this._updateHorse();
                }
                updateFlag = true;
            }
            this._data.updateFlag &= ~BattleUpdateFlowFlag.MODLE;
        }
        return updateFlag;
    }

    //将宠物spine换成图片
    private _updateHorse() {
        let horseCode = HorseModule.Ins.getSummonerHorseCode();
        HorseModule.Ins.updateHorseModuleByCodeSprite(horseCode, this.horseLow, this.horseHight);
        //HorseModule.Ins.updateHorseModuleByCode(horseCode, this.horseLow, this.horseHight);
        //HorseModule.Ins.hideSummonerShadow(this.model);
    }

    private updatePosition() {
        if (this._data.updateFlag & BattleUpdateFlowFlag.POSITION) {
            this.node.setPosition(this._data.pos)
            this.node.zIndex = 1000 - this._data.pos.y;
            this._data.updateFlag &= ~BattleUpdateFlowFlag.POSITION;
        }
    }

    private updateAuto(forceUpdate: boolean) {
        if (this._auto != this._data.enable || forceUpdate) {
            this._auto = this._data.enable;
            if (this._auto) {

                this.playArction(TORCH_ATTACK_ANIMATION_NAME, true)
            } else {

                // this.node_rate.active = false;
                this.playArction(TORCH_STAND_ANIMATION_NAME, true)
            }
            this.updateTip();

            this._showCD = this._data.endTime > TimerManager.Ins.getServerTime();

            if (this._showCD) {
                this.updateTime()
            } else {
                this.lb_time.string = ""
            }
        }
    }

    updateTip() {
        if (!this.food_pop_icon) return;
        this.food_pop_icon.node.stopAllActions();
        if (this._data.battleType != EBattleType_Battle_Enum.EBattleTypeHangUpCompetition && !this.isBackground && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpSystemTurret, false).allow) {
            if (!this._auto) {
                if (HangUpModule.Ins.checkHasTorchItem()) {
                    this.food_pop_icon.node.scale = 1;
                    cc.tween(this.food_pop_icon.node)
                        .repeatForever(
                            cc.tween(this.food_pop_icon.node)
                                .set({ rotation: 0, scale: 1 })
                                .parallel(
                                    cc.tween(this.food_pop_icon.node)
                                        .to(0.15, { scale: 1.3 }, EaseUtils.GetEaseData(EaseType.OutBack))
                                        .to(0.25, { scale: 1 }, EaseUtils.GetEaseData(EaseType.OutBack))
                                        .delay(0.8),
                                    cc.tween(this.food_pop_icon.node)
                                        .delay(0.4)
                                        .to(0.05, { rotation: 20 })
                                        .to(0.1, { rotation: -5 })
                                        .to(0.1, { rotation: 20 })
                                        .to(0.1, { rotation: -5 })
                                        .to(0.05, { rotation: 0 })
                                        .delay(0.4)
                                )

                        ).start();
                    this.food_pop_btn.node.active = true;
                } else {

                    this.food_pop_icon.node.scale = 1;
                    this.food_pop_icon.node.rotation = 0;

                    let offset = 10;
                    let dur = 0.7;

                    cc.tween(this.food_pop_icon.node)
                        .set({ rotation: 0, scale: 1 })
                        .to(dur, { rotation: -5, y: offset }, EaseUtils.GetEaseData(EaseType.OutQuad))
                        .to(dur, { rotation: 0, y: 0 }, EaseUtils.GetEaseData(EaseType.InQuad))
                        .to(dur, { rotation: -5, y: offset }, EaseUtils.GetEaseData(EaseType.OutQuad))
                        .to(dur, { rotation: 0, y: 0 }, EaseUtils.GetEaseData(EaseType.InQuad))
                        .union()
                        .repeatForever()
                        .start();


                    this.food_pop_btn.node.active = true;
                }
            } else {
                this.food_pop_btn.node.active = false;
            }
        } else {
            this.food_pop_btn.node.active = false;
        }
    }

    private _lastAction = ""
    private _loopAction = "";

    tigger(action: string, timeScale: number = 1, timeScaleReset?: boolean, mix?: number) {
        if (action == "idle") {
            if (!this._auto) {
                this.playArction(TORCH_STAND_ANIMATION_NAME, true);
            }
        } else if (action == "run") {
            this.playArction("paobu", true);
        } else if (action == "attack") {
            if (!this._auto) {
                this.playArction(TORCH_ATTACK_ANIMATION_NAME, false);
            }
        }
    }


    playArction(name: string, isLoop: boolean = false, mix: number = 0) {
        if (this.isBackground) {
            this._lastAction = name;
            return;
        }

        if (this._loopAction != name) {
            this.model.play(name, isLoop, true, 0);
            if (isLoop) {
                this._loopAction = name;
            } else {
                this._loopAction = ""
            }
        }
    }

    yellSkill(skillID: number) {
        // this.effect.enabled = false;
    }

    private onClick() {


        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpSystemTurret, false).allow) {
            UIMgr.Ins.open(HangupTorchView, UILayerType.View, { battleType: this._data.battleType });

        }
    }

    private updateTime() {
        let ct = TimerManager.Ins.getServerTime();
        let cd = this._data.endTime - ct
        this.lb_time.string = TimerManager.Ins.getFormatBySecond1(Math.max(cd, 0));

        if (cd < 0) {
            this._data.enable = false;
            this.updateAuto(true);
        }
    }

    private _upcd: number = 1;
    update(dt: number): void {
        if (this._showCD) {
            this._upcd -= dt;
            if (this._upcd < 0) {
                this.updateTime()
            }
        }
    }


    private getCurTurret() {
        if (this._data.battleType == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
            let info = HangUpModule.Ins.challengeInfo;
            if (info) {
                return info.turretList;
            }
        } else if (this._data.battleType == EBattleType_Battle_Enum.EBattleTypeHangUpCompetition) {
            let info = TournamentModule.Ins.challengeInfo;
            if (info) {
                return info.turretList;
            }
        }
    }

    updateCD() {

        let turret = this.getCurTurret();


        if (this._data && turret) {
            this._data.endTime = turret.endDt;
            let ct = TimerManager.Ins.getServerTime();
            this._showCD = this._data.endTime > ct
            if (!this._data.enable) {
                //已经失效， 时间更新
                let leftTime = this._data.endTime - ct
                if (leftTime > 0) {
                    if (this._data.battleType == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
                        this._data.enable = true;
                    }
                    this.updateAuto(true);
                }
            }
        }
    }

    private _mixConfig = [
        {
            from: "gongji3",
            to: "daiji",
            mix: 0.2,
        },
        {
            from: "gongji3",
            to: "gongji3",
            mix: 0.1,
        }
    ]


    protected onTimeScaleChanged() {
        this.model.timeScale = this._timeScale;
        for (let i = 0; i < this._mixConfig.length; i++) {
            let d = this._mixConfig[i];
            this.model.setMix(d.from, d.to, d.mix / this._timeScale);
        }
    }

    reset() {
        // this._timeScale = 1;
        // this._code = -1;
        // this._upcd = 1;
        // this._curTrackEntryName = "";
    }

    play() { };

    pause() { };

    playComplete(a) {
        if (this._auto) {
            if (this._loopAction != TORCH_ATTACK_ANIMATION_NAME) {
                this.playArction(TORCH_ATTACK_ANIMATION_NAME)
            }
        } else {
            this.tigger("idle");
        }
    }

    completeHandler() {

        if (this.isBackground) {
            this.model.enabled = false;
        } else {
            this.model.enabled = true;
        }

        HorseModule.Ins.hideSummonerShadow(this.model);
        this.setTimeScale(this._timeScale);
    }

    onBackgroundChanged() {
        if (!this.isBackground) {
            this.model.enabled = true;
            if (this._lastAction != "") {
                this.playArction(this._lastAction);
                this._lastAction = ""
            }
            this.updateTip();
        } else {
            this.food_pop_btn.node.stopAllActions();
            this.model.enabled = false;
        }
    }

    onEnter() {
        this.btn.addListener(BtnEventType.OnTouchTap, this.onClick, this);
        this.model.setCompleteListener(this.playComplete.bind(this))
        this.model.setLoadCompletedHandle(this.completeHandler.bind(this))

        this.food_pop_btn.addListener(BtnEventType.OnTouchTap, this.onClick, this);
        if (this.model) {
            let comp = this.model.getComponent(SummonerModelHelpComp) ?? this.model.addComponent(SummonerModelHelpComp);
        }

        HorseModule.Ins.addListener(HorseEventType.summonerWear, this._updateHorse, this);

        this._auto = false;
    }

    onExit() {
        this.model.setCompleteListener(undefined)
        this.model.setLoadCompletedHandle(undefined)
        this.btn.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
        HorseModule.Ins.removeListener(HorseEventType.summonerWear, this._updateHorse, this);


        if (this._hasAddListener) {
            if (this._data.battleType == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
                HangUpModule.Ins.removeListener(HangUpModuleEventType.HangupTorchItemChanged, this.updateTip, this);
                HangUpModule.Ins.removeListener(HangUpModuleEventType.TurretInfoUpdate, this.updateCD, this);
            } else if (this._data.battleType == EBattleType_Battle_Enum.EBattleTypeHangUpCompetition) {
                TournamentModule.Ins.removeListener(TournamentModuleEventType.HangupTorchItemChanged, this.updateTip, this);
                TournamentModule.Ins.removeListener(TournamentModuleEventType.TurretInfoUpdate, this.updateCD, this);
            }
            this._hasAddListener = false;
        }

        this.food_pop_btn.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
        this.food_pop_btn.node.stopAllActions();
        if (this.food_pop_icon) {
            this.food_pop_icon.node.stopAllActions();
        }
    }

    onDestroy() {

    }

}