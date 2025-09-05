import { List } from '../../../extension/basecore/List';
import { BattleBuilderMgr } from '../behavior_extends/builder/BattleBuilderMgr';
import { BattleModule } from '../BattleModule';
import { BattleVo } from '../vos/BattleVo';
import { BattleData, BattleEntityData, BattleTeamData } from '../data/BattleDataDefine';
import { BattleBlackboard } from './BattleBlackboard';
import { BattleStateEvents } from '../events/BattleStateEvents';
import { BattleMgr } from '../BattleMgr';
import { BattleUtils } from '../utils/BattleUtils';
import { BehaviorTree } from '../../../core/behavior_tree/BehaviorTree';
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { AI_TORCH_ENTITY_ID, BattleAIMode, BattleCampPosType, BattleEnterSceneType, BattleEntityType, BattleUpdateFlowFlag, BattleUserCmdType, BATTLE_BOSS_SCALE, BATTLE_DEFAULT_TIME_SCALE, BATTLE_MAX_SPEED_RATE, BATTLE_NORMAL_SCALE, BATTLE_TORCH_GUIDE_POS } from '../define/BattleClientDef';
import { BattleEntityType_Battle_Enum, EAttrType_Battle_Enum, EBattleResult_Battle_Enum, EBattleSide_Battle_Enum, EBattleType_Battle_Enum } from '../../../proxy/proto/BattleProto';
import { BehaviorTreeParserFactory } from '../../../core/behavior_tree/BehaviorTreeParserFactory';
import { DelayBtNodeVo } from '../../../core/behavior_tree/data/decorator/DelayBtNodeVo';
import { BattleAI } from './BattleAI';
import { IBattleAgency } from './IBattleAgency';
import { BattleResVo } from '../vos/res/BattleResVo';
import { BattleUserCmdMgr } from '../BattleUserCmdMgr';
import { BattleUserCmdVo } from '../vos/BattleUserCmdVo';
import { HangUpTurretLO } from '../../../config/HangUpTurretLO';
import { IBtNodeParser } from '../../../core/behavior_tree/parsers/base/IBtNodeParser';
import { BattleExpressionDyingType } from '../expression/dying/BattleExpressionDyingType';
import { BattleBuilderContext } from '../behavior_extends/builder/BattleBuilderContext';
import { AvatarLO } from '../../../config/AvatarLO';

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleMain")
export class BattleMain extends BaseComponent implements IBattleAgency {

    @property(BehaviorTree)
    behaviorTree: BehaviorTree = undefined

    @property(BattleBlackboard)
    blackboard: BattleBlackboard = undefined

    @property(BattleAI)
    battleAI: BattleAI = undefined

    _isPause: boolean = false;
    _speed: number = 1;
    _loaclSpeedMul: number = 1;

    //战报解析
    _resRandle;

    battleStatus: BattleData = new BattleData()
    teams: List<BattleTeamData> = new List<BattleTeamData>();
    entities: List<BattleEntityData> = new List<BattleEntityData>();
    private _context = new BattleBuilderContext();
    private _isEnable = false;
    _battleUUID: string = "";
    _roundDelay: number = 0.5;
    _inBattle: boolean = false;
    _checkValid: boolean = true;

    onLoad() {
        this._isEnable = false;
        this._inBattle = false;
    }

    setBattleUUID(uuid: string) {
        this._battleUUID = uuid;
        this.startBattle();
    }

    private _battleType: EBattleType_Battle_Enum;
    startBattle() {
        if (this._isEnable && this._battleUUID != "" && !this._inBattle) {
            this._isPause = false
            this._resRandle && clearInterval(this._resRandle);
            this._resRandle = undefined;
            let battle = BattleModule.Ins.getBattleByUUID(this._battleUUID);
            if (battle && battle.uuid) {
                this._context.reset();
                this._context.clearHeroDermaCode();
                this._battleType = battle.battleType;
                this.reset();
                this.log("设置战斗", battle)
                this.procressBattle(battle)
                this._inBattle = true;
            }
        }
    }

