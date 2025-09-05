
import { ChessModuleEventType } from "./Types/ChessModuleEventType";
import { ChessGridVo } from "./Vos/ChessGridVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { ChessItemEventType } from "../ChressView/Types/ChessItemEventType";
import { ChessView } from "../ChressView/ChessView";
import { ResBase } from "../../../../../extension/view/compoment/ResBase";
import { Dictionary } from "../../../../../extension/basecore/Dictionary";
import { ChessItem } from "../ChressView/ChessItem";
import { List } from "../../../../../extension/basecore/List";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { BaseModule } from "../../../../../extension/module/BaseModule";
import { Mathf } from "../../../../../extension/basecore/Mathf";
import { RandomUtils } from "../../../../../extension/utils/RandomUtils";
import { SystemModule } from "../../../../system/SystemModule";
import { ChessMinGameView } from "../../../../chessMinGame/views/ChessMinGameView";


/**
 * @description:
 * @author: Zeros
 */
@RefClass
export class ChessModule extends BaseModule<ChessModuleEventType>
{
    private static m_Ins: ChessModule;
    public static get Ins(): ChessModule {
        if (this.m_Ins == null) {
            this.m_Ins = new ChessModule();
        }

        return this.m_Ins;
    }

    private constructor() {
        super();
    }
    onEnterGame() {
    }
    onExitGame() {
        this._chessItemPrefab = null
    }
    onLoad() { }
    onUpdateData() { }
    //英雄数量对应的画布尺寸
    private static readonly CanvasSizeStore: List<cc.Vec2> = new List<cc.Vec2>(new cc.Vec2(3, 3), new cc.Vec2(4, 4), new cc.Vec2(5, 4), new cc.Vec2(5, 5));
    //上、右、下、左的四个方向
    private static readonly FourDirection: List<cc.Vec2> = new List<cc.Vec2>(cc.Vec2.UP, cc.Vec2.RIGHT, cc.Vec2.UP.mulSelf(-1), cc.Vec2.RIGHT.mulSelf(-1));
    //格子尺寸，格子大小100 + 间隔10
    public static readonly GridSize: cc.Vec3 = new cc.Vec3(130, 130);
    //当前生成格子的偏移位置
    public static readonly SpawnChessOffsetY: number = 0;
    //超级技能需要的棋子数量
    public static readonly TriggerSkillCount: number = 1;
    //棋子等级
    public static readonly ChessLevelStore: List<number> = new List<number>(5, 5);
    //延迟使用技能的时间
    public static readonly DelayUseSkillTime: List<number> = new List<number>(0, 0.4, 1.5);

    private _num_level1: number = undefined

    setBaseScore(num: number) {
        this._num_level1 = num
    }



    //画布大小，格子的总数
    private m_CanvasSize: cc.Vec2 = new cc.Vec2();
    //格子数据缓存库
    private m_GridStore: List<ChessGridVo> = new List<ChessGridVo>();
    //棋子缓存库
    private m_ChessStore: List<ChessItem> = new List<ChessItem>();
    //最大棋子数量
    private m_MaxChess: number = 0;
    //临时的移动棋子列表，用于检查位移时减少gc
    private m_TempMoveChessList: List<ChessItem> = new List<ChessItem>();

    //消除的格子缓存
    private m_EliminateList: List<ChessGridVo> = new List<ChessGridVo>();
    //临时用的消除影响最小列缓存库，用于检查时间少gc
    private m_TempAffectMinRowStore: Dictionary<number, number> = new Dictionary<number, number>();
    //连击验证队列
    private m_ComboLinks: List<List<ChessGridVo>>;
    //生成棋子偏移位置缓存
    private m_SpawnOffsetStore: Dictionary<number, number> = new Dictionary<number, number>();
    //过滤已经检查匹配的列表
    private m_CheckMatchList: List<ChessItem> = new List<ChessItem>();
    //棋子生成时的起始位置y
    private m_CurSpawnChessOffsetY: number = 0;
    //常规资源库
    private m_ResStore: ResBase;
    //路径图片
    private _iconSource: string[] = [];
    public setIconSource(arr: string[]) {
        this._iconSource = arr;
    }

