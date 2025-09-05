import { AvatarLO } from '../../config/AvatarLO';
import { HeroLO } from '../../config/HeroLO';
import { SkillBaseLO } from '../../config/SkillBaseLO';
import { BehaviorGloableDef, SkillVo } from '../../core/behavior_tree/BehaviorGloableDef';
import { BehaviorTree } from '../../core/behavior_tree/BehaviorTree';
import { BehaviorTreeParserFactory } from '../../core/behavior_tree/BehaviorTreeParserFactory';
import { MoveBackBtNodeVo } from '../../core/behavior_tree/data/action/MoveBackBtNodeVo';
import { IBtNodeParser } from '../../core/behavior_tree/parsers/base/IBtNodeParser';
import { SkillBTDataLoader } from '../../core/behavior_tree/SkillBTDataLoader';
import { SkillBTDataLoaderEventType } from '../../core/behavior_tree/types/SkillBTDataLoaderEventType';
import { UserCacheMgr } from '../../core/userCache/UserCacheMgr';
import { ResPathUtils } from '../../core/utils/ResPathUtils';
import { AudioMgr } from '../../extension/audio/AudioMgr';
import { List } from '../../extension/basecore/List';
import { GameSpine, MODEL_QUALITY } from '../../extension/game/GameSpine';
import { SBattleRes_BattleDef_S2C, SBattleRound_BattleDef_S2C } from '../../proxy/proto/BattleDefProto';
import { EBattleType_Battle_Enum } from '../../proxy/proto/BattleProto';
import { BattleBuilderContext } from '../battle/behavior_extends/builder/BattleBuilderContext';
import { BattleBuilderMgr } from '../battle/behavior_extends/builder/BattleBuilderMgr';
import { EntityEndBtNodeVo } from '../battle/behavior_extends/data/action/EntityEndBtNodeVo';
import { EntityStartBtNodeVo } from '../battle/behavior_extends/data/action/EntityStartBtNodeVo';
import { BattleBlackboard } from '../battle/component/BattleBlackboard';
import { IBattleAgency } from '../battle/component/IBattleAgency';
import { BattleData, BattleEntityData, BattleTeamData } from '../battle/data/BattleDataDefine';
import { BattleCampPosType, BattleEntityType, BattleUpdateFlowFlag, BATTLE_NORMAL_SCALE, BattlePosConfigType } from '../battle/define/BattleClientDef';
import { BattleStateEvents } from '../battle/events/BattleStateEvents';
import { BattleUtils } from '../battle/utils/BattleUtils';
import { BattleRoundVo } from '../battle/vos/BattleRoundVo';
import { BattleResVo } from '../battle/vos/res/BattleResVo';
import { SettingModule } from '../setting/SettingModule';
import { BattleDebugCacheVo } from './vos/BattleDebugCacheVo';
const { ccclass, property } = cc._decorator;

const DEBUG_COMFIG = {
    1: [{
        entityID: 1105,
    }],
    2: [{
        entityID: 2101,
    }, {
        entityID: 2102,
    }, {
        entityID: 2103,
    }, {
        entityID: 2104,
    }, {
        entityID: 2105,
    }, {
        entityID: 2106,
    }, {
        entityID: 2107,
    }, {
        entityID: 2108,
    }, {
        entityID: 2109,
    }]
}

@ccclass
export class BattleDebug extends cc.Component implements IBattleAgency {
    pushBattleCmdRes(res: SkillVo): void {


    }
    waitClient(): void {
        // throw new Error('Method not implemented.');
    }
    pushSyncParser(parser: IBtNodeParser): void {
        // throw new Error('Method not implemented.');
    }

    @property(cc.EditBox)
    playerCode: cc.EditBox = undefined;

    @property(cc.EditBox)
    dermaCode: cc.EditBox = undefined;

    @property(cc.EditBox)
    enemyNum: cc.EditBox = undefined;

    @property(cc.EditBox)
    skillID: cc.EditBox = undefined;

    @property(cc.EditBox)
    effectID: cc.EditBox = undefined;

    @property(cc.EditBox)
    rateText: cc.EditBox = undefined;

    @property(cc.Slider)
    rateSlider: cc.Slider = undefined;

    @property(cc.Toggle)
    replace: cc.Toggle = undefined;

    @property(cc.Label)
    log_label: cc.Label = undefined


    @property(cc.Label)
    log_label_2: cc.Label = undefined


    @property(BattleBlackboard)
    render: BattleBlackboard = undefined

    @property(BehaviorTree)
    behaviorTree: BehaviorTree = undefined