    onEnable() {
        this.node.on(BattleStateEvents.Ready, this.onRenderReady, this);
        this.node.on(BattleStateEvents.Start, this.onWillPlay, this);
        this.node.on(BattleStateEvents.End, this.onWillFinish, this);
        // this.node.on(BattleStateEvents.PlayDone, this.onPlayDone, this)
        this._isEnable = true;
        this.startBattle();
    }

    onDisable() {
        this.node.off(BattleStateEvents.Ready, this.onRenderReady, this);
        this.node.off(BattleStateEvents.Start, this.onWillPlay, this);
        this.node.off(BattleStateEvents.End, this.onWillFinish, this);
        this._isEnable = false;
        // this.node.off(BattleStateEvents.PlayDone, this.onPlayDone, this);
    }

    focusUpdate(value: boolean) {
        if (this._isEnable) {
            if (value) {
                // console.log("战斗【退出】后台：", this._battleType)
                this.blackboard.outBackground();
            } else {
                this.blackboard.inBackground();
                // console.log("战斗【进入】后台：", this._battleType)
            }
        }
    }

    private procressBattle(battle: BattleVo) {

        let config = BattleModule.Ins.getConfig(battle.battleType);
        this.battleStatus.reset();
        this.battleStatus.round = 0;
        this.battleStatus.battleType = battle.battleType;
        this.battleStatus.maxRound = battle.maxRound;
        this.battleStatus.uuid = battle.uuid;

        this.teams.clear();
        this.entities.clear();

        //判断阵容显示位置类型
        let campPosChanged = BattleUtils.isBattleCampPosChanged(battle);

        for (let i = 0; i < battle.teams.length; i++) {
            let teamInfo = battle.teams.get(i);

            let campPos: BattleCampPosType;
            if (campPosChanged) {
                campPos = teamInfo.camp == EBattleSide_Battle_Enum.EBattleSideAttack ? BattleCampPosType.Right : BattleCampPosType.Left;
            } else {
                campPos = teamInfo.camp == EBattleSide_Battle_Enum.EBattleSideAttack ? BattleCampPosType.Left : BattleCampPosType.Right;
            }

            let team = BattleUtils.getTeamInfo(teamInfo, campPos, config);
            this.teams.add(team);

            //英雄
            for (let j = 0; j < teamInfo?.entities.length; j++) {
                let entityInfo = teamInfo?.entities.get(j);

                let entity = new BattleEntityData();
                entity.entityType = BattleEntityType.HERO;
                entity.playerId = team.playerId;
                entity.anger = entityInfo?.anger;
                entity.angerMax = entityInfo?.angerMax;
                entity.attr = entityInfo?.attr;
                entity.camp = team.camp
                entity.campPosType = campPos;
                entity.code = entityInfo?.code;
                entity.entityId = entityInfo?.entityId;
                entity.ext = entityInfo?.ext;
                entity.visible = true;
                entity.shield = 0;
                entity.active = true;
                entity.dermaCode = entityInfo.dermaCode;
                entity.enable = true;
                entity.level = entityInfo?.level;
                entity.life = entityInfo?.life;
                entity.lifeMax = entityInfo?.lifeMax;
                entity.direction = BattleUtils.getDirectionByID(campPos);
                if (entity.life <= 0) {
                    entity.visible = false;
                }
                entity.sectionLevel = entityInfo?.sectionLevel;
                entity.type = entityInfo?.type;
                if (entity.type == BattleEntityType_Battle_Enum.Boss) {
                    entity.scale = BATTLE_BOSS_SCALE
                } else {
                    entity.scale = BATTLE_NORMAL_SCALE
                }

                if (entity.type == BattleEntityType_Battle_Enum.CallEntity) {
                    entity.active = false;
                }

                entity.skillLst = entityInfo.skillIds;

                //先将位置挪到远处，等行为树处理
                entity.pos = cc.v3(-1000, -1000, 0);
                let newPos = cc.v3();

                entity.initPos = BattleUtils.GetPosByID(entityInfo.entityId, battle.posConfigType, campPos, newPos);
                let avatarCfg = BattleUtils.getAvatarCfg(entity.code, battle.battleType, entityInfo?.dermaCode);
                if (!avatarCfg) {
                    console.warn("未配置外观", entity.code, battle.battleType, entityInfo?.dermaCode);
                }

                let heroConfig = BattleUtils.getHeroCfg(entity.code, battle.battleType)

                if (entityInfo.skillIds.indexOf(11001040) >= 0 || entityInfo.skillIds.indexOf(11002040) >= 0) {
                    // sB策划要求
                    entity.visible = false;
                }

                this._context.setHeroDermaCode(entityInfo.entityId, entityInfo.dermaCode);
                entity.heroRace = heroConfig.race;
                entity.model = avatarCfg.model;
                entity.skinType = avatarCfg.type;
                entity.isModelMulTex = (avatarCfg.isMulTex == 1);
                entity.modelScale = avatarCfg.size / 100;
                entity.updateFlag = BattleUpdateFlowFlag.ALL;
                entity._resIndex = 0;
                //死亡退出表现方式
                if (battle.battleType == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
                    if (entity.camp == EBattleSide_Battle_Enum.EBattleSideDefence) {
                        if (entity.skinType == 0 || entity.skinType == 3) {
                            entity.exitWay = BattleExpressionDyingType.FlyExit;
                        } else if (entity.skinType == 1) {
                            entity.exitWay = BattleExpressionDyingType.CrystalTower;
                        } else if (entity.skinType == 2) {
                            entity.exitWay = BattleExpressionDyingType.Crystal;
                        }
                    }
                }
                entity.exitWay = BattleExpressionDyingType.Normal;
                this.entities.add(entity);
            }


            //天命
            if (teamInfo.destiny) {

                let entityInfo = teamInfo.destiny
                let entity = new BattleEntityData();
                entity.entityType = BattleEntityType.SUMMONER;
                entity.playerId = team.playerId;
                entity.anger = entityInfo?.anger;
                entity.angerMax = entityInfo?.angerMax;
                entity.attr = entityInfo?.attr;
                entity.camp = team.camp
                entity.campPosType = campPos;
                entity.code = entityInfo?.code;
                entity.entityId = entityInfo?.entityId;
                entity.ext = entityInfo?.ext;
                entity.visible = true;
                entity.shield = 0;
                entity.active = true;
                entity.enable = true;
                entity.level = entityInfo?.level;
                entity.life = entityInfo?.life;
                entity.lifeMax = entityInfo?.lifeMax;
                entity.direction = BattleUtils.getDirectionByID(campPos);
                if (entity.life <= 0) {
                    entity.visible = false;
                }
                entity.sectionLevel = entityInfo?.sectionLevel;
                entity.type = entityInfo?.type;
                if (entity.type == BattleEntityType_Battle_Enum.Boss) {
                    entity.scale = BATTLE_BOSS_SCALE
                } else {
                    entity.scale = BATTLE_NORMAL_SCALE
                }
                entity.skillLst = entityInfo.skillIds;
                entity.dermaCode = entityInfo.dermaCode;
                let defaultAvator = entityInfo?.dermaCode || 100001;
                let avatarCfg = AvatarLO.get(defaultAvator);
                entity.model = avatarCfg.model;
                entity.skinType = avatarCfg.type;
                entity.isModelMulTex = (avatarCfg.isMulTex == 1);
                entity.modelScale = avatarCfg.size / 100;
                this._context.setHeroDermaCode(entityInfo.entityId, entityInfo.dermaCode);
                //先将位置挪到远处，等行为树处理
                entity.pos = cc.v3(-1000, -1000, 0);
                let newPos = cc.v3();

                entity.initPos = BattleUtils.GetPosByID(entityInfo.entityId, battle.posConfigType, campPos, newPos);

                entity.updateFlag = BattleUpdateFlowFlag.ALL;
                entity._resIndex = 0;
                this.entities.add(entity);
            }
        }

        for (let j = 0; j < battle.aiEntitys.length; j++) {
            let ai = battle.aiEntitys[j];

            let campPos = ai.campPosType;

            if (ai.entityType == BattleEntityType.TORCH) {
                this._context.setHeroDermaCode(ai.entityId, ai.dermaCode);
                this.battleAI.autoAttack(ai.enable);
                if (battle.aiMode == BattleAIMode.GUIDE) {
                    ai.pos = cc.v3(BATTLE_TORCH_GUIDE_POS[0], BATTLE_TORCH_GUIDE_POS[1], 0);
                    ai.initPos = cc.v3(BATTLE_TORCH_GUIDE_POS[0], BATTLE_TORCH_GUIDE_POS[1], 0);
                } else {
                    let pos = cc.v3()
                    ai.pos = BattleUtils.GetPosByID(ai.entityId, battle.posConfigType, campPos, pos);
                    let initPos = cc.v3();
                    ai.initPos = BattleUtils.GetPosByID(ai.entityId, battle.posConfigType, campPos, initPos);
                }
            }
            if (ai.entityType == BattleEntityType.SUMMONER) {
                if (battle.aiMode == BattleAIMode.GUIDE) {
                    ai.pos = cc.v3(BATTLE_TORCH_GUIDE_POS[0], BATTLE_TORCH_GUIDE_POS[1], 0);
                    ai.initPos = cc.v3(BATTLE_TORCH_GUIDE_POS[0], BATTLE_TORCH_GUIDE_POS[1], 0);
                } else {
                    let pos = cc.v3()
                    ai.pos = BattleUtils.GetPosByID(ai.entityId, battle.posConfigType, campPos, pos);
                    let initPos = cc.v3();
                    ai.initPos = BattleUtils.GetPosByID(ai.entityId, battle.posConfigType, campPos, initPos);
                }
            }

            this.entities.push(ai);
        }

        // //初始化数据
        this.log("重新设置数据");
        this.checkBossHp();
        this.blackboard.setData(this.battleStatus, this.teams, this.entities);
        this.setTimeScale(this._speed);
    }