    //界面资源
    private m_ChessView: ChessView | ChessMinGameView

    private m_damageLb: cc.Label;
    private m_damageNum: number;
    /**总分数 */
    getEndNum() {
        return this.m_damageNum
    }


    private _storeNode: cc.Node = undefined
    public setBaseStoreNode(node: cc.Node) {
        this._storeNode = node
    }
    //是否可点击
    private m_IsClickValid = true;
    //英雄类型列表
    private m_HeroTypeList: List<number> = new List<number>();

    //棋子移动状态
    private m_isChessMoveDone: boolean = false;
    //待播放队列
    private m_SkillStackList: List<number> = new List<number>();

    //用来实例化的节点
    private _chessItemPrefab: cc.Node = undefined

    private m_EditorType: number = -1;
    private m_StartList: List<number>;
    private m_AfterList: List<number>;

    public get EditorType(): number {
        return this.m_EditorType;
    }

    public set StartList(value: List<number>) {
        this.m_StartList = value;
        if (this.m_StartList != null)
            this.m_StartList = this.m_StartList.clone();
    }

    public set AfterList(value: List<number>) {
        this.m_AfterList = value;
        if (this.m_AfterList != null)
            this.m_AfterList = this.m_AfterList.clone();
    }

    /**
     * @description: 初始化模块
     */
    public InitModuleCacheData() {
        if (this.m_ResStore == null) {
            this.loadStorePrefab()
        }
        else {
            this.someNeedFun()
        }
    }

    public clearResStore(): void {
        this.m_ResStore = undefined;
    }

    someNeedFun() {
        SystemModule.Ins.loadCacheData()
        this.InitGridStore();
        this.m_IsClickValid = true;
        this.m_isChessMoveDone = false;
        this.m_ChessView.InitGridStore()


        setTimeout(() => {
            this.Start()
        }, 100);

    }

    /**加载一个预制体，预制体上面挂了全部的图片资源 */
    loadStorePrefab() {
        // resource.ResourceManager.sInstance.load('activity/prefabs/views/chess/ChessStore', cc.Prefab, (err: Error, prefab: cc.Prefab) => {
        //     if (err != null) {
        //         return;
        //     }

        // })

        this.m_ResStore = new ResBase();
        this.m_ResStore.init(cc.instantiate(this._storeNode));
        if (this.m_ResStore.Root.parent != null)
            this.m_ResStore.Root.parent.removeChild(this.m_ResStore.Root);

        this.m_ResStore.Root.active = false;
        this.someNeedFun()
    }


    /**直接设置view */
    setChessView(view: ChessView | ChessMinGameView) {
        this.m_ChessView = view
        this.clearResStore()
    }

    /**直接设置lb */
    setDamageLb(lb: cc.Label) {
        this.m_damageLb = lb
        this.m_damageNum = 0
        this.m_damageLb.string = String(this.m_damageNum)
    }

    /**受击函数 */
    damageFunc(num: number) {
        let damage = 0
        if (num < 4) {
            damage = num * this._num_level1
        }
        else if (num < 7) {
            damage += num * this._num_level1 * 2
        }
        else if (num < 10) {
            damage += num * this._num_level1 * 3
        }
        else {
            damage += num * this._num_level1 * 4
        }
        this.m_damageNum += damage
        this.m_damageLb.string = String(this.m_damageNum)
        if (this.m_ChessView) {
            this.m_ChessView.showDamegeLb(num, damage)
        }
    }



    /**直接设置基础节点 */
    setItemPrefab(node: cc.Node) {
        this._chessItemPrefab = node
    }

    /**
     * @description: 清除模块缓存数据
     */
    public ClearCacheData() {
        this.m_damageNum = 0
        this.m_IsClickValid = true;
        this.SetChessClickState(false);
        this.ClearGridStore();
        this.ClearChessItemStore();


        this.m_TempMoveChessList.clear();
        this.m_TempAffectMinRowStore.clear();

        // UIMgr.Ins.close(ChessView);
        this.m_ChessView = null;
    }