    @property(cc.String)
    skillConfigPath: string = ResPathUtils.getSkillPath("data")

    private _rate: string = "";

    private _skillDataReady: boolean = false;

    battleStatus: BattleData = new BattleData()
    teams: List<BattleTeamData> = new List<BattleTeamData>();
    entities: List<BattleEntityData> = new List<BattleEntityData>();

    _playDataOK: boolean = false;

    private _cacheVo !: BattleDebugCacheVo;

    private _skillDebugInfo: { id: number, startTime: number, preparation: number }

    private _context = new BattleBuilderContext();

    private _battleuuid = "debug";

    onLoad() {

        aswallow.extAssetMgr.init();
        BehaviorGloableDef.TEST_MODEL = true;

        SettingModule.Ins.loadCacheData()
        AudioMgr.Ins.init(ResPathUtils.getBgmPath(""), ResPathUtils.getSoundPath(""), {
            bgmEnabled: SettingModule.Ins.bgmEnable,
            soundEnabled: SettingModule.Ins.soundEnable,
            bgmVolume: SettingModule.Ins.bgmVolume,
            soundVolume: SettingModule.Ins.soundVolume
        });

        let cache = UserCacheMgr.Ins.getGlobalData<BattleDebugCacheVo>("BattleDebugCacheVo");
        if (cache) {
            this.playerCode.string = cache.player;
            this.enemyNum.string = cache.enemy;
            this.rateSlider.progress = cache.rate;
            this.dermaCode.string = cache.dermaCode;
            this.skillID.string = cache.skillID;
            this.rateText.string = cache.rate.toString();
            this.replace.isChecked = cache.replay;
            this._cacheVo = cache;
        } else {
            this._cacheVo = new BattleDebugCacheVo();
        }

        this._skillDataReady = false;
    }

    onEnable() {
        this.node.on(BattleStateEvents.Ready, this.onRenderReady, this);
        this.node.on(BattleStateEvents.Start, this.onWillPlay, this);
        this.node.on(BattleStateEvents.End, this.onWillFinish, this);
        SkillBTDataLoader.Ins.addListener(SkillBTDataLoaderEventType.Loaded, this.loadResComplete, this);

 
    }

    onDisable() {
        this.node.off(BattleStateEvents.Ready, this.onRenderReady, this);
        this.node.off(BattleStateEvents.Start, this.onWillPlay, this);
        this.node.off(BattleStateEvents.End, this.onWillFinish, this);
        SkillBTDataLoader.Ins.removeListener(SkillBTDataLoaderEventType.Loaded, this.loadResComplete, this);
    }

    onRenderReady(): void {
        this.onWillPlay();
    }

    onWillPlay() {
        // //处理战报

    }

    onWillFinish() {
        if (this._skillDebugInfo) {
            let now = new Date().getTime();
            let totleTime = now - this._skillDebugInfo.startTime;
            this.log_label_2.string = i18n`行为树${this._skillDebugInfo.id},技能前摇${this._skillDebugInfo.preparation}ms,总时间${totleTime}ms`
            this._skillDebugInfo = undefined
        }

        //TODO
        //临时清理掉行为树配置，方便调试
        SkillBTDataLoader.Ins.clear();
        this._skillDataReady = false;
        this.loadRes();
    }

    start() {
    }

    //外面调用
    private onLoadDataFinish() {

        // this.render.camera.setCameraEnable(true);

        this.loadRes();
    }

    private loadRes() {
        SkillBTDataLoader.Ins.loadConfig(this.skillConfigPath);
    }

    private _onExeLinster(skillVo: SkillVo) {
        // console.log("skilll", skillVo.skillId, this._skillDebugInfo.id);
        if (skillVo && this._skillDebugInfo && skillVo.skillId == this._skillDebugInfo.id) {
            let now = new Date().getTime();
            this._skillDebugInfo.preparation = now - this._skillDebugInfo.startTime;
        }
    }


    private _d;