    public setTimeScale(speed: number) {
        this._speed = speed;
        if (this._isEnable && this._battleUUID != "") {
            this.blackboard.setTimeScale(this._speed * BATTLE_DEFAULT_TIME_SCALE * this._loaclSpeedMul)
            if (this.battleAI) {
                this.battleAI.setTimeScale(this._speed * BATTLE_DEFAULT_TIME_SCALE * this._loaclSpeedMul);
            }
        }
    }

    public setLocalSpeedMul(k: number) {
        this._loaclSpeedMul = k;
        this.setTimeScale(this._speed);
    }

    onExit() {
        BattleMgr.Ins.endBattle(this._battleUUID);
    }

    private _willEnd = false;
    onRenderReady() {
        this._willEnd = false;

        //为了表现设置行为树高帧率
        // this.behaviorTree.customDt = 0;

        //添加入场表现
        this.addEnterAction();
        //处理战报
        this.checkBossTip();
        //boss描述界面
        this.checkBossDesc()
        //触发剧情
        this.checkStory();
        //准备节点
        this.addReadyNode();
    }

    onWillPlay() {
        //开始战斗
        console.log("正式开始")

        // let frameNum = cc.game.getFrameRate() || 60;
        // this.behaviorTree.customDt = 2 / frameNum;
        let battle = BattleModule.Ins.getBattleByUUID(this._battleUUID);
        if (battle.aiMode == BattleAIMode.NONE) {
            //读战报
            this.playOnServerRes();
            this._roundDelay = 1
        } else {
            this._roundDelay = 1;
            this.playOnAI(battle);
            if (battle.aiMode == BattleAIMode.ONLY_TORCH) {
                this.playOnServerRes();
            }
        }
    }