    public Start() {
        this.SpawnChess(true);

    }

    //#region 初始化格子缓存库

    /**
     * @description: 初始化格子数据缓存库
     */
    private InitGridStore() {
        //根据英雄数据初始化尺寸
        this.m_HeroTypeList.clear();
        for (let i = 0; i < 4; i++) {
            this.m_HeroTypeList.add(i)
        }
        let heroCount = Mathf.clamp(this.m_HeroTypeList.length - 1, 0, ChessModule.CanvasSizeStore.length - 1);
        this.m_CanvasSize = ChessModule.CanvasSizeStore.get(heroCount);
        this.m_MaxChess = this.m_CanvasSize.x * this.m_CanvasSize.y;

        //初始化格子数据
        this.m_CurSpawnChessOffsetY = this.m_CanvasSize.y * ChessModule.GridSize.x + ChessModule.SpawnChessOffsetY;
        let startX = -(this.m_CanvasSize.x - 1) * ChessModule.GridSize.x / 2;

        for (let y = 0; y < this.m_CanvasSize.y; y++) {
            for (let x = 0; x < this.m_CanvasSize.x; x++) {
                let gridVo = PoolMgr.Ins.impl(ChessGridVo);
                gridVo.IsoPosition = new cc.Vec2(x, y);
                let px = startX + x * ChessModule.GridSize.x;
                let py = y * ChessModule.GridSize.y;// + ChessModule.GridSize.y / 2;
                gridVo.Position = new cc.Vec3(px, py, 0);

                this.m_GridStore.add(gridVo);
            }
        }

        // if (CC_DEBUG)
        //     cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.KeyDownHandler, this);
    }

    /**
     * @description: 清理格子数据缓存库
     */
    private ClearGridStore() {

        this.m_HeroTypeList.clear();


        if (this.m_GridStore.length > 0) {
            for (let i = 0; i < this.m_GridStore.length; i++) {
                PoolMgr.Ins.recover(this.m_GridStore.get(i));
            }

            this.m_GridStore.clear();
        }



        // if (CC_DEBUG)
        //     cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.KeyDownHandler, this);
    }



    // private KeyDownHandler(event: cc.Event.EventKeyboard) {
    //     switch (event.keyCode) {
    //         case 49:
    //             //1
    //             this.m_EditorType = 0;
    //             break;

    //         case 50:
    //             //2
    //             this.m_EditorType = 1;
    //             break;
    //         case 51:
    //             //3
    //             this.m_EditorType = 2;

    //             break;
    //         case 52:
    //             //4
    //             this.m_EditorType = 3;

    //             break;
    //         case 32:
    //             //space
    //             let list = new List<number>();
    //             for (let i = 0; i < this.m_GridStore.length; i++) {
    //                 let vo = this.m_GridStore.get(i);
    //                 if (vo.Item == null) {
    //                     PopMgr.Ins.show("数量不满");
    //                     return;
    //                 }

    //                 list.add(vo.Item.Type);
    //             }

    //             LogMgr.log("[" + list.toString() + "]");
    //             this.m_EditorType = -1;

    //             break;
    //         default:
    //             this.m_EditorType = -1;

    //             break;
    //     }

    //     PopMgr.Ins.show("切换编辑模式:" + this.m_EditorType);
    // }

    /**
     * @description: 清理棋子显示对象
     */
    public ClearChessItemStore() {
        if (this.m_ChessStore.length > 0) {
            for (let i = 0; i < this.m_ChessStore.length; i++) {
                PoolMgr.Ins.recover(this.m_ChessStore.get(i));
            }

            this.m_ChessStore.clear();
        }

        this.m_EliminateList.clear();
    }



    private UpdateChessState() {
        if (!this.m_isChessMoveDone)
            return;



        if (this.m_ChessStore.length < this.m_GridStore.length)
            return;

        if (this.m_SkillStackList.length > 0)
            return;

        if (this.m_ComboLinks != null)
            this.m_ComboLinks.clear();

        this.ResetChessListh();
        this.SetChessClickState(true);
    }

