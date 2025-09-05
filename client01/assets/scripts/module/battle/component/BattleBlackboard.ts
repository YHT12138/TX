
import { Dictionary } from '../../../extension/basecore/Dictionary';
import { BattleHUD } from './BattleHUD';
import { BattleData, BattleTeamData, BattleEntityData, BuffData } from '../data/BattleDataDefine';
import { CameraController } from '../../../component/camera/CameraController';
import { Blackboard } from '../../../core/behavior_tree/base/Blackboard';
import { SkillVo } from '../../../core/behavior_tree/BehaviorGloableDef';
import { EffectManager } from '../../../core/behavior_tree/componets/effect/EffectManager';
import { List } from '../../../extension/basecore/List';
import { BattleStateEvents } from '../events/BattleStateEvents';
import { BattleModule } from '../BattleModule';
import { BattleUtils } from '../utils/BattleUtils';
import { BattleAIMode, BattleCampPosType, BattleEntityType, BattleUpdateFlowFlag, BATTLE_ENTITY_EVENT } from '../define/BattleClientDef';
import { EBattleSide_Battle_Enum } from '../../../proxy/proto/BattleProto';
import { IBattleAIListener } from './IBattleAIListener';
import { DirectionType } from '../../../core/behavior_tree/types/DirectionType';
import { PosUtils } from '../../../core/utils/PosUtils';
import { ExpressionParser } from '../../../extension/basecore/ExpressionParser';
import { BattleExpressionFuntion } from '../BattleExpressionFuntion';

const { ccclass, property, menu } = cc._decorator;

/**
 * 黑板信息
 * 为了省事、显示层与黑板写在一起
 * @export
 * @class BattleBlackboard
 * @extends {BattleBlackboard}
 */

@ccclass
@menu("业务组件/Battle/BattleBlackboard")
export class BattleBlackboard extends Blackboard {

    //hud管理组件
    @property(cc.Node)
    hudNode: cc.Node = undefined;

    @property(CameraController)
    camera: CameraController = undefined;

    protected hud!: BattleHUD;
    protected _effectManager !: EffectManager;

    battleData: BattleData = new BattleData();
    teamDatas: Dictionary<number, BattleTeamData> = new Dictionary<number, BattleTeamData>();
    entityDatas: Dictionary<number, BattleEntityData> = new Dictionary<number, BattleEntityData>();
    private _expressParser: ExpressionParser = new ExpressionParser();

    _timeScale: number = 1;

    onLoad() {
        this.hud = this.hudNode.getComponent(BattleHUD);
        this.effectMgr = this.hudNode.getComponent(EffectManager);
        BattleExpressionFuntion(this._expressParser);
    }

    setData(statusData: BattleData, teams: List<BattleTeamData>, entities: List<BattleEntityData>) {
        this.battleData.reset();
        this.teamDatas.clear();
        this.entityDatas.clear();

        //初始化数据
        this.battleData.set(statusData);

        for (let i = 0; i < teams.length; i++) {
            let team = teams.get(i);
            this.teamDatas.add(team.playerId, team);
        }

        for (let i = 0; i < entities.length; i++) {
            let entity = entities.get(i);
            this.entityDatas.add(entity.entityId, entity);
        }

        // console.log("重新清理");
        let scenePos = PosUtils.Ins.implXYZ(0, 0, 0);
        this.setScenePos(scenePos)
        this.updateBattleInfo();
        this.updateTeamsHpInfo();
        this.updateEntities();
        this.focusEntites(new List<number>());
        this.node.emit(BattleStateEvents.Ready);
        PosUtils.Ins.recover(scenePos);
    }

    //一下是提供给行为树的黑板函数
    public getSceneBgPos(): cc.Vec3 {
        return this.hud.getSceneBgPos();
    }

    public setScenePos(pos: cc.Vec3) {
        this.hud.setScenePos(pos);
    }

    public setBattleRound(round: number) {
        this.battleData.round = round;
        this.updateBattleInfo()
        //更新传承卡
        this.updateMagicalActive();
    }

    public getBattleRound(): number {
        return this.battleData.round
    }

    public getEntityData(entityID: number): BattleEntityData {
        return this.entityDatas.getValue(entityID);
    }


    public setEntityMoveSpeed(entityID: number, speed: number): void {
        //速度表示朝向暂时不处理吧
        if (Math.abs(speed) < 0.00001) {
            //待机
            this.playAction(entityID, "idle", 1, true, 0);
        } else {
            this.playAction(entityID, "run", 1, true, 0);
        }
    }