    onWillFinish() {
        this._willEnd = true;
    }

    //正常的播放结束流程
    onFinish() {
        // this.blackboard.skip();
        this._resRandle && clearInterval(this._resRandle);
        this._resRandle = undefined;
        this._inBattle = false;
        BattleMgr.Ins.showBattleResulet(this._battleUUID);
    }

    ////////////////////////////////////////AI相关//////////////////////////////////////
    private playOnAI(battleVo: BattleVo) {
        for (let i = 0; i < this.entities.length; i++) {
            let e = this.entities[i];
            this.battleAI.addEntity(e);
            if (e.entityId == AI_TORCH_ENTITY_ID) {
                //火炬
                this.updateTorchInfo(e.code, e.enable, e.entityId);
            }
        }
        this._checkValid = true;
        this.battleAI.init(this, battleVo.aiMode, battleVo.uuid, battleVo.maxRound);
        this.blackboard.aiListener = this.battleAI;
        this.battleAI.play();
    }

    //行为树相关
    public pushBattleRes(res: BattleResVo) {
        let round = this.blackboard.getBattleRound();
        // console.log("加入AI战报", res);
        let parser = BattleBuilderMgr.getInstance.buildWithSingleCommand(res, round, this._context);
        // console.log("创建的AI行为树", parser);
        if (parser) {
            this.behaviorTree.addSyncRun(parser);
        }
    }