    private SetChessIsLigth(value: boolean, mathList: List<List<ChessGridVo>>) {
        for (let i = 0; i < mathList.length; i++) {
            let list = mathList.get(i);
            for (let u = 0; u < list.length; u++) {
                let gridVo = list.get(u);
                if (gridVo.Item != null) {
                    gridVo.Item.IsLight = value;
                }
            }
        }
    }

    /**
     * @description: 重置棋子的光效
     */
    private ResetChessListh() {
        if (this.m_ChessStore.length > 0) {
            for (let i = 0; i < this.m_ChessStore.length; i++) {
                let item = this.m_ChessStore.get(i);
                item.IsLight = false;
            }
        }
    }

    /**
     * @description: 根据长度排序
     */
    private SortLength(a: List<ChessGridVo>, b: List<ChessGridVo>): number {
        if (a.length > b.length)
            return -1;

        if (a.length < b.length)
            return 1;

        return 0;
    }


    /**
     * @description: 设置棋子可点击状态
     * @param state 运行状态
     * @return:
     */
    public SetChessClickState(isValid: boolean) {
        // LogMgr.LogWarning("SetChessValidState :", isValid);
        if (this.m_IsClickValid == isValid)
            return;

        this.m_IsClickValid = isValid;
        if (this.m_ChessStore.length > 0) {
            let len = this.m_ChessStore.length;
            for (let i = 0; i < len; i++) {
                let item = this.m_ChessStore.get(i);
                item.IsLock = !isValid;
            }
        }
    }

    public IsHitValid(): boolean {
        return this.m_IsClickValid;
    }

    /**
     * @description: 根据位置获取格子数据
     * @param x
     * @param y
     * @return:
     */
    public GetGridVo(x: number, y: number): ChessGridVo {
        if (x < 0 || x >= this.m_CanvasSize.x || y < 0 || y >= this.m_CanvasSize.y)
            return null;

        let index = x + y * this.m_CanvasSize.x;
        if (index >= 0 && index < this.m_GridStore.length)
            return this.m_GridStore.get(index);

        return null;
    }




    /**
     * @description: 获取棋子图标贴图
     * @param heroType 英雄类型
     * @return:
     */
    public GetChessItemSF(heroType: number): string {
        //type是0123总共四种
        return this.GetSpriteFrameCache(heroType);
    }


    /**
     * @description: 获取精灵贴图缓存
     * @param type
     * @return:
     */
    private GetSpriteFrameCache(type: number): string {
        return this._iconSource[type];
    }

    //#endregion

    /**
     * @description: 获取点击的链接棋子列表
     * @param {type}
     * @return:
     */
    public GetTouchChess(x: number, y: number): List<ChessGridVo> {
        let selectVo = this.GetGridVo(x, y);
        if (selectVo == null || selectVo.Item == null || !selectVo.Item.IsMoveDone())
            return null;

        let links = new List<ChessGridVo>();
        links.add(selectVo);
        links = this.GetLinks(selectVo, links);

        return links;
    }

