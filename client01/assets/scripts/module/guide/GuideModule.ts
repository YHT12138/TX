import { GuideFlowLO } from "../../config/GuideFlowLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { ExpressionParser } from "../../extension/basecore/ExpressionParser";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { GetGuideInfoR_LoginGame_S2C, SetGuideInfo_LoginGame_C2S } from "../../proxy/proto/LoginGameProto";
import { LoginGameProxy } from "../../proxy/proxy/LoginGameProxy";
import { ChampionModule } from "../champion/ChampionModule";
import { ChampionModuleEventType } from "../champion/types/ChampionModuleEventType";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { StoryMgr } from "../story/StoryMgr";
import { StoryView } from "../story/StoryView";
import { SummonerModule } from "../summoner/SummonerModule";
import { SummonerModuleEventType } from "../summoner/types/SummonerModuleEventType";
import { guideConditionsRegiste } from "./GuideConditions";
import { GuideView } from "./GuideView";
import { GuideLockTypes } from "./types/GuideLockTypes";
import { GuideModuleEventType } from "./types/GuideModuleEventType";
import { GuideCacheInfo } from "./vos/GuideCacheInfo";
import { GuideFlowVo } from "./vos/GuideFlowVo";
import { GuideStepVo } from "./vos/GuideStepVo";

@RefClass
@MVCRegister
export class GuideModule extends BaseModule<GuideModuleEventType>  {
    onLoad(): void {
    }
    
    onUpdateData(): void {
        // LoginGameProxy.Ins.GetGuideInfoRequest([]);
        // this.forceTrigger();
    }

    private static _ins: GuideModule;
    public static get Ins(): GuideModule {
        if (!this._ins) {
            this._ins = new GuideModule();
        }
        return this._ins;
    }

    //跳过新手标记
    public static SKIP_FLAG : string = "GUIDE_SKIP_ALL";

    private _skip : boolean = false;
    private _DEBUG : boolean = true;
    
    private _leftFlowTable : Dictionary<number, GuideFlowVo> = new Dictionary<number, GuideFlowVo>();
    private _leftFlowID: List<number> = new List<number>();
    private _doingFlowID: number[] = []; //正在执行的FlowID

    public serverGuideInfo: any = {};
    private _expressParser : ExpressionParser = new ExpressionParser();;
    private _delayTimer:number =  0;
    private _lockFlags:number = 0;
    // private _envEnable : boolean = false;


    private constructor() {
        super();
        // this.serverGuideInfo = {}
        // this._leftFlowTable = new Dictionary<number, GuideFlowVo>();
        // this._doingFlowID = [];
        // this._leftFlowID = new List<number>();
        // this._expressParser = new ExpressionParser();
        guideConditionsRegiste(this._expressParser);
        // this._envEnable = false;
    }

    protected log(...params: any){
        if(this._DEBUG) {
            super.log(...params);
        }
    }

    public get doingFlow(): GuideFlowVo[]{
        let flows = [];
        for (let i = 0; i < this._doingFlowID.length; i++) {
            let id = this._doingFlowID[i];
            if(this._leftFlowTable.contains(id)){
                flows.push(this._leftFlowTable.getValue(id));
            }
        }
        return flows;
    }

    private getStepVo():GuideStepVo {
        for (let i = 0; i < this._doingFlowID.length; i++) {
            let id = this._doingFlowID[i];
            if(this._leftFlowTable.contains(id)){
                let flowVo = this._leftFlowTable[id];
                let step = flowVo.getCurStep();
                if (step != null)
                    return step;
            }
        }

        return null;
    }

    public onEnterGame(){
        this.loadCacheData();
        this._lockFlags = 0;
        if(this.isSkip) {
            return;
        }

        this.initFlowEnableID();
        if (this._leftFlowID.length > 0) {
            this.addEvents();
        }

        // UIMgr.Ins.addListener(UIEventType.Open, this.onViewOpenHandler, this);
        
    }