    //行为树相关
    public pushBattleCmdRes(res: BattleResVo) {
        let round = this.blackboard.getBattleRound();
        // console.log("加入AI战报", res);
        let parser = BattleBuilderMgr.getInstance.buildWithSingleCommand(res, round, this._context);
        // console.log("创建的AI行为树", parser);
        if (parser) {
            this.behaviorTree.addCmdRun(parser);
        }
    }

    //行为树节点
    public pushSyncParser(parser: IBtNodeParser): void {
        // console.log("多段伤害", parser)
        this.behaviorTree.addSyncRun(parser);
    }

    public executeRes(res: BattleResVo, mulDamageConfig?: { TiggerTimes: number; TriggerInterval: number; }): void {
        if (mulDamageConfig) {
            //处理多段伤害处理
            this.behaviorTree.addSyncRun(BattleBuilderMgr.getInstance.buildMulBullet(res, mulDamageConfig.TiggerTimes, mulDamageConfig.TriggerInterval));
        } else {
            this.blackboard.executeRes(res);
        }
    }

    public startOneRound(round: number): void {
        this.blackboard.setBattleRound(round);
        this.behaviorTree.add(BattleBuilderMgr.getInstance.buildStartParser(round, this._roundDelay));
    }

    public endEndRound(round: number): void {
        this.blackboard.setBattleRound(round);
    }

    ////////////////////////////////////////AI相关//////////////////////////////////////

    public battleEnd(result: number) {
        //这里修改一下结果
        let battleVo = BattleModule.Ins.getBattleByUUID(this._battleUUID);
        let delay = 0;
        if (battleVo) {
            battleVo.result = result;
            //记录血量
            for (let i = 0; i < this.entities.length; i++) {
                let entity = this.entities[i];
                battleVo.entityLifeResult.setValue(entity.entityId, entity.life);
            }
        }
        if (this.battleAI) {
            this.battleAI.stop()
        }

        let customParams = BattleModule.Ins.getCustomParamsByBattleUUID(this._battleUUID);
        let ext;
        if (customParams) {
            delay = customParams.args.delayEnd || 0;
            ext = customParams.args.ext
        }
        let delayVo = new DelayBtNodeVo();
        delayVo.Duration = 0.5 + delay;
        this.behaviorTree.add(BehaviorTreeParserFactory.instance.createParser(delayVo))
        this.behaviorTree.add(BattleBuilderMgr.getInstance.buildEndParser(0, ext))
    }

    //--------------------
    private _playedStoryID: number = 0;
    checkStory() {
        let customParams = BattleModule.Ins.getCustomParamsByBattleUUID(this._battleUUID);
        if (customParams && customParams.storyID && this._playedStoryID != customParams.storyID) {
            this._playedStoryID = customParams.storyID;
            this.behaviorTree.add(BattleBuilderMgr.getInstance.buildStoryParser(customParams.storyID));
        }
    }