    /**
     * @description: 处理棋子生成器的计时消息
     * @param type 类型
     * @param level 等级
     * @param isoPosition 指定位置
     */
    public SpawnChess(isFirst: boolean = false) {
        if (this.m_ChessStore.length >= this.m_MaxChess) {
            // LogMgr.Log("达到最大数量，停止生成");
            return;
        }


        //清空内容再次使用
        this.ResetSpawnOffsetCache();

        // LogMgr.Log("生成数量:", this.m_GridStore.length - this.m_ChessStore.length);
        let fillXList: List<number> = new List<number>();
        for (let i = 0; i < this.m_GridStore.length; i++) {
            let vo = this.m_GridStore.get(i);
            if (vo.Item != null)
                continue;

            let chessItem = PoolMgr.Ins.impl(ChessItem);
            if (chessItem.root == null) {
                let prefab = this._chessItemPrefab//LoadMgr.Ins.getPrefab(ResPathUtils.getPrefabPath("Battle/Common/ChessItem"));
                chessItem.init(cc.instantiate(prefab));
            }

            //获取需要移动到的y
            let y = this.m_SpawnOffsetStore.getValue(vo.IsoPosition.x) + (isFirst && vo.IsoPosition.y == 0 ? i * 10 : 0);
            this.m_SpawnOffsetStore.setValue(vo.IsoPosition.x, y + ChessModule.GridSize.y);

            let startPosition = new cc.Vec3(vo.Position.x, y);


            let type = RandomUtils.getRandomListElm(this.m_HeroTypeList);

            if (isFirst) {
                if (this.m_StartList != null)
                    type = this.m_StartList.get(i);
            }
            else {
                if (this.m_AfterList != null && this.m_AfterList.length > 0)
                    type = this.m_AfterList.shift();
            }

            chessItem.Open(type, startPosition);
            chessItem.IsLock = !this.m_IsClickValid;
            chessItem.addListener(ChessItemEventType.MoveComplete, this.ChessMoveDoneHandler, this);
            chessItem.IsoPosition = vo.IsoPosition;
            this.m_ChessView.AddCheesItem(chessItem);
            vo.Item = chessItem;
            this.m_ChessStore.add(chessItem);

            let isPlayMoveDoneSound = false;
            if (!fillXList.contains(chessItem.IsoPosition.x)) {
                isPlayMoveDoneSound = true;
                fillXList.add(chessItem.IsoPosition.x);
            }
            chessItem.CheckToPosition(isPlayMoveDoneSound);
        }
    }

    /**
     * @description: 检查移动结果
     * @param {type}
     * @return:
     */
    private ChessMoveDoneHandler(target: ChessItem, args: any[]) {
        // if (this.m_IsClickValid)
        //     return;

        if (!this.m_isChessMoveDone) {
            let isMoveDone = true;
            for (let i = 0; i < this.m_ChessStore.length; i++) {
                let chess = this.m_ChessStore.get(i);
                if (!chess.IsMoveDone()) {
                    isMoveDone = false;
                    break;
                }
            }

            this.m_isChessMoveDone = isMoveDone;
        }

        if (this.m_isChessMoveDone) {
            if (!this.m_IsClickValid) {
                //所有棋子移动结束
                this.m_ComboLinks = this.GetMatchList(ChessModule.TriggerSkillCount);
                if (this.m_ComboLinks != null)
                    this.SetChessIsLigth(true, this.m_ComboLinks);
            }
        }

        this.UpdateChessState();
    }

    /**
     * @description: 消除指定位置的棋子
     * @param x
     * @param y
     */
    public HitPosition(x: number, y: number, isForce: boolean = false) {
        if (this.m_EditorType >= 0) {
            let editorVo = this.GetGridVo(x, y);
            if (editorVo.Item != null) {
                editorVo.Item.Open(this.m_EditorType);
            }

            return;
        }

        // if (!this.m_IsClickValid && !isForce)
        //     return;

        if (this.m_EliminateList != null && this.m_EliminateList.length > 0)
            return;

        let selectVo = this.GetGridVo(x, y);
        if (selectVo == null ||
            selectVo.Item == null ||
            selectVo.Item.IsEliminate ||
            !selectVo.Item.IsMoveDone())
            return;


        if (!this.m_IsClickValid) {
            //检查是否能连击
            if (this.m_ComboLinks == null || this.m_ComboLinks.length <= 0)
                return;


            for (let i = 0; i < this.m_ComboLinks.length; i++) {
                let checkList = this.m_ComboLinks.get(i);
                if (checkList.indexOf(selectVo) != -1) {
                    this.m_EliminateList = checkList;
                    this.m_ComboLinks.clear();
                    break;
                }
            }
        }
        else {
            this.m_EliminateList.add(selectVo);
            this.m_EliminateList = this.GetLinks(selectVo, this.m_EliminateList);
        }

        let type = selectVo.Item.Type;

        // if (this.m_EliminateList.length <= 1) {
        //     this.m_EliminateList.clear();
        //     return;
        // }


        selectVo.HitId = SystemModule.Ins.getId(this.moduleName);
        this.m_isChessMoveDone = false;
        let isTriggerSkill = this.m_EliminateList.length >= ChessModule.TriggerSkillCount;
        let hitVo = this.m_EliminateList.get(0);
        this.ResetChessListh();
        for (let i = 0; i < this.m_EliminateList.length; i++) {
            let vo = this.m_EliminateList.get(i);
            vo.HitId = selectVo.HitId;
            vo.Item.addListener(ChessItemEventType.EliminateComplete, this.EliminateChessDoneHandler, this);
            vo.Item.PlayEliminateTween(isTriggerSkill);
        }

        // AudioMgr.Ins.PlaySound('UI_Click2');

        if (isTriggerSkill) {
            this.SetChessClickState(false);
        }

        if (this.m_ComboLinks != null)
            this.m_ComboLinks.clear();
    }

