import { BaseComponent } from '../../extension/components/BaseComponent';
import { HeroLO } from '../../config/HeroLO';
import { BehaviorGloableDef } from '../../core/behavior_tree/BehaviorGloableDef';
import { BehaviorTree } from '../../core/behavior_tree/BehaviorTree';
import { SkillBTDataLoader } from '../../core/behavior_tree/SkillBTDataLoader';
import { SkillBTDataLoaderEventType } from '../../core/behavior_tree/types/SkillBTDataLoaderEventType';
import { UserCacheMgr } from '../../core/userCache/UserCacheMgr';
import { ResPathUtils } from '../../core/utils/ResPathUtils';
import { List } from '../../extension/basecore/List';
import { BtnEventType } from '../../extension/components/GameBtn/BtnEventType';
import { GameButton } from '../../extension/game/GameButton';
import { EBattleType_Battle_Enum } from '../../proxy/proto/BattleProto';
import { EEntityType_Common_Enum } from '../../proxy/proto/CommonProto';
import { BattleBuilderMgr } from '../battle/behavior_extends/builder/BattleBuilderMgr';
import { BattleAI } from '../battle/component/BattleAI';
import { BattleBlackboard } from '../battle/component/BattleBlackboard';
import { IBattleAgency } from '../battle/component/IBattleAgency';
import { BattleData, BattleEntityData, BattleTeamData } from '../battle/data/BattleDataDefine';
import { BattleCampPosType, BattleEntityType, BattleUpdateFlowFlag, BATTLE_ENTITY_POS, BATTLE_NORMAL_SCALE, BattlePosConfigType } from '../battle/define/BattleClientDef';
import { BattleStateEvents } from '../battle/events/BattleStateEvents';
import { BattleUtils } from '../battle/utils/BattleUtils';
import { BattleResVo } from '../battle/vos/res/BattleResVo';
import { EntityDataLoader } from '../common/entites/EntityDataLoader';
import { HeroDataLoader } from '../common/entites/loader/HeroDataLoader';
import { BattleAIDebugCacheVo } from './vos/BattleAIDebugCacheVo';
const { ccclass, property } = cc._decorator;

@ccclass
export class BattleAIDebug extends BaseComponent implements IBattleAgency {

    @property(cc.EditBox)
    playerCodes: cc.EditBox = undefined;

    @property(GameButton)
    playerCodesBtn: GameButton = undefined;

    @property(cc.EditBox)
    passID: cc.EditBox = undefined;

    @property(GameButton)
    passIDBtn: GameButton = undefined;

    @property(cc.EditBox)
    rateText: cc.EditBox = undefined;

    @property(cc.Slider)
    rateSlider: cc.Slider = undefined;

    @property(cc.Toggle)
    replace: cc.Toggle = undefined;

    @property(cc.Label)
    log_label: cc.Label = undefined

    @property(BattleBlackboard)
    render: BattleBlackboard = undefined

    @property(BehaviorTree)
    behaviorTree: BehaviorTree = undefined

    @property(BattleAI)
    battleAI: BattleAI = undefined

    @property(cc.String)
    skillConfigPath: string = ResPathUtils.getSkillPath("data")
    
    private _rate: string = "";

    private _skillDataReady: boolean = false;

    battleStatus: BattleData = new BattleData()
    teams: List<BattleTeamData> = new List<BattleTeamData>();
    entities: List<BattleEntityData> = new List<BattleEntityData>();

    _playDataOK: boolean = false;

    private _passID : number = 0;
    private _passSubID : number = 0;
    private _cacheVo !: BattleAIDebugCacheVo;

    private _resIndex : number = 0;

    onLoad() {

        aswallow.extAssetMgr.init();
        BehaviorGloableDef.TEST_MODEL = true;

        this.battleAI.world.agency = this;
        
        let cache = UserCacheMgr.Ins.getGlobalData<BattleAIDebugCacheVo>("BattleAIDebugCacheVo");
        if (cache) {
            this.playerCodes.string = cache.codes;
            this.passID.string = cache.passID;
            this.rateSlider.progress = cache.rate;
            this.rateText.string = cache.rate.toString();
            this.replace.isChecked = cache.replay;
            this._cacheVo = cache;
        } else {
            this._cacheVo = new BattleAIDebugCacheVo();
        }

        this._skillDataReady = false;
    }

    onEnable() {
        this.node.on(BattleStateEvents.Ready, this.onRenderReady, this);
        this.node.on(BattleStateEvents.Start, this.onWillPlay, this);
        this.node.on(BattleStateEvents.End, this.onWillFinish, this);
        this.playerCodesBtn.addListener(BtnEventType.OnTouchTap, this.onPlayerUpdate, this);
        this.passIDBtn.addListener(BtnEventType.OnTouchTap, this.onEnemyUpdate, this);
        SkillBTDataLoader.Ins.addListener(SkillBTDataLoaderEventType.Loaded, this.loadResComplete, this);
    }

