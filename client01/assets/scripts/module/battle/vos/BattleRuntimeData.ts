import { SkillBTDataLoader } from "../../../core/behavior_tree/SkillBTDataLoader";
import { SkillBTDataLoaderEventType } from "../../../core/behavior_tree/types/SkillBTDataLoaderEventType";
import { resource } from "../../../extension/resources/ResourceManager";
import { UIUtils } from "../../../core/utils/UIUtils";
import { List } from "../../../extension/basecore/List";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattlePathUtils } from "../utils/BattlePathUtils";
import { IBattleFrame } from "../utils/IBattleFrame";


/*
* 除了BattleMgr， 其他不要持有这个类的引用
*/

export class BattleRuntimeData {
    private _view: IBattleFrame;

    //战斗UUID
    private _queue: List<string> = new List<string>();

    private _battleType: EBattleType_Battle_Enum;

    private _force: boolean = false;

    constructor(battleType: EBattleType_Battle_Enum, view: IBattleFrame) {
        this.loadlist = [];
        this.loaded = {};
        this._battleType = battleType;
        this._view = view;
    }

    /////////////////////////////////////////战斗界面相关///////////////////////////////////////

    public start() {
        //获取当前的uuid进行
        let uuid = this.firstBattle();
        this._view.start(uuid);
    }

    public replay() {
        if (this._view) {
            this._view.replay();
        }
    }

    public reset() {
        if (this._view) {
            this._view.reset();
        }
    }

    public setLayer(layer: cc.Node, isAlign: boolean = false) {
        this._view.setParent(layer, isAlign);
    }

    public focus(value: boolean) {
        this._force = value;
        this._view.focus(value);
    }

    public get battleType(): EBattleType_Battle_Enum {
        return this._battleType
    }

    public get isFocus(): boolean {
        return this._force;
    }

    /////////////////////////////////////////战斗界面相关///////////////////////////////////////

    /////////////////////////////////////////多战斗缓存///////////////////////////////////////

    public addBattle(uuid: string) {
        this._queue.add(uuid);
    }

    public removeBattle(uuid: string) {
        this._queue.remove(uuid);
    }

    public firstBattle(): string {
        return this._queue[0] || "";
    }

    public nextBattle(): string {
        return this._queue[1] || "";
    }

    public get isInBattle(): boolean {
        return this._view?.isBattling || false;
    }

    public hasBattle(): boolean {
        return this._queue.length > 0;
    }

    public lastBattle(): string {
        return this._queue[this._queue.length - 1] || "";
    }

    /////////////////////////////////////////多战斗缓存///////////////////////////////////////


    /////////////////////////////////////////资源-预加载相关///////////////////////////////////////

    //将要加载的资源
    public loadlist: string[];
    //已加载的资源路径
    private loaded: {} = {};
    //预加载资源
    private _cacheAssets: List<cc.Asset> = new List<cc.Asset>();

    public cacheAsset(asset: cc.Asset) {
        resource.ResourceManager.sInstance.cacheAsset(asset);
        this._cacheAssets.add(asset);
    }

    public freeAllAssets() {
        for (let i = 0; i < this._cacheAssets.length; i++) {
            let element = this._cacheAssets[i];
            resource.ResourceManager.sInstance.uncacheAsset(element);
        }
        this._cacheAssets.clear();
    }

    public addLoadingAsset(path: string) {
        if (!this.loaded[path]) {
            //加载队列
            this.loadlist.push(path)
        }
    }

    public setAssetLoaded(path: string) {
        // BattleLog.log(this, "路径缓存：", path);
        if (this.loaded[path] < 0) {
            //加载队列
            this.loaded[path] = true;
        }
    }

    public get isLoaded(): boolean {
        return this.loadlist.length <= 0 && this._view.isInitUI;
    }

    //加载放在这里
    private _loadId = 0;
    private _loadCB;
    get viewInitDone() {
        return this._view?.isInitUI || false
    }
    public startLoadResource(cb) {
        let path = this._view.viewPrefab;
        this._loadCB = cb;
        this._loadId = resource.ResourceManager.sInstance.load(path, cc.Prefab, this.onViewPrefabLoadFinish.bind(this));
    }

    protected onViewPrefabLoadFinish(err: Error, prefab: cc.Prefab) {
        this.cacheAsset(prefab);
        this._view.init(prefab);
        this.loadSkillConfig();
    }

    private loadSkillConfig() {
        SkillBTDataLoader.Ins.addListener(SkillBTDataLoaderEventType.Loaded, this.onLoadSkillConfig, this);
        SkillBTDataLoader.Ins.loadConfig(BattlePathUtils.getSkillConfigPath());
    }

    private onLoadSkillConfig() {
        SkillBTDataLoader.Ins.removeListener(SkillBTDataLoaderEventType.Loaded, this.onLoadSkillConfig, this);
        let resList = [];
        resList = resList.concat(this.loadlist);
        if (resList.length > 0) {
            this._loadId = resource.ResourceManager.sInstance.loadList(resList, cc.Prefab, this.onLoadFinish.bind(this, resList));
        } else {
            let cb = this._loadCB;
            this._loadCB = undefined;
            if (cb) {
                cb();
            }
        }
    }

    protected onLoadFinish(pathList: string[], err: Error, lists: cc.Asset[]) {
        for (let i = 0; i < lists.length; i++) {
            let asset = lists[i];
            let path = pathList[i];
            this.setAssetLoaded(path);
            this.cacheAsset(asset);
        }
        this.loadlist.length = 0;

        let cb = this._loadCB;
        this._loadCB = undefined;
        this._loadId = 0;
        if (cb) {
            cb();
        }

        // //初始化英雄的实例
        // // this._schelID = setInterval(()=>{
        // //     if(NodeObjectFactory.Ins.getPoolSize(NodeObjectType.BattleHeroObj) >= runtime.heroNum){
        // //         clearInterval(this._schelID);
        // //         this._schelID = 0;
        // this.preInstantiateCallBack();
        // //     }else{
        // //         //
        // //         let heroPrefab = this._battleLayer.getComponentInChildren(BattleHUD).heroPerfab;
        // //         let node = cc.instantiate(heroPrefab);
        // //         NodeObjectFactory.Ins.put(NodeObjectType.BattleHeroObj, node);
        // //     }
        // // }, 100);

    }

    public stopLoadResource() {
        if (this._loadId) {
            resource.ResourceManager.sInstance.stopLoad(this._loadId)
            this._loadId = 0;
        }
        SkillBTDataLoader.Ins.removeListener(SkillBTDataLoaderEventType.Loaded, this.onLoadSkillConfig, this);
    }

    //英雄数量
    private _heroNum: number = 0;
    public set heroNum(v: number) {
        this._heroNum = v;
    }
    public get heroNum() {
        return this._heroNum;
    }

    /////////////////////////////////////////资源-预加载相关///////////////////////////////////////


    public destory() {
        this.freeAllAssets();
        this._view.destory();
        this.loadlist = []
        this.loaded = {}
        this._queue.clear();
    }
}