    public getEnitiyScale(entityID: number): number {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            return data.scale;
        }
        return 0.5;
    }

    public getEntitySkinType(entityID: number): number {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            return data.skinType;
        }
        return 0;
    }


    public getEntityPos(entityID: number, out?: cc.Vec3): cc.Vec3 {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            return PosUtils.Ins.impl(data.pos, out);
        }
        let campPos = this.getEntityCampPosType(entityID)
        return BattleUtils.GetPosByID(entityID, this.battleData.posConfigType, campPos, out);
    }

    public getEntityInitPos(entityID: number, out?: cc.Vec3): cc.Vec3 | undefined {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            return PosUtils.Ins.impl(data.initPos, out);
        }
        let campPos = this.getEntityCampPosType(entityID)
        return BattleUtils.GetPosByID(entityID, this.battleData.posConfigType, campPos, out);
    }

    public setEntityPos(entityID: number, pos: cc.Vec3) {
        let data = this.entityDatas.getValue(entityID);
        if (data && pos) {
            data.pos.set(pos);
            data.updateFlag |= BattleUpdateFlowFlag.POSITION;
            this.hud.updateEntity(data);
        }
    }

    public setEntityDirection(entityID: number, direction: DirectionType): void {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            data.direction = direction;
            data.updateFlag |= BattleUpdateFlowFlag.POSITION;
            this.hud.updateEntity(data);
        }
    }

    public setEntityEnable(entityID: number, value: boolean) {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            data.enable = value;
            data.updateFlag |= BattleUpdateFlowFlag.VISIBLE;
            this.hud.updateEntity(data);
        }
    }

    public setEntityVisible(entityID: number, visible: boolean) {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            data.visible = visible;
            data.updateFlag |= BattleUpdateFlowFlag.VISIBLE;
            this.hud.updateEntity(data);
        }
    }

    public setEntityOpatity(entityID: number, opacity: number): void {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            //暂时不受数据控制
            this.hud.updateEntityOpacity(data, opacity);
        }
    }

    public playSound(path: string): void {
        this.hud.playSound(path);
    }

    public startRecordHit(entityID: number, skillID: number) {
        this.hud.startRecordHit(entityID, skillID);
    };

    public finishRecordHit() {
        this.hud.finishRecordHit();
    };

    public doExpress(string: string, params: any): any {
        for (const key in params) {
            this._expressParser.addVariable(key, params[key])
        }
        let ret = this._expressParser.run(string);
        for (const key in params) {
            this._expressParser.removeVariable(key)
        }
        return ret;
    }

    public onEnitityBeiginAction(entityID: number) {
        this.hud.onEnitityBeiginAction(entityID);
    }

    public onEnitityEndAction(entityID: number) {

        this.hud.onEnitityEndAction(0);
        //处理传承卡
        // this.updateMagicalEnableOnActionEnd(entityID);
    }

    public updateEntityLife(entityID: number, life: number) {
        let data = this.entityDatas.getValue(entityID);
        if (data.life != life) {
            data.life = life;
            let oldDead = data.isDead;
            data.isDead = data.life <= 0
            if (data.isDead && !oldDead) {
                this.hud.playDying(data, this.effectMgr);
            }
            data.updateFlag |= BattleUpdateFlowFlag.UI_INFO;
            this.hud.updateEntity(data);
        }
    }

    public getCampPosType(camp: number): BattleCampPosType {
        for (let i = 0; i < this.teamDatas.length; i++) {
            let info = this.teamDatas.getValueByIndex(i);
            if (info.camp == camp) {
                return info.posType;
            }
        }
        return BattleCampPosType.None;
    }

    public getEntityCampPosType(entityID: number): BattleCampPosType {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            return data.campPosType
        } else {
            return BattleCampPosType.None
        }
    }


    public getEntityLife(entityID: number): number {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            return data.life
        } else {
            return 0
        }
    }

    public updateEntityAnger(entityID: number, anger: number) {
        let data = this.entityDatas.getValue(entityID);
        if (data.anger != anger) {
            data.anger = anger;
            data.updateFlag |= BattleUpdateFlowFlag.UI_INFO;
            this.hud.updateEntity(data);
        }
    }

    //更新召唤
    public callEntity(entityID: number): void {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            data.active = true;
            this.updateEntities();
        }
    }

    //处理复活
    public resetEntity(entityID: number, time: number): void {
        let data = this.entityDatas.getValue(entityID);
        if (data) {
            data.active = true;
            data.anger = 0;
            data.visible = true;
            data.shield = 0;
            data.active = true;
            data.enable = true;
            data.life = 0;
            data.isDead = false;
            data.buffs.clear();
            data.updateFlag = BattleUpdateFlowFlag.ALL;
            this.hud.resetEntity(data);
        }
    }

    //更新传承卡
    private updateMagicalActive() {
        let curRound = this.getBattleRound()
        for (let i = 0; i < this.entityDatas.length; i++) {
            let entity = this.entityDatas.getValueByIndex(i);
            if (entity.entityType == BattleEntityType.MAGICAL) {
                let index = BattleUtils.getPosTagByID(entity.entityId);
                entity.enable = (((curRound - 1) % 4) + 1) == index;
                this.hud.updateEntity(entity);
            }
        }
    }

    //回合结束更新传承卡
    private updateMagicalEnableOnActionEnd(entityID: number) {
        // let entity = this.entityDatas.getValue(entityID);
        // if(entity.entityType == BattleEntityType.MAGICAL){
        //     entity.enable = false;
        //     this.hud.updateEntity(entity);

        //     let camp = Math.floor(entityID / 100);
        //     let pos = Math.floor(entityID / 10) % 10;

        //     let nextEntityID = camp * 100 + ((pos % 4) + 1) * 10;
        //     let nextEntity = this.entityDatas.getValue(nextEntityID);
        //     nextEntity.enable = true;
        //     this.hud.updateEntity(nextEntity);
        // }
    }


    private executeShamRes(resVo: SkillVo) {

        let res = resVo.baseResVo;

        let data = this.entityDatas.getValue(res.entityId);
        if (data) {

            if (res.value < 0) {
                let t = Math.ceil(data.lifeMax / 5000);
                t = Math.min(data.life * 0.5, t);
                data.life -= t;
                data.updateFlag |= BattleUpdateFlowFlag.UI_INFO;
                this.hud.updateEntity(data);
                this.updateTeamsHpInfo()
            }

            if (res.value != 0 || res.status != 0) {
                //处理飄字
                let pos = this.getEntityPos(data.entityId);
                this.hud.addDamage(resVo.idxID, resVo.sourceId, data.entityId, pos, resVo.skillId, res.value, res.status, 0);
                PosUtils.Ins.recover(pos);
            }
            if (res.value < 0) {
                this.playAction(res.entityId, "hit", 1, true, 0);
            }
        }
    }

    public get battleUUID(): string {
        return this.battleData.uuid;
    }


    public executeRes(resVo: SkillVo) {

        //不同战斗的不生效
        if (resVo.battleUUID != this.battleUUID) {
            return
        }

        if (this._AIListener && resVo.isEventRes) {
            let effectID = resVo.effectId;
            let str = this.readStringData(effectID.toString());
            if (str && str != "") {
                let data = JSON.parse(str);
                this._AIListener.onSetMulDamageInfo(effectID, data)
            }
            // console.log("行为树执行", resVo.idxID, resVo.skillId, resVo.effectId);
            this._AIListener.onExecuteRes(resVo);
            return;
        }

        if (this._AIListener) {
            this._AIListener.onExecuteResFor2(resVo);
        }

        if (resVo.isSham) {
            //处理假的
            this.executeShamRes(resVo);
            return
        }

        let res = resVo.baseResVo;

        let data = this.entityDatas.getValue(res.entityId);

        if (!data) {
            // console.log("异常", res);
            return;
        }

        let pos = this.getEntityPos(data.entityId);

        //动态计算
        let valueBuffAccount = 0;
        //处理buffRes
        let buffAccount = res.buffAccount;
        if (buffAccount) {
            for (let i = 0; i < buffAccount.length; i++) {
                let bRes = buffAccount[i];
                valueBuffAccount += bRes.value || 0;
                this.hud.addDamage(resVo.idxID, resVo.sourceId, data.entityId, pos, resVo.skillId, bRes.value, 0, bRes.type);
            }
        }

        if (data) {
            if (resVo.idxID >= data._resIndex) {
                data.life = res.life
                data.anger = res.anger
            } else {
                // data.life += (res.value + valueBuffAccount);
                // data.anger = res.anger
            }

            let shieldValue = res.shield - data.shield;
            data.shield = res.shield;
            data._resIndex = resVo.idxID;

            if (res.buffAdd) {
                for (let i = 0; i < res.buffAdd.length; i++) {
                    let buff = new BuffData(res.buffAdd.get(i))
                    data.buffs.add(buff);
                    if (buff.config.jumpName != "") {
                        //buff飄字 小于1000的也用红色
                        let style = Math.floor(buff.config.type / 1000) || 2
                        this.hud.addJumpMsg(buff.config.jumpName, pos, style);
                    }

                }
            }
            if (res.buffRemove) {
                for (let i = 0; i < res.buffRemove.length; i++) {
                    let xId = res.buffRemove.get(i)
                    for (let j = 0; j < data.buffs.length; j++) {
                        if (data.buffs.get(j).xId == xId) {
                            data.buffs.removeAt(j)
                            break;
                        }
                    }
                }
            }

            let playDy = false;
            if (res.life <= 0) {
                data.life = res.life;
                if (!data.isDead) {
                    playDy = true;
                }
                data.isDead = true;
            }

            data.updateFlag |= BattleUpdateFlowFlag.BUFF;
            data.updateFlag |= BattleUpdateFlowFlag.UI_INFO;

            this.hud.updateEntity(data);
            this.updateTeamsHpInfo()

            if (res.value != 0 || res.status != 0) {
                //处理飄字
                this.hud.addDamage(resVo.idxID, resVo.sourceId, data.entityId, pos, resVo.skillId, res.value, res.status, 0);
            }

            if (shieldValue < 0) {
                this.hud.addDamage(resVo.idxID, resVo.sourceId, data.entityId, pos, resVo.skillId, shieldValue, res.status, 0);
            }

            if (res.value < 0 || valueBuffAccount < 0 || playDy) {
                if (data.isDead) {
                    this.hud.playDying(data, this.effectMgr);
                } else {
                    // this.playAction(res.entityId, "hit", 1, true, 0);
                    if (res.value < 0) {
                        this.playHit(res.entityId);
                    }
                }
            }
        }

        PosUtils.Ins.recover(pos);
    }

    public yellSkill(entityID: number, skillID: number) {
        this.hud.yellSkill(entityID, skillID);
    }

    public playAction(entityID: number, action: string, timeScale: number, timeScaleReset: boolean, mix: number) {
        this.hud.playAction(entityID, action, timeScale, timeScaleReset, mix);
    }
    public playHit(entityID: number) {
        this.hud.playHit(entityID, "hit", 1, true, 0);
    }

    public shakeCamera(time: number, range: number, count: number, decay: number) {
        this.camera.shakeCamera(time, range, count, decay);
    }

    public playCameraAnimation(name: string) {
        // let animationCmp = this.camera.node.getComponent(cc.Animation)
        // animationCmp?.play(name)
    }


    public playBattleStart() {
        this.node.emit(BattleStateEvents.Start);
    }

    public playBattleEnd() {
        this.hud.hangupEntity();
        this.hud.sendBattleEnd();
        this.node.emit(BattleStateEvents.End);
    }

    public skillPlayDone(entityID: number, skillID: number): void {
        if (this._AIListener) {
            // console.log("行为树播放结束", entityID, skillID);
            this._AIListener.onSkillPlayDone(entityID, skillID);
        }
    }

    public focusEntites(entites: List<number>) {
        // //这里含义转变一下，要突出的对象
        if (entites.length > 0) {
            this.hud.focusBg(true, false);
            for (let i = 0; i < this.entityDatas.length; i++) {
                let entityData = this.entityDatas.getValueByIndex(i);
                if (entites.indexOf(entityData.entityId) >= 0) {
                    entityData.focus = true;
                } else {
                    entityData.focus = false;
                }
                // entityData.updateFlag |= BattleUpdateFlowFlag.LAYER;
                entityData.updateFlag |= BattleUpdateFlowFlag.VISIBLE;
                entityData.updateFlag |= BattleUpdateFlowFlag.COLOR;
                this.hud.updateEntity(entityData);
            }
        } else {
            this.hud.focusBg(false, false);
            for (let i = 0; i < this.entityDatas.length; i++) {
                let entityData = this.entityDatas.getValueByIndex(i);
                entityData.focus = true;
                // entityData.updateFlag |= BattleUpdateFlowFlag.LAYER;
                entityData.updateFlag |= BattleUpdateFlowFlag.VISIBLE;
                entityData.updateFlag |= BattleUpdateFlowFlag.COLOR;
                this.hud.updateEntity(entityData);
            }
        }
    }

    public skip() {
        let battle = BattleModule.Ins.getBattleByUUID(this.battleUUID);
        if (!battle) return

        //更新血量
        let hps = {}
        for (let i = 0; i < battle.entityResults.length; i++) {
            let x = battle.entityResults.get(i);
            hps[x.entityId] = x.life;
        }

        //更新位置
        if (battle.aiMode == BattleAIMode.NONE) {
            for (let i = 0; i < this.entityDatas.length; i++) {
                let entity = this.entityDatas.getValueByIndex(i);
                entity.updateFlag |= BattleUpdateFlowFlag.UI_INFO;
                let hp = hps[entity.entityId] || 0;
                entity.life = hp;
                entity.updateFlag |= BattleUpdateFlowFlag.POSITION;
                entity.pos.set(entity.initPos)
                if (hp <= 0) {
                    this.setEntityVisible(entity.entityId, false);
                } else {
                    this.setEntityVisible(entity.entityId, true);
                }
            }
        }
        this.updateTeamsHpInfo()
        this.effectMgr.clear();
    }

    inBackground() {
        this.effectMgr.isBackground = true;
        this.hud.isBackground = true;
    }

    outBackground() {
        this.effectMgr.isBackground = false;
        this.hud.isBackground = false;
    }

    play() {
        this.hud.play()
        this._effectManager.play()
        this.camera.setCameraEnable(true);
    };

    pause() {
        this.hud.pause()
        this._effectManager.pause()
    }

    setTimeScale(value: number) {
        this._timeScale = value
        this.hud.setTimeScale(value)
        this._effectManager.setTimeScale(value)
    }

    getTimeScale(): number {
        return this._timeScale
    }

    ////////////////////////////AI监听器////////////////////////////////

    private _AIListener: IBattleAIListener = undefined;
    public set aiListener(listener: IBattleAIListener) {
        this._AIListener = listener;
    }

    ////////////////////////////AI监听器////////////////////////////////

    //------特效相关接口

    set effectMgr(value: EffectManager) {
        this._effectManager = value
    }

    get effectMgr(): EffectManager {
        return this._effectManager;
    }

    //--特效相关接口

    //内部函数
    private updateBattleInfo() {
        this.hud.updateData(this.battleData);
    }

    private updateTeamsHpInfo(): void {
        for (let i = 0; i < this.teamDatas.length; ++i) {
            let teamData = this.teamDatas.getValueByIndex(i);
            let [sumHp, sumMaxHp, sumAnger, sumMaxAnger] = this._getCampHpInfo(teamData.camp);
            teamData.sumHp = sumHp;
            teamData.sumMaxHp = sumMaxHp;
            teamData.sumAnger = sumAnger;
            teamData.sumMaxAnger = sumMaxAnger;
        }
        this._updateTeams();
    }

    private _updateTeams() {
        this.hud.updateTeam(this.teamDatas.getValues(false))
    }

    private updateEntities() {
        this.hud.updateEntities(this.entityDatas.getValues(false))
    }

    private _getCampHpInfo(camp: EBattleSide_Battle_Enum): [sumHp: number, sumMaxHp: number, sumAnger: number, sumMaxAnger: number] {
        let sumHp = 0;
        let sumAnger = 0;
        let sumMaxHp = 0;
        let sumMaxAnger = 0;

        for (let i = 0; i < this.entityDatas.length; i++) {
            let e = this.entityDatas.getValueByIndex(i);
            if (e.camp == camp && e.entityType == BattleEntityType.HERO) {
                sumHp += Math.max(0, e.life);
                sumAnger += e.anger;
                sumMaxHp += e.lifeMax;
                sumMaxAnger += e.angerMax;
            }
        }
        return [sumHp, sumMaxHp, sumAnger, sumMaxAnger];
    }

    /////////////////////////////////////////////////////////////////////////////////////////////


    reset() {
        //同一场战斗内的
        this.hud.reset();
        //数据保留，等进场时再重置
        // this.entityDatas.clear();
        // this.teamDatas.clear();
        this.effectMgr.reset();
        this._AIListener = undefined;
    }

    clear() {
        this.hud.clear();
        this.entityDatas.clear();
        this.teamDatas.clear();
        this.effectMgr.clear();
        this.clearStringData();
        this._AIListener = undefined;
    }

    protected onEnable(): void {
        this.node.on(BATTLE_ENTITY_EVENT, this.onReciveEntityEvent, this);
    }

    protected onDisable(): void {
        this.node.off(BATTLE_ENTITY_EVENT, this.onReciveEntityEvent, this);
    }

    private onReciveEntityEvent(event) {
        event.stopPropagation();
        let data = event.getUserData();

    }
}