    private loadResComplete(target, args) {
        let err = args[0]
        if (!err) {
            this._skillDataReady = true;
            this.procressBattle();



            // this.node.opacity = 0;

            // if(!this._d){
            //     let node = new cc.Node();
            //     let sp = node.addComponent(GameSpine)
            //     sp.setLoadCompletedHandle(()=>{
            //         let spd = sp.skeletonData.getRuntimeData();

            //         let mCount = 0;
            //         let uvCount = 0;
            //         let attachments = spd.skins[0].attachments;
            //         for (let i = 0; i < attachments.length; i++) {
            //             let t = attachments[i];

            //             for(let key in t){
            //                 let ment = t[key];
            //                 if(ment.worldVerticesLength){
            //                     uvCount += ment.worldVerticesLength;
            //                 }else{
            //                     uvCount += 4
            //                 }

            //                 if(ment.triangles){
            //                     mCount += ment.triangles.length / 3;
            //                 }else{
            //                     mCount += 2;
            //                 }
            //             }
            //         }                    
            //         console.log("个数", sp.source, mCount, uvCount);
            //     })

            //     sp.qualityLevel = MODEL_QUALITY.LOW;
            //     this.node.parent.addChild(node);
            //     let i = 0;
            //     node.scale = 0.5
            //     this._d = setInterval(()=>{
            //         let t = AvatarLO.store.getValueByIndex(i)
            //         sp.source = "model/" + t.model + "/" + t.model;
            //         sp.play("daiji", true, true)
            //         i++;
            //     },2000);
            // }


        }
    }

    private procressBattle() {
        // 设置数据
        this.entities.clear();
        let entity1 = this.createCamp1();
        if (entity1) {
            this.entities.add(entity1)
        }
        

        let num = Number(this.enemyNum.string);
        if (num) {
            for (let i = 0; i < num && i < 6; i++) {
                let entity2 = this.createEnemy(i);
                if (entity2) {
                    this.entities.add(entity2);
                }
            }
        } else {
            this.log(`敌方数量输入有误:${this.enemyNum.string},请写入数字`)
        }
        this.battleStatus.uuid = this._battleuuid;

        this.render.setData(this.battleStatus, this.teams, this.entities);
    }

    //行为树相关
    pushBattleRound(rounds: List<BattleRoundVo>) {
        if (rounds.length > 0) {
            let round = rounds.removeAt(0);

            let entityStartVo = new EntityStartBtNodeVo();
            entityStartVo.entityID = DEBUG_COMFIG[1][0].entityID;

            this.behaviorTree.add(BehaviorTreeParserFactory.instance.createParser(entityStartVo));


            let parser = BattleBuilderMgr.getInstance.buildWithCommand(round, this._context);
            // console.log("创建的行为树", parser);
            console.log("预估行为树时间", Math.floor(parser.getCostTime() * 1000) + "ms")

            this.behaviorTree.add(parser);

            //创建一个出手结束的行为节点
            let entityEndVo = new EntityEndBtNodeVo();
            entityEndVo.entityID = DEBUG_COMFIG[1][0].entityID;;
            this.behaviorTree.add(BehaviorTreeParserFactory.instance.createParser(entityEndVo));

            //全部人增加增加回到位置的节点
            let entities = this.entities.getValues();
            for (let i = 0; i < entities.length; i++) {
                const entity = entities.get(i);

                let res = new SBattleRes_BattleDef_S2C();
                res.entityId = entity.entityId;
                res.sourceId = entity.entityId;
                res.value = 0
                res.life = 0;
                res.anger = 0;
                res.skillId = 1;
                res.effectId = 0;

                let moveBackVo = new MoveBackBtNodeVo();
                moveBackVo.Speed = BehaviorGloableDef.MOVE_BACK_SPEED;

                let p = BehaviorTreeParserFactory.instance.createParser(moveBackVo, new BattleResVo(res));
                this.behaviorTree.add(p);
            }

            this.behaviorTree.add(BattleBuilderMgr.getInstance.buildEndParser(0))
            this._playDataOK = true;
        } else {
            this._playDataOK = false
        };
    }

    updateRate(rate: number) {
        console.log("刷新速率", rate)
        this.render.setTimeScale(rate)
    }

    createCamp1(): BattleEntityData | undefined {

        this.log("");
        let newCode = Number(this.playerCode.string);
        if (!newCode) {
            this.log(`单位id有误:${this.playerCode.string},请写入数字`)
            return;
        }

        let config = HeroLO.get(newCode)
        if (!config) {
            this.log(`单位id有误:${this.playerCode.string},请检查配置`)
            return;
        }
        const camp = 1;
        let cfg = DEBUG_COMFIG[camp][0];
        let data = new BattleEntityData();
        data.entityType = BattleEntityType.HERO;
        data.camp = camp
        data.campPosType = BattleCampPosType.Left,
        data.playerId = 100
        data.anger = 0
        data.angerMax = config.maxEnergy
        data.code = newCode
        data.entityId = cfg.entityID
        data.level = 1
        data.active = true;
        data.life = 100
        data.lifeMax = 100
        data.scale = BATTLE_NORMAL_SCALE
        let pos = BattleUtils.GetPosByID(data.entityId, BattlePosConfigType.Normal , data.campPosType);
        data.pos = pos.clone();
        data.initPos = pos.clone();
        data.heroRace = config.race;
        data.direction = BattleUtils.getDirectionByID(data.campPosType);
        data.updateFlag = BattleUpdateFlowFlag.ALL;
        let avatarCfg = BattleUtils.getAvatarCfg(config.code, EBattleType_Battle_Enum.EBattleTypeTest)

        let dermaCode = Number(this.dermaCode.string)
        if(dermaCode){
            let a = AvatarLO.get(dermaCode);
            if(a){
                avatarCfg = a
            }
        }
        
        data.model = avatarCfg.model;
        data.modelScale = avatarCfg.size / 100;
        data.isModelMulTex = avatarCfg.isMulTex == 1;

        return data;
    }