    /**
     * @description: 消除棋子动画结束
     */
    private EliminateChessDoneHandler(target: ChessItem, args: any[]) {
        let isEliminateDone = true;
        for (let i = 0; i < this.m_EliminateList.length; i++) {
            let vo = this.m_EliminateList.get(i);
            if (!vo.Item.IsEliminateComplete) {
                isEliminateDone = false;
                break;
            }
        }

        if (isEliminateDone) {
            this.DestroyEliminateChess();
            this.SpawnChess();
        }
    }


    /**
     * @description: 消除棋子列表
     */
    private DestroyEliminateChess() {
        //清空内容再次使用
        this.m_TempAffectMinRowStore.clear();
        this.damageFunc(this.m_EliminateList.length)
        for (let i = 0; i < this.m_EliminateList.length; i++) {
            let vo = this.m_EliminateList.get(i);
            //从库中移除引用
            this.m_ChessStore.remove(vo.Item);
            //回收棋子
            PoolMgr.Ins.recover(vo.Item);
            vo.Item = null;

            //更新列缓存库
            if (this.m_TempAffectMinRowStore.contains(vo.IsoPosition.x)) {
                if (this.m_TempAffectMinRowStore.getValue(vo.IsoPosition.x) > vo.IsoPosition.y) {
                    //将y值小的写入缓存
                    this.m_TempAffectMinRowStore.setValue(vo.IsoPosition.x, vo.IsoPosition.y);
                }
            }
            else {
                this.m_TempAffectMinRowStore.add(vo.IsoPosition.x, vo.IsoPosition.y);
            }
        }


        //清空移动队列，准备再次使用
        this.m_TempMoveChessList.clear();

        if (this.m_ChessStore.length > 0) {
            for (let i = 0; i < this.m_ChessStore.length; i++) {
                let chessItem = this.m_ChessStore.get(i);
                if (this.m_TempAffectMinRowStore.contains(chessItem.IsoPosition.x) &&
                    chessItem.IsoPosition.y > this.m_TempAffectMinRowStore.getValue(chessItem.IsoPosition.x)) {
                    //棋子在影响的范围内，添加到需要移动的列表中
                    this.m_TempMoveChessList.add(chessItem);
                }
            }


            if (this.m_TempMoveChessList.length > 1) {
                //排序
                this.m_TempMoveChessList.sort(this.SortChessItemY);
            }

            let fillXList: List<number> = new List<number>();
            for (let i = 0; i < this.m_TempMoveChessList.length; i++) {
                let chessItem = this.m_TempMoveChessList.get(i);
                let curIsoPosition = chessItem.IsoPosition;
                let beforeGridVo = this.GetGridVo(curIsoPosition.x, curIsoPosition.y);
                beforeGridVo.Item = null;

                //获取需要移动到的y
                let y = this.m_TempAffectMinRowStore.getValue(curIsoPosition.x);
                //计算更新后的位置
                let afterIsoPosition = new cc.Vec2(curIsoPosition.x, y);
                //更新列缓存库
                this.m_TempAffectMinRowStore.setValue(curIsoPosition.x, y + 1);

                //更新新位置
                let afterGridVo = this.GetGridVo(afterIsoPosition.x, afterIsoPosition.y);
                afterGridVo.Item = chessItem;
                //移动
                chessItem.IsoPosition = afterIsoPosition;

                let isPlayMoveDoneSound = false;
                if (!fillXList.contains(chessItem.IsoPosition.x)) {
                    isPlayMoveDoneSound = true;
                    fillXList.add(chessItem.IsoPosition.x);
                }
                chessItem.CheckToPosition(isPlayMoveDoneSound);

            }
        }

        this.m_EliminateList.clear();
    }