    private _playedBossCode: number = 0;
    checkBossDesc() {
        let customParams = BattleModule.Ins.getCustomParamsByBattleUUID(this._battleUUID);
        if (customParams?.bossDescCode && customParams.bossDescCode != this._playedBossCode) {
            this._playedBossCode = customParams?.bossDescCode;
            this.behaviorTree.add(BattleBuilderMgr.getInstance.buildBossDescParser(4.5, customParams?.bossDescCode));
        }
    }

    private _bossTips: string = ""
    checkBossTip() {
        let customParams = BattleModule.Ins.getCustomParamsByBattleUUID(this._battleUUID);
        if (customParams?.bossTips && customParams?.bossTips != "" && customParams.bossTips != this._bossTips) {
            //特殊处理，只显示提示
            this._bossTips = customParams.bossTips;
            this.behaviorTree.add(BattleBuilderMgr.getInstance.buildBossTipParser(2, customParams.bossTips));
        }
    }


    checkBossHp() {
        let customParams = BattleModule.Ins.getCustomParamsByBattleUUID(this._battleUUID);
        if (customParams?.bossHpInfo) {
            this.battleStatus.boosName = customParams.bossHpInfo.name;
            if (customParams.battleType == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
                this.battleStatus.bossIcon = customParams.bossHpInfo.icon;
            } else {
                this.battleStatus.bossIcon = ""
            }
        }
    }


    addEnterAction() {
        let customParams = BattleModule.Ins.getCustomParamsByBattleUUID(this._battleUUID);
        let allEntity = []
        for (let i = 0; i < this.entities.length; i++) {
            let e = this.entities[i];
            if (e.entityType == BattleEntityType.HERO || e.entityType == BattleEntityType.TORCH) {
                allEntity.push(e.entityId);
            }
        }
        let enterType = BattleEnterSceneType.Normal;
        if (customParams) {
            enterType = customParams.enterType;
        }
        if (allEntity.length > 0) {
            this.behaviorTree.add(BattleBuilderMgr.getInstance.buildEnterAction({ allEntity: allEntity, enterType: enterType }));
        }
    }


    addReadyNode() {
        this.behaviorTree.add(BattleBuilderMgr.getInstance.buildReadyNode(0));
    }


    private _resRoundLoadIndex: number = 0;
    //行为树相关
    playOnServerRes() {
        this._resRoundLoadIndex = 0;
        let battle = BattleModule.Ins.getBattleByUUID(this._battleUUID);
        if (battle.rounds.length <= 0) {
            this.behaviorTree.add(BattleBuilderMgr.getInstance.buildEndParser(1))
        } else {
            this._resRandle = setInterval(() => {
                let battle = BattleModule.Ins.getBattleByUUID(this._battleUUID);
                if (battle && this._resRoundLoadIndex < battle.totalRound) {
                    let round = battle.rounds.get(this._resRoundLoadIndex);
                    if (round) {
                        this.behaviorTree.add(BattleBuilderMgr.getInstance.buildStartParser(round.roundNum, this._roundDelay));
                        let parser = BattleBuilderMgr.getInstance.buildWithCommand(round, this._context);
                        // this.log("行为树节点", parser)
                        this.behaviorTree.add(parser);
                        this._resRoundLoadIndex++;
                        if (this._resRoundLoadIndex == battle.totalRound) {
                            let customParams = BattleModule.Ins.getCustomParamsByBattleUUID(this._battleUUID);
                            let ext;
                            if (customParams) {
                                ext = customParams.args.ext
                            }
                            this.behaviorTree.add(BattleBuilderMgr.getInstance.buildEndParser(0, ext))
                        }
                    } else {
                        //尚未有数据
                        // console.log("尚未有数据，等待");
                    }
                } else {
                    clearInterval(this._resRandle)
                    this._resRandle = null

                }
            }, 500);
        }
    }