    createEnemy(index: number): BattleEntityData | undefined {
        let config = HeroLO.get(41000109)
        if (!config) return;
        const camp = 2;
        let cfg = DEBUG_COMFIG[camp][index];

        let data = new BattleEntityData();
        data.entityType = BattleEntityType.HERO
        data.camp = camp
        data.campPosType = BattleCampPosType.Right,
        data.playerId = 101
        data.anger = 0
        data.angerMax = config.maxEnergy
        data.code = 41000109
        data.entityId = cfg.entityID
        data.level = 1
        data.active = true;
        data.life = 100
        data.scale = BATTLE_NORMAL_SCALE
        data.lifeMax = 100
        let pos = BattleUtils.GetPosByID(data.entityId, BattlePosConfigType.Normal, data.campPosType);
        data.pos = pos.clone();
        data.initPos = pos.clone();
        data.heroRace = config.race;
        data.direction = BattleUtils.getDirectionByID(data.campPosType);
        let avatarCfg = BattleUtils.getAvatarCfg(config.code, EBattleType_Battle_Enum.EBattleTypeTest)
        data.model = avatarCfg.model;
        data.modelScale = avatarCfg.size / 100;
        data.isModelMulTex = avatarCfg.isMulTex == 1;
        data.updateFlag = BattleUpdateFlowFlag.ALL;
        return data;
    }

    private log(msg: string) {
        this.log_label.string = msg
    }

    onPlayerUpdate() {
        this.procressBattle();
    }


    onEnemyUpdate() {
        this.procressBattle();
    }


    reloadRes() {
        console.log("重新加载行为树");
        this._skillDataReady = false;
        SkillBTDataLoader.Ins.clear();
        this.loadRes();

    }

    onPlay() {

        if (!this._skillDataReady) {
            return;
        }

        this._context.reset();
        let rounds = new List<BattleRoundVo>();
        if (this.entities.length >= 2) {

            let skillID = Number(this.skillID.string);
            if (!skillID) {
                this.log(`技能id输入有误:${this.skillID.string},请写入数字`)
                return;
            }

            if (!SkillBTDataLoader.Ins.getSkillVo(this.skillID.string)) {
                // this.log(`行为树配置不存在:${this.skillID.string}`)
                let config = SkillBaseLO.get(skillID)
                if (!config) {
                    this.log(`技能请检查配置不存在:${this.skillID.string}`)
                    return;
                }
            }

            let effectID = Number(this.skillID.string);
            if (!effectID) {
                this.log(`效果id输入有误:${this.skillID.string},请写入数字`)
                return;
            }

            this._skillDebugInfo = { id: skillID, startTime: new Date().getTime(), preparation: 0 }

            let round = new SBattleRound_BattleDef_S2C();
            round.roundNum = 1;
            round.index = 1;
            round.resNum = this.entities.length - 1;
            round.roundRes = new List<SBattleRes_BattleDef_S2C>();
            let sourceData = this.entities.get(0)

            for (let i = 1; i < this.entities.length; i++) {
                let enemy = this.entities.get(i);

                let res = new SBattleRes_BattleDef_S2C();
                res.entityId = enemy.entityId;
                res.sourceId = sourceData.entityId;
                res.value = - Math.floor(Math.random() * 1000000);
                enemy.life -= res.value;
                res.life = enemy.life;
                enemy.anger += 10;
                res.anger = enemy.anger;
                res.skillId = skillID;
                res.status = 8;
                res.effectId = effectID;
                round.roundRes.add(res);
            }
            rounds.add(new BattleRoundVo(round, this._battleuuid));

            this._cacheVo.player = this.playerCode.string;
            this._cacheVo.enemy = this.enemyNum.string;
            this._cacheVo.dermaCode = this.dermaCode.string;
            this._cacheVo.skillID = this.skillID.string;
            let curRate = Math.floor(this.rateSlider.progress * 20) / 10;
            this._cacheVo.rate = curRate;
            this._cacheVo.replay = this.replace.isChecked;
            UserCacheMgr.Ins.saveGlobalData("BattleDebugCacheVo", this._cacheVo);
        }
        this.pushBattleRound(rounds);
    }