    /**
     * @description: 获取配列表
     * @param {type}
     * @return:
     */
    private GetMatchList(linkCount: number): List<List<ChessGridVo>> {
        if (this.m_ChessStore.length > 0) {
            this.m_CheckMatchList.clear();
            let list: List<List<ChessGridVo>> = null;

            for (let i = 0; i < this.m_ChessStore.length; i++) {
                let item = this.m_ChessStore.get(i);
                if (this.m_CheckMatchList.contains(item))
                    continue;

                //添加到已检查列表
                this.m_CheckMatchList.add(item);

                let vo = this.GetGridVo(item.IsoPosition.x, item.IsoPosition.y);
                let links = new List<ChessGridVo>()
                links.add(vo);
                links = this.GetLinks(vo, links);

                if (links.length > 0) {
                    for (let u = 0; u < links.length; u++) {
                        let checkGridVo = links.get(u);
                        if (this.m_CheckMatchList.contains(checkGridVo.Item))
                            continue;

                        //添加到已检查列表
                        this.m_CheckMatchList.add(checkGridVo.Item);
                    }

                    if (links.length >= linkCount) {
                        if (list == null)
                            list = new List<List<ChessGridVo>>();

                        list.add(links);
                    }
                }
            }

            return list;
        }

        return null;
    }

    /**
     * @description: 重置影响范围缓存
     */
    private ResetSpawnOffsetCache() {
        for (let i = 0; i < this.m_CanvasSize.x; i++) {
            if (this.m_SpawnOffsetStore.contains(i))
                this.m_SpawnOffsetStore.setValue(i, this.m_CurSpawnChessOffsetY);
            else
                this.m_SpawnOffsetStore.add(i, this.m_CurSpawnChessOffsetY);
        }
    }






    /**
     * @description: 数量是否达到超级技能要求
     * @param count
     */
    public IsSuperSkill(count: number): boolean {
        if (count >= ChessModule.TriggerSkillCount)
            return true;

        return false;
    }

    /**
     * @description: 棋子的y轴排序，小的在前面
     * @param a
     * @param b
     * @return:
     */
    private SortChessItemY(a: ChessItem, b: ChessItem): number {
        if (a.IsoPosition.y < b.IsoPosition.y)
            return -1;

        if (a.IsoPosition.y > b.IsoPosition.y)
            return 1;

        return 0;
    }

    /**
     * @description: 获取行动点数对应的等级
     * @param ap
     */
    public GetChessLevel(ap: number): number {
        let levelStore = ChessModule.ChessLevelStore;
        let level = 0;
        while (level < levelStore.length) {
            let maxAp = levelStore.get(level);
            if (ap < maxAp)
                break;

            ap -= maxAp;
            level++;
        }

        return level;
    }

    /**
     * @description: 获取连接的列表
     * @param vo 连接点
     * @param list 引用的List数据
     */
    public GetLinks(vo: ChessGridVo, list: List<ChessGridVo>): List<ChessGridVo> {
        for (let i = 0; i < ChessModule.FourDirection.length; i++) {
            let offset = vo.IsoPosition.add(ChessModule.FourDirection.get(i));
            let checkVo = this.GetGridVo(offset.x, offset.y);

            if (checkVo == null ||
                checkVo.Item == null ||
                checkVo.Item.IsEliminate ||
                checkVo.Item.Type != vo.Item.Type ||
                !checkVo.Item.IsMoveDone() ||
                list.contains(checkVo))
                continue;

            list.add(checkVo);

            list = this.GetLinks(checkVo, list);
        }

        return list;
    }

    /**
     * @description: 获取画布尺寸
     */
    public GetCanvasSize(): cc.Vec2 {
        return this.m_CanvasSize;
    }

    /**
     * @description: 获取格子数据缓存库
     */
    public GetGridStore(): List<ChessGridVo> {
        return this.m_GridStore;
    }
}