    onDisable() {
        this.node.off(BattleStateEvents.Ready, this.onRenderReady, this);
        this.node.off(BattleStateEvents.Start, this.onWillPlay, this);
        this.node.off(BattleStateEvents.End, this.onWillFinish, this);
        this.playerCodesBtn.removeListener(BtnEventType.OnTouchTap, this.onPlayerUpdate, this);
        this.passIDBtn.removeListener(BtnEventType.OnTouchTap, this.onEnemyUpdate, this);
        SkillBTDataLoader.Ins.removeListener(SkillBTDataLoaderEventType.Loaded, this.loadResComplete, this);
    }

    onRenderReady() {
        this.onWillPlay();
    }
    
    onWillPlay() {
        // //处理战报
        this._resIndex = 0;
        this.battleAI.play();
        
    }

    public startOneRound(round: number): void {
    }


    public endEndRound(round: number): void {
    }


    public battleEnd(result: number){
    }


    onWillFinish() {
        //TODO
    }

    start() {
        this.render.camera.setCameraEnable(true);
    }

    //外面调用
    private onLoadDataFinish(){
        this.loadRes();
    }

    private loadRes() {
        SkillBTDataLoader.Ins.loadConfig(this.skillConfigPath);
    }

    private loadResComplete(target, args){
        let err = args[0]
        if(!err){
            this._skillDataReady = true;
            this.procressBattle();
        }
    }

    //开始战斗技能
    private procressBattle() {
        // 设置数据
        this.entities.clear();
        // this.battleAI.clear();

        let str = this.playerCodes.string;

        let codes = str.split(",");

        for (let i = 0; i < codes.length; i++) {
            let pid = 10001;
            let entityID = 110 + i+1;
            let entity = this.createEntity(codes[i], pid, entityID, BattleEntityType.HERO);
            if (entity) {
                this.entities.add(entity)
                this.battleAI.addEntity(entity);
            }
        }
        //加一个火炬
        {
            let pid = 10001
            let entityID = 110 + 9;
            let entity = this.createEntity("88888", pid, entityID, BattleEntityType.TORCH);
            if (entity) {
                this.entities.add(entity)
                this.battleAI.addEntity(entity);
            }
        }

        let passID = Number(this.passID.string);
        if (passID) {
            // let passCfg = 
            let str = this.playerCodes.string;
            let codes = str.split(",");
            for (let i = 0; i < codes.length; i++) {
                let pid = 20001;
                let entityID = 210 + i+1;
                let entity = this.createEntity(codes[i], pid, entityID, BattleEntityType.HERO);
                if (entity) {
                    this.entities.add(entity)
                    this.battleAI.addEntity(entity);
                }
            }
        } else {
            this.logText(i18n`关卡输入有误:${this.passID.string},请写入数字`)
        }

        this.render.setData(this.battleStatus, this.teams, this.entities);
    }

    //行为树相关
    public pushBattleRes(res: BattleResVo) {
        let parser = BattleBuilderMgr.getInstance.buildWithSingleCommand(res);
        console.log("创建的行为树", parser);
        this.behaviorTree.add(parser);
    }

    //行为树相关
    public pushSyncBattleRes(res: BattleResVo) {
        let parser = BattleBuilderMgr.getInstance.buildWithSingleCommand(res);
        console.log("创建的行为树", parser);
        this.behaviorTree.addSyncRun(parser);
    }

    public executeRes(res: BattleResVo) { }

    updateRate(rate: number) {
        console.log("刷新速率", rate)
        this.render.setTimeScale(rate)
    }

    createEntity(code:  string, pid: number, entityID: number, entityType: BattleEntityType ): BattleEntityData | undefined {
        let newCode = Number(code);
        if (!newCode) {
            this.logText(i18n`英雄id有误:${newCode},请写入数字`)
            return;
        }

        const camp = BattleUtils.GetCampByID(entityID);
        let data = new BattleEntityData();
        data.entityType = BattleEntityType.HERO;
        data.camp = camp
        data.campPosType = BattleCampPosType.Left;
        data.playerId = pid
        data.anger = 0
        data.code = newCode
        data.entityId = entityID;
        data.level = 1
        data.active = true;
        data.life = 1000
        data.lifeMax = 1000
        data.scale = BATTLE_NORMAL_SCALE
        let pos = BattleUtils.GetPosByID(entityID, BattlePosConfigType.Normal, BattleCampPosType.Left);
        data.pos = pos.clone();
        data.initPos = pos.clone();
        data.updateFlag = BattleUpdateFlowFlag.ALL;
    
        if(entityType == BattleEntityType.HERO){
            let config = HeroLO.get(newCode)
            if (!config) {
                this.logText(i18n`单位id有误:${newCode},请检查配置`)
                return;
            }
            data.angerMax = config.maxEnergy
            data.heroRace = config.race;
            let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, newCode) as HeroDataLoader;
            data.model = heroDataLoader.originModel;

        }else if(entityType == BattleEntityType.TORCH){
            data.angerMax = 100;
            data.heroRace = 0
            data.model =  ""
        }

        return data;
    }

    private logText(msg: string) {
        this.log_label.string = msg
    }

    onPlayerUpdate() {
        this.procressBattle();
    }

    onEnemyUpdate() {
        this.procressBattle();
    }
    

    onPlay() {
        if (!this._skillDataReady) {
            return;
        }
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