    async onPlayEmtity() {

        if (!this._skillDataReady) {
            return
        }

        let rounds = new List<BattleRoundVo>();
        if (this.entities.length >= 2) {

            let skillID = Number(this.skillID.string);
            if (!skillID) {
                this.log(`技能id输入有误:${this.skillID.string},请写入数字`)
                return;
            }

            if (!SkillBTDataLoader.Ins.getSkillVo(this.skillID.string)) {
                // this.log(`行为树配置不存在:${this.skillID.string}`)
                let config = SkillBaseLO.get(skillID)
                if (!config) {
                    this.log(`技能请检查配置不存在:${this.skillID.string}`)
                    return;
                }
            }

            let effectID = Number(this.effectID.string);
            if (!effectID) {
                this.log(`效果id输入有误:${this.effectID.string},请写入数字`)
                return;
            }
            this._skillDebugInfo = { id: skillID, startTime: new Date().getTime(), preparation: 0 }

            let round = new SBattleRound_BattleDef_S2C();
            round.roundNum = 1;
            round.index = 1;
            round.resNum = this.entities.length - 1;
            round.roundRes = new List<SBattleRes_BattleDef_S2C>();
            let sourceData = this.entities.get(1)

            let enemy = this.entities.get(0);

            let res = new SBattleRes_BattleDef_S2C();
            res.entityId = enemy.entityId;
            res.sourceId = sourceData.entityId;
            res.value = - Math.floor(Math.random() * 100);
            enemy.life -= res.value;
            res.life = enemy.life;
            enemy.anger += 10;
            res.anger = enemy.anger;
            res.skillId = skillID;
            res.effectId = effectID;
            round.roundRes.add(res);

            rounds.add(new BattleRoundVo(round, this._battleuuid));

            this._cacheVo.player = this.playerCode.string;
            this._cacheVo.enemy = this.enemyNum.string;
            this._cacheVo.skillID = this.skillID.string;
            let curRate = Math.floor(this.rateSlider.progress * 20) / 10;
            this._cacheVo.rate = curRate;
            this._cacheVo.replay = this.replace.isChecked;
            UserCacheMgr.Ins.saveGlobalData("BattleDebugCacheVo", this._cacheVo);
        }
        this.pushBattleRound(rounds);
    }



    //行为树相关
    public pushBattleRes(res: BattleResVo) {
    }

    //行为树相关
    public pushSyncBattleRes(res: BattleResVo) {
    }

    public executeRes(res: BattleResVo) { }

    public startOneRound(round: number): void {

    }

    public endEndRound(round: number): void {
    }

    public battleEnd(result: number) {


    }

    public printTime(){

        let store = SkillBaseLO.store;

        let ret2 = {}
        let ret = {}
        for (let i = 0; i < store.length; i++) {
            let t = store.getValueByIndex(i);
            if(t.conduct > 0){
                let skillData = SkillBTDataLoader.Ins.getSkillVo(t.conduct.toString());
                if(skillData){
                    let res = new SBattleRes_BattleDef_S2C();
                    res.entityId = 2101
                    res.sourceId = 1101
                    res.value = 0
                    res.life = 0;
                    res.anger = 0;
                    res.skillId = t.id;
                    res.effectId = t.id;
                    let cmd = new BattleResVo(res);
                    let parser = BehaviorTreeParserFactory.instance.createParser(skillData.Node, cmd);
                    ret[t.id] = Math.floor(parser.getCostTime() * 1000);
                    ret2[t.id] = t.conduct;
                }
            }

        }
        console.log("数据", JSON.stringify(ret));
        console.log("数据2", JSON.stringify(ret2));
    }


    update(deltaTime: number) {
        if (this._rate != this.rateText.string) {
            this._rate = this.rateText.string
            let num = Number(this._rate)
            if (num) {
                this.rateSlider.progress = Math.floor(num * 50) / 100;
                this.updateRate(num)
            }
        }

        let curRate = Math.floor(this.rateSlider.progress * 200) / 100
        if (this._rate != curRate.toString()) {
            this._rate = curRate.toString()
            this.rateText.string = curRate.toString();
            this.updateRate(curRate)
        }

        if (this._playDataOK && this.replace.isChecked && this.behaviorTree.isDone) {
            this.onPlay()
        }
    }

    onDestroy() {
    }
}