    public onExitGame(){
        // UIMgr.Ins.removeListener(UIEventType.Open, this.onViewOpenHandler, this);
        this.removeEvents();
        this._lockFlags = 0;

        if(this._delayTimer > 0){
            TimeMgr.Ins.remove(this._delayTimer);
            this._delayTimer = 0;
            // clearTimeout(this._delayTimer)
        }
        // this._envEnable = false;
        this.clearCacheData();
    }

    private addEvents() {
        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this.onViewOpenAnimationHandler, this);
        UIMgr.Ins.addListener(UIEventType.Close, this.onViewCloseHandler, this);
        UIMgr.Ins.addListener(UIEventType.TweenPlayDone, this.onUpdateHandler, this);
        HangUpModule.Ins.addListener(HangUpModuleEventType.Inited, this.onMapLoaded, this);
        HangUpModule.Ins.addListener(HangUpModuleEventType.BattleStart, this.onUpdateHandler, this);
        HangUpModule.Ins.addListener(HangUpModuleEventType.TipClickTimeout, this.onUpdateHandler, this);
        SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerInfoUpdate, this.onUpdateHandler, this);
        HeroModule.Ins.addListener(EHeroEventType.OnFormationHeroInfoUpdate, this.onUpdateHandler, this);
        HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this.onUpdateHandler, this);
        ChampionModule.Ins.addListener(ChampionModuleEventType.ChampionInfoUpdate, this.onUpdateHandler, this);
    }

    private removeEvents() {
        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this.onViewOpenAnimationHandler, this);
        UIMgr.Ins.removeListener(UIEventType.Close, this.onViewCloseHandler, this);
        UIMgr.Ins.removeListener(UIEventType.TweenPlayDone, this.onUpdateHandler, this);
        HangUpModule.Ins.removeListener(HangUpModuleEventType.Inited, this.onMapLoaded, this);
        HangUpModule.Ins.removeListener(HangUpModuleEventType.BattleStart, this.onUpdateHandler, this);
        HangUpModule.Ins.removeListener(HangUpModuleEventType.TipClickTimeout, this.onUpdateHandler, this);
        SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerInfoUpdate, this.onUpdateHandler, this);
        HeroModule.Ins.removeListener(EHeroEventType.OnFormationHeroInfoUpdate, this.onUpdateHandler, this);
        HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this.onUpdateHandler, this);
        ChampionModule.Ins.removeListener(ChampionModuleEventType.ChampionInfoUpdate, this.onUpdateHandler, this);
    }

    public tiggerCheck(isForce:boolean = false){
        if (this.isSkip)
            return;

        if (this._leftFlowID.length <= 0)
            return;
        
        if (isForce) {
            if (this._delayTimer > 0) {
                TimeMgr.Ins.remove(this._delayTimer);
                this._delayTimer = 0;
            }
            
            this.checkTodoFlow();
            return;
        }

        if (this._delayTimer > 0)
            return;
        
        this._delayTimer = TimeMgr.Ins.callLater(0.1, ()=>{
            this._delayTimer = 0;
            this.checkTodoFlow();
        });
        // if(!this.isSkip && this._envEnable){
        //     clearTimeout(this._delayTimer)
        //     this._delayTimer = setTimeout(()=>{
        //         this._delayTimer = undefined;
        //         clearTimeout(this._delayTimer)
        //         this.checkTodoFlow();
        //     }, 100);
        // }
    }

    public onMapLoaded(){
        // if(!this._envEnable){
        //     this.initFlowEnableID();
        //     this._envEnable = true;
            
        //     this.tiggerCheck();
        // }

        // this.addEvents();
        this.tiggerCheck();
    }


    public onViewOpenHandler(uiMgr, args:any[]){
        if (args[0] == "GuideView" ){
            return 
        }
        if(!this.isSkip && this._delayTimer != undefined){
            clearTimeout(this._delayTimer)
            this._delayTimer = undefined;
        }
    }

    public onViewOpenAnimationHandler(uiMgr, args:any[]){
        let viewName = args[0];
        if (viewName == "GuideView"){
            return 
        }
        this.log("open viewName", viewName);
        if(!this.isSkip && this._delayTimer != undefined){
            clearTimeout(this._delayTimer)
            this._delayTimer = undefined;
        }

        this.tiggerCheck(true);
    }

    public manualTrigger(){
        this.tiggerCheck();
    }

    public forceTrigger(){
        this.checkTodoFlow();
    }
    
    public onUpdateHandler(uiMgr, args:any[]){
        this.tiggerCheck();
    }

    public onViewCloseHandler(uiMgr, args:any[]){
        this.tiggerCheck();
    }

    public onMoveCompleteInMap(map, args:any[]){
        this.tiggerCheck();
    }

    public onMapEnitiyDelete(map, args:any[]){
        this.tiggerCheck();
    }

    public skipGuide(){
        // this.setGuideInfo(GuideModule.SKIP_FLAG);
    }

    //获取所有可执行的ID
    private initFlowEnableID(){
        this.log(`--------------------GUIDE INIT----------------------`)
        this._leftFlowTable.clear();
        this._leftFlowID.clear();

        let flowConfigs = GuideFlowLO.store;
        for (let i = 0; i < flowConfigs.length; i++) {
            let flow = flowConfigs.getValueByIndex(i);
            if(this.serverGuideInfo[flow.id] != 1){
                this._leftFlowTable.add(flow.id, new GuideFlowVo(flow));
                this._leftFlowID.add(flow.id);
            }
        }

        this._leftFlowID.sort((a:number, b:number) =>{
            let ac = this._leftFlowTable.getValue(a);
            let bc = this._leftFlowTable.getValue(b);
            return ac.config.order - bc.config.order;
        })
        
        this.log(`指引个数${this._leftFlowID.length}`)
        this.log(`--------------------GUIDE INIT----------------------`)
    }

    private checkTodoFlow() {
        if (this._leftFlowID.length <= 0) {
            this.removeEvents();
            return;
        }
            

        this._doingFlowID = []
        this.log(`--------------------CHECK FLOW ID----------------------`)

        if(this._DEBUG){
            let ret = []
            for (let i = 0; i < this._leftFlowID.length; i++) {
                ret.push(this._leftFlowID[i]);
            }
            this.log("现有指引结果", ret);
        }

        /* 1.检查指引是否有效，记录有效ID*/
        for (let i = 0; i < this._leftFlowID.length; i++) {
            let id = this._leftFlowID[i];
            let flow = this._leftFlowTable.getValue(id);
            flow.check(this._expressParser);
            if(flow.isFinish){
                //NOTING
            }else if(flow.isValid){
                this._doingFlowID.push(flow.id);
                //只处理一个
                break;
            }
        };
        this.log(`--------------------CHECK FLOW----------------------`)
        if(this._DEBUG){
            for (let i = 0; i < this._doingFlowID.length; i++) {
                let id = this._doingFlowID[i];
                // let flow = this._leftFlowTable.getValue(id);
                this.log(`id:${id}`);
            }
        }
        this.log(`--------------------EXCUTE FLOW----------------------`)
        this.excuteFlow();
        this.log(`--------------------MARK FLOW DONE----------------------`)
        this.markFlow();
        this.removeFinishFlow();
        this.log(`--------------------CHECK FLOW(DONE)----------------------`)
    }

    private excuteFlow(){
        let hasFlow = false;
        let hasStep = false;

        let locks = 0;
        // let locks = this._lockFlags;
        for (let i = 0; i < this._doingFlowID.length; i++) {
            let fid = this._doingFlowID[i];
            let flow = this._leftFlowTable.getValue(fid);
            hasFlow = true;
            
            let ok = this.commonStepCheckEnable();
            if(!ok){
                flow.curStepIndex = -1;
            }else{
                flow.checkStep(this._expressParser);
            }
            /* 有指引才设置界面 */
            if(flow.curStepIndex >= 0){
                hasStep = true;
                let stepVo = flow.getCurStep();
                locks = locks | stepVo.lockID;
            }
            this.log(`显示指引 id:${flow.id}\t描述：${flow.getCurStep() ? flow.getCurStep().id : "无"}`);
        }

        if (locks != this._lockFlags) {
            this._lockFlags = locks;
            this.dispatchEvent(GuideModuleEventType.LockUpdate);
        }
        
        if(hasStep){
            let stepVo = this.getStepVo();
            if (stepVo != null && stepVo.storyID > 0 && StoryMgr.Ins.curStoryId != stepVo.storyID) {
                StoryMgr.Ins.playStory(stepVo.storyID);
                return;
            }
            // if(hasFlow){
            UIMgr.Ins.open(GuideView, UILayerType.Guide);
        }else{
            UIMgr.Ins.close(GuideView);
        }
    }

    /* 设置完成的指引 */
    private markFlow(){
        for (let i = 0; i < this._leftFlowID.length; i++) {
            let id = this._leftFlowID[i];
            let flow = this._leftFlowTable.getValue(id);
            if(flow.isFinish && this.serverGuideInfo[flow.id] != 1){
                this.setGuideInfo(flow.id);
                //重新检查一次
                this.tiggerCheck();
                this.log(`设置指引（完成） id:${flow.id}`);
            }
        }
    }

    /* 删除完成的指引 */
    private removeFinishFlow(){
        let willRemove = [];
        for (let i = 0; i < this._leftFlowID.length; i++) {
            let id = this._leftFlowID[i];
            let flow = this._leftFlowTable.getValue(id);
            if(flow.isFinish){
                willRemove.push(id);
            }
        }

        for (let i = 0; i < willRemove.length; i++) {
            let flowID =  willRemove[i];
            this._leftFlowID.remove(flowID);
            // let t = this._leftFlowTable.remove(flowID);
            this.log(`移除指引（完成） id:${flowID}`);
        }
        if(willRemove.length > 0){
            //重新检查一次
            this.log("willRemove", willRemove);
            this.tiggerCheck();
        }
    }

    public runOperation(operation: string){
        return this._expressParser.run(operation);
    }

    public checkAllCondition(conditions: string) {
        return this._expressParser.run(conditions);
    }

    public checkAllTarget(targets: string) {
        return this._expressParser.run(targets);
    }

    public setGuideInfo(id) {
        this.serverGuideInfo[id] = 1;
        let c2s = new SetGuideInfo_LoginGame_C2S();
        c2s.guide = id.toString();
        LoginGameProxy.Ins.SetGuideInfoRequest(c2s, []);
        this.dispatchEvent(GuideModuleEventType.Update);
    }

    public updateGuideInfo(guideInfo: GetGuideInfoR_LoginGame_S2C){
        this.serverGuideInfo = JSON.parse(guideInfo.guide);
        this.dispatchEvent(GuideModuleEventType.Update);
    }

    public markStep(flowID: number, stepID:number){
        let flow = this._leftFlowTable.getValue(flowID);
        if(flow){
            flow.markStepID(stepID);
        }
        this.manualTrigger();
    }

    public get isSkip():boolean {
        return this._skip || this.serverGuideInfo[GuideModule.SKIP_FLAG];
    }
    public set isSkip(value:boolean) {
        this._skip = value;
    }

    public isLock(type:GuideLockTypes):boolean {
        return (this._lockFlags & type) > 0;
    }

    public isAdventureEventTiggered(eventID:number){
        return this._cache.adventureEventRecord.indexOf(eventID) >= 0;
    }

    public commonStepCheckEnable(){
        let isStoryOpen = UIMgr.Ins.isOpen(StoryView);
        return !isStoryOpen
    }

    //数据缓存
    private _cache!: GuideCacheInfo;
    /**
    * @description: 加载持久化数据
    */
    public loadCacheData() {
        this._cache = UserCacheMgr.Ins.getData<GuideCacheInfo>("GuideCacheInfo");
        if (this._cache == null) {
            this._cache = new GuideCacheInfo();
        }
    }


    /**
    * @description: 保存持久化数据
    */
    public saveCacheData() {
        UserCacheMgr.Ins.saveData("GuideCacheInfo", this._cache);
    }
}