    private updateTorchInfo(code: number, enable: boolean, entityID: number) {
        let rate = 1;
        let auto = false;
        let interval = 10;
        if (code > 0) {
            let cfg = HangUpTurretLO.get(code);
            rate = cfg.speed / 100;
            auto = true && enable;
            interval = cfg.frequence
        }

        this.blackboard.setEntityEnable(entityID, auto);
        this.setTimeScale(rate)
        if (this.battleAI) {
            this.battleAI.autoAttack(auto);
            this.battleAI.setTorchInterval(BATTLE_DEFAULT_TIME_SCALE / interval);
        }
    }


    //处理用户输入指令
    private processUserCmds(cmds: BattleUserCmdVo[]) {

        for (let i = 0; i < cmds.length; i++) {
            const cmd = cmds[i];
            let args = cmd.args;
            switch (cmd.type) {
                case BattleUserCmdType.TORCH_ATTACK_CHANGED:
                    {
                        let enable = true;
                        if (this.battleAI) {
                            this.battleAI.resetEntityInitAttr(args.entityID, EAttrType_Battle_Enum.Atk, args.attack);
                            let d = this.blackboard.getEntityData(args.entityID);
                            if (d) {
                                enable = d?.enable;
                            } else {
                                enable = this.battleAI._auto
                            }

                        }
                        let code = args.code;
                        this.updateTorchInfo(code, enable, args.entityID);
                        break;
                    }
                case BattleUserCmdType.TORCH_ATTACK: {
                    if (this.battleAI) {
                        this.battleAI.attack(args.pos);
                    }
                    break;
                }
            }
        }
    }

    protected update(dt: number): void {

        if (this.battleAI) {
            let cmds = BattleUserCmdMgr.Ins.getCmdList(this._battleType);
            if (cmds.length > 0) {
                //处理指令
                this.processUserCmds(cmds);
                BattleUserCmdMgr.Ins.clear(this._battleType);
            }
        }

        if (this._willEnd && this.behaviorTree.isDone && this.behaviorTree.isSyncDone) {
            this.onFinish();
            this._willEnd = false;
        }

        if (this._inBattle && this.battleAI && this._checkValid && !this.battleAI.battleValid) {
            console.log("战斗失效")
            //这里修改一下结果
            let battleVo = BattleModule.Ins.getBattleByUUID(this._battleUUID);
            if (battleVo) {
                battleVo.result = 2;
                //记录血量
                for (let i = 0; i < this.entities.length; i++) {
                    let entity = this.entities[i];
                    battleVo.entityLifeResult.setValue(entity.entityId, entity.life);
                }
                if (this.battleAI) {
                    this.battleAI.stop()
                }
            }
            this.onFinish();
            this._checkValid = false;
        }
    }

    isBattleEnd(): boolean {
        return this._inBattle;
    }

    pause() {
        this.log("点击暂停按钮")
        // if(this._isPause){
        //     this.blackboard.play()
        // }else{
        //     this.blackboard.pause()
        // }
    }

    skip() {
        if (this._battleUUID == "") return;
        this.behaviorTree.reset();
        this.blackboard.skip();
        this._resRandle && clearInterval(this._resRandle);
        this._resRandle = undefined;
        this._inBattle = false;
        BattleMgr.Ins.showBattleResulet(this._battleUUID);
    }

    //【重置统一入口】数据可用数据不清理
    reset() {
        //因为有火炬，所以不重置
        this.behaviorTree.reset();
        this.blackboard.reset();
        this.battleAI && this.battleAI.reset();
        this._resRandle && clearInterval(this._resRandle);
        this._resRandle = undefined;
        this._inBattle = false;
        this._playedStoryID = 0;
        this._playedBossCode = 0;
        this._bossTips = ""
    }

    //【统一销毁入口，完整清理】
    clear() {
        this.behaviorTree.clear();
        this.blackboard.clear();
        this.battleAI && this.battleAI.clear();
        this.blackboard.aiListener = undefined
        this._resRandle && clearInterval(this._resRandle);
        this._resRandle = undefined;
        this._playedStoryID = 0;
        this._playedBossCode = 0;
        this._bossTips = ""
        this._inBattle = false;
    }

    onDestroy() {
        this._battleUUID = ""
        this._isEnable = false;
    }

    public get battleUUID() {
        return this._battleUUID
    }
}