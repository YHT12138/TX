import { ListView } from "../../../../../component/ui/list/ListView";
import { TimerManager } from "../../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../../core/popMessage/PopMgr";
import { AudioMgr } from "../../../../../extension/audio/AudioMgr";
import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../../extension/components/GameBtn/BtnEventType";
import { GameSpine, MODEL_QUALITY } from "../../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../../../extension/game/RoleSpine";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { UILayerType } from "../../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, DoCommonOperation_Activity_C2S, GetCommonRewardR_Activity_S2C } from "../../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../../../common/entites/EntityDataParser";
import { ActivityModule } from "../../../ActivityModule";
import { ActivityBaseView } from "../../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../../types/ActivityModuleEventType";
import { FlyTips } from "../../flyMoon/FlyTips";
import ActView337DamageComp from "../ActView337DamageComp";
import { ActView337EndView } from "../ActView337EndView";
import { ChessModule } from "../ChessModule/ChessModule";
import { ChessItem } from "./ChessItem";
import { IsoGridHandler } from "./IsoGridHandler";

const normalHeight = 594;

type ActConfigType = {
    bgImg: string;
    iconArr: string[],
    modelSource: string,
    bgSpineSource: string,
    bgSpineAniName: string,
    modelQualityLevel: number
}

export const ActConfigChess: { [code: number]: ActConfigType } = {

    [9999]: {
        bgImg: 'chessMinGame/ui/wsj_img_sanxiaodi',
        iconArr: [
            'chessMinGame/ui/auto/Chess_Item_0',
            'chessMinGame/ui/auto/Chess_Item_1',
            'chessMinGame/ui/auto/Chess_Item_2',
            'chessMinGame/ui/auto/Chess_Item_3',
        ],
        modelSource: 'chessMinGame/ui/spine/NGR_01/NGR_01',
        bgSpineSource: 'chessMinGame/ui/spine/ui_wangshengjie_lianliankan/ui_wangshengjie_lianliankan',
        bgSpineAniName: 'ui_wangshengjie_lianliankan',
        modelQualityLevel: MODEL_QUALITY.NORMAL
    },

    [1017]: {
        bgImg: 'activity/ui/chess/wsj_img_sanxiaodi',
        iconArr: [
            'activity/ui/chess/Chess/Chess_Item_1',
            'activity/ui/chess/Chess/Chess_Item_2',
            'activity/ui/chess/Chess/Chess_Item_3',
            'activity/ui/chess/Chess/Chess_Item_4',
        ],
        modelSource: 'activity/ui/chess/spine/NGR_01',
        bgSpineSource: 'chessMinGame/ui/spine/ui_wangshengjie_lianliankan/ui_wangshengjie_lianliankan',
        bgSpineAniName: 'ui_wangshengjie_lianliankan',
        modelQualityLevel: MODEL_QUALITY.NORMAL
    },

    // 万圣活动配置
    [5017]: {
        bgImg: 'activity/ui/chess/lyhj_bg_xxl',
        iconArr: [
            'activity/ui/chess/Chess/common_icon_sxdj1',
            'activity/ui/chess/Chess/common_icon_sxdj2',
            'activity/ui/chess/Chess/common_icon_sxdj3',
            'activity/ui/chess/Chess/common_icon_sxdj4',
        ],
        modelSource: 'activity/ui/chess/spine/SSZMS_01/SSZMS_01',
        bgSpineSource: 'chessMinGame/ui/spine/ui_wangshengjie_lianliankan/ui_wangshengjie_lianliankan',
        bgSpineAniName: 'ui_wangshengjie_lianliankan',
        modelQualityLevel: MODEL_QUALITY.NORMAL
    },

    [7017]: {
        bgImg: 'activity/ui/chess/520_img_bg3',
        iconArr: [
            'activity/ui/chess/Chess/common_icon_axsxdj1',
            'activity/ui/chess/Chess/common_icon_axsxdj2',
            'activity/ui/chess/Chess/common_icon_axsxdj3',
            'activity/ui/chess/Chess/common_icon_axsxdj4',
        ],
        modelSource: 'model/QBT_01/QBT_01',
        bgSpineSource: 'chessMinGame/ui/spine/ui_wangshengjie_lianliankan/ui_wangshengjie_lianliankan',
        bgSpineAniName: 'ui_wangshengjie_lianliankan',
        modelQualityLevel: MODEL_QUALITY.LOW
    },

    [8017]: {
        bgImg: 'activity/ui/chess/stpd_bg_sttz',
        iconArr: [
            'activity/ui/chess/Chess/common_icon_chanzi',
            'activity/ui/chess/Chess/common_icon_shuitong',
            'activity/ui/chess/Chess/common_icon_yuchaowang',
            'activity/ui/chess/Chess/common_icon_ganhaiqian',
        ],
        modelSource: 'model/ZZ_skin_02/ZZ_skin_02',
        bgSpineSource: 'chessMinGame/ui/spine/ui_wangshengjie_lianliankan/ui_wangshengjie_lianliankan',
        bgSpineAniName: 'ui_wangshengjie_lianliankan',
        modelQualityLevel: MODEL_QUALITY.LOW
    },

    [9017]: {
        bgImg: 'activity/ui/chess/sdhd_bg_xxl',
        iconArr: [
            'activity/ui/chess/Chess/common_icon_sdxr',
            'activity/ui/chess/Chess/common_icon_sdm',
            'activity/ui/chess/Chess/common_icon_sdtg',
            'activity/ui/chess/Chess/common_icon_sdwz',
        ],
        modelSource: 'model/WZT_skin_01/WZT_skin_01',
        bgSpineSource: 'activity/ui/355/spine/ui_sdj_xj/ui_sdj_xj_xiao',
        bgSpineAniName: 'ui_sdj_xj_xiao',
        modelQualityLevel: MODEL_QUALITY.LOW
    },
}

@RefClass
export class ChessView extends ActivityBaseView {
    private m_CanvasSize: cc.Vec2;
    private m_ChessContainer: cc.Node;
    private m_GridContainer: cc.Node;
    private m_OriginalGrid: cc.Node;
    private m_GridMaps: List<IsoGridHandler> = new List<IsoGridHandler>();
    private _ChessItem_ccc: cc.Node;
    private _lb_time: cc.Label;
    private _model: GameSpine;
    private _taskPartNode: cc.Node;
    private _tips_list: ListView;
    private _numTimes: cc.Label;
    // 开始按钮
    private _StartBtn: CommonButtonComponent;
    private _blockNode: cc.Node;
    private _ChessStore: cc.Node;
    private _bg: GameSprite;
    private _bgSpine: GameSpine;

    /**变为点击次数 */
    private _damageLb: cc.Label;

    private _damageLayer: cc.Node;
    private _h_lb_num: cc.Label;
    private _damege_spine_2: GameSpine;

    private _ActView337Damage: cc.Node;
    private _damege_spine_1: GameSpine;
    private _newTime: cc.Label;
    private _game_uselb: cc.Label;

    private _preDamge: number = 0
    private _time_all: number = undefined
    /**游戏时长 */
    private _gameEndTime: number = undefined
    private _gameEndTimeOut: NodeJS.Timer = undefined;

    private _iconSource: string[] = [];

    private _time_cur: number = 0
    private _close_btn: CommonButtonComponent;

    public init(root: cc.Node) {
        super.init(root);
        this._ChessItem_ccc = this.ResBase.getNode("ChessItem_ccc");
        this.m_ChessContainer = this.ResBase.getNode("ChessContainer");
        this.m_GridContainer = this.ResBase.getNode("GridContainer");
        this.m_OriginalGrid = this.ResBase.getNode("GridItem");
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._model = this.ResBase.getComponent("model", GameSpine);

        this.m_OriginalGrid.active = false;
        if (this.m_OriginalGrid.parent != null) {
            this.m_OriginalGrid.parent.removeChild(this.m_OriginalGrid);
        }

        this._taskPartNode = this.ResBase.getNode("taskPartNode");
        this._tips_list = this.ResBase.getComponent("tips_list", ListView);
        this._numTimes = this.ResBase.getComponent("numTimes", cc.Label);
        this._tips_list.setItemComponent(FlyTips)
        this._StartBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
        this._blockNode = this.ResBase.getNode("blockNode");
        this._damageLb = this.ResBase.getComponent("damageLb", cc.Label);
        this._damageLayer = this.ResBase.getNode("damageLayer");
        this._ActView337Damage = this.ResBase.getNode("ActView337Damage");
        this._h_lb_num = this.ResBase.getComponent("h_lb_num", cc.Label);

        this._damege_spine_2 = this.ResBase.getComponent("damege_spine_2", GameSpine);
        this._damege_spine_1 = this.ResBase.getComponent("damege_spine_1", GameSpine);
        this._newTime = this.ResBase.getComponent("newTime", cc.Label);
        this._game_uselb = this.ResBase.getComponent("game_uselb", cc.Label);
        this._ChessStore = this.ResBase.getNode("ChessStore");
        this._bg = this.ResBase.getComponent("bg", GameSprite);
        this._bgSpine = this.ResBase.getComponent("bgSpine", GameSpine);
        this._close_btn = this.ResBase.getComponent("close_btn", CommonButtonComponent);
    }

    public constructor() {
        super()
        this.skinName = 'activity/prefabs/views/chess/ChessView'
    }

    private _changUI() {
        let config = ActConfigChess[this.code] ?? ActConfigChess[1017];
        this._bg.source = config.bgImg;
        this._iconSource = config.iconArr;
        this._model.qualityLevel = config.modelQualityLevel;
        this._model.source = config.modelSource;
        this._model.play(ROLE_ACTION.DJ, true, true);

        this._bgSpine.source = config.bgSpineSource;
        this._bgSpine.play(config.bgSpineAniName, true, true);

    }

    public updateView(params?: any) {
        super.updateView(params);

        this._changUI();

        ChessModule.Ins.setChessView(this)
        ChessModule.Ins.setDamageLb(this._h_lb_num)
        ChessModule.Ins.setIconSource(this._iconSource);
        ChessModule.Ins.setItemPrefab(this._ChessItem_ccc)
        ChessModule.Ins.setBaseStoreNode(this._ChessStore)
        this._damege_spine_1.node.active = false
        this.stopTimeOut()
        this._damege_spine_2.node.active = false

        this.updateDesc()
        this.creatorChess();
        this.blockChessView()
        this.updateTimes()
    }

    /**配置信息（描述，分数规则，时间） */
    updateDesc() {
        let config = this.info.config[3]
        let num = config[0]
        ChessModule.Ins.setBaseScore(num)
        let time = config[1]
        this._time_all = time[0]
        let descs = config[2]
        this._gameEndTime = time[1]
        this._tips_list.dataProvider = descs
    }


    public onDataUpdate1017(source: any, args: any[]) {
        let code = args && args[0]
        if (code == this.code) {
            this.updateTimes()
        }
    }

    /**更新剩余次数 */
    updateTimes() {
        let a = this.data
        this._numTimes.string = i18n`剩余次数${a.times}次`;
        let b = a?.hGrade ?? 0
        this._h_lb_num.string = b + i18n('分')
        this._game_uselb.string = i18n('最高分数')
    }

    /**重置小游戏数据 */
    public resetGameData() {
        this.ClearGridStore();
        ChessModule.Ins.ClearCacheData()
        this._time_cur = 0
        // this.m_ChessContainer.height = normalHeight;
    }

    stopTimeOut() {
        if (this._gameEndTimeOut) {
            clearInterval(this._gameEndTimeOut)
            this._gameEndTimeOut = undefined
        }
    }

    addEvents() {
        super.addEvents()

        this._StartBtn.addListener(BtnEventType.OnTouchTap, this.gameStart_fly, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate1017, this)
        this._close_btn.addListener(BtnEventType.OnTouchEnd, this.close, this);
    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate1017, this)
        this._StartBtn.removeListener(BtnEventType.OnTouchTap, this.gameStart_fly, this);
        this.resetGameData()
        this._model.setCompleteListener(null)
        this._damege_spine_1.setCompleteListener(null)
        this.stopTimeOut()
        this._damege_spine_2.setCompleteListener(null)
        this._close_btn.removeListener(BtnEventType.OnTouchEnd, this.close, this);
    }

    public commonOperationHandle_17(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
        let a = {
            reward: s2c.clientReward,
            num: this._preDamge
        }
        UIMgr.Ins.open(ActView337EndView, UILayerType.View, a)
    }

    /**生成游戏棋盘 */
    creatorChess() {
        ChessModule.Ins.setChessView(this)
        ChessModule.Ins.setDamageLb(this._h_lb_num)
        ChessModule.Ins.setIconSource(this._iconSource);
        ChessModule.Ins.setBaseStoreNode(this._ChessStore)
        ChessModule.Ins.setItemPrefab(this._ChessItem_ccc)
        ChessModule.Ins.InitModuleCacheData()

    }

    /**挡住游戏界面 */
    blockChessView() {
        this._blockNode.active = true
        this._taskPartNode.active = true
        this._lb_time.node.parent.parent.active = false
        this._damageLb.node.parent.active = false
    }

    /**解开游戏界面 */
    openChessView() {
        this._blockNode.active = false
        this._taskPartNode.active = false
        this._lb_time.node.parent.parent.active = true
        this._damageLb.node.parent.active = true
    }

    /**显示伤害了 */
    showDamegeLb(num: number, damage: number) {

        this._model.play(ROLE_ACTION.SK, false, true)
        this._model.setCompleteListener(() => {
            this._model.play(ROLE_ACTION.DJ, true, true)
            this._model.setCompleteListener(null)
        })

        let a = PoolMgr.Ins.impl(ActView337DamageComp);
        if (!a.node) {
            a.init(cc.instantiate(this._ActView337Damage));
        }
        a.setNum(num, damage, this._damageLayer)
        AudioMgr.Ins.playSound('sound_skill_304_2')
        if (num >= 4) {
            this._damege_spine_1.node.active = true
            this._damege_spine_2.node.active = false
            this._damege_spine_1.play('ui_wsjnanguajizhong_1', false, true)
            this._damege_spine_1.setCompleteListener(() => {
                this._damege_spine_1.node.active = false
                this._damege_spine_1.setCompleteListener(null)
            })
        }
        else {
            this._damege_spine_1.node.active = false
            this._damege_spine_2.node.active = true
            this._damege_spine_2.play('ui_wsjnanguajizhong_2', false, true)
            this._damege_spine_2.setCompleteListener(() => {
                this._damege_spine_2.node.active = false
                this._damege_spine_2.setCompleteListener(null)
            })
        }

        this._time_cur++
        let show = this._time_all - this._time_cur
        this._damageLb.string = i18n`点击${String(show)}次后结束`;
        if (this._time_cur >= this._time_all) {
            let numaaa = ChessModule.Ins.getEndNum()
            this._preDamge = numaaa
            let a: DoCommonOperation_Activity_C2S = {
                code: this.code,
                jsonArgs: JSON.stringify({ grade: numaaa })
            }
            ActivityModule.Ins.doCommonOperation(a)
            this.gameEnd()
            return
        }
    }

    /**游戏结束 */
    gameEnd() {
        this.resetGameData()
        this.blockChessView()
        this.creatorChess()
        this._model.setCompleteListener(null)
        this._model.play(ROLE_ACTION.DJ, true, true)
        this.stopTimeOut()
        // this.m_ChessContainer.height = normalHeight;
    }


    /**开始计时 */
    gameStart_fly() {
        this.stopTimeOut()
        if (this.data && this.data.times > 0) {
            ChessModule.Ins.setDamageLb(this._h_lb_num)

            this.decorateTimer_337()
            this.openChessView()
        }
        else {
            PopMgr.Ins.show(i18n('次数不足'))
        }

    }



    protected decorateTimer_337() {
        let leftTime = this._time_all
        this._damageLb.string = i18n`点击${leftTime}次后结束`;
        this._time_cur = 0

        this._game_uselb.string = i18n('本局分数')


        this._newTime.node.color = (new cc.Color()).fromHEX('#FBFF8E')
        let leftTimeaa = this._gameEndTime
        this._newTime.string = TimerManager.Ins.getFormatBySecond1(leftTimeaa)

        this._gameEndTimeOut = setInterval(() => {
            leftTimeaa--
            if (leftTimeaa <= 10) {
                this._newTime.node.color = (new cc.Color()).fromHEX('#FF0005')
            }
            else {
                this._newTime.node.color = (new cc.Color()).fromHEX('#FBFF8E')
            }
            this._newTime.string = TimerManager.Ins.getFormatBySecond3(leftTimeaa)

            if (leftTimeaa <= 0) {
                let num = ChessModule.Ins.getEndNum()
                this._preDamge = num
                let a: DoCommonOperation_Activity_C2S = {
                    code: this.code,
                    jsonArgs: JSON.stringify({ grade: num })
                }
                ActivityModule.Ins.doCommonOperation(a)
                this.gameEnd()
                return
            }


        }, 1000)
    }



    /**
     * @description: 添加一个棋子显示对象
     * @param item
     */
    public AddCheesItem(item: ChessItem) {
        this.m_ChessContainer.addChild(item.root);
    }


    /**
     * @description: 初始化响应的格子数据
     */
    InitGridStore() {
        this.ClearGridStore();

        let gridStore = ChessModule.Ins.GetGridStore();
        for (let i = 0; i < gridStore.length; i++) {
            let vo = gridStore.get(i);
            let grid = PoolMgr.Ins.impl(IsoGridHandler);
            if (grid.root == null)
                grid.init(cc.instantiate(this.m_OriginalGrid));

            grid.Open(vo.IsoPosition, vo.Position);
            this.m_GridContainer.addChild(grid.root);
            this.m_GridMaps.add(grid);
        }
    }


    /**
     * @description: 清除所有格子数据
     */
    private ClearGridStore() {
        if (this.m_GridMaps.length > 0) {
            for (let i = 0; i < this.m_GridMaps.length; i++) {
                PoolMgr.Ins.recover(this.m_GridMaps.get(i));
            }
            this.m_GridMaps.clear();
        }
    }


    /**
     * @description: 根据位置获取格子数据
     * @param x
     * @param y
     * @return:
     */
    public GetGridPosition(x: number, y: number): cc.Vec3 {
        if (x < 0 || x >= this.m_CanvasSize.x || y < 0 || y >= this.m_CanvasSize.y)
            return null;

        let index = x % this.m_CanvasSize.x + y * this.m_CanvasSize.x;
        if (index >= 0 && index < this.m_GridMaps.length)
            return this.m_GridMaps.get(index).root.position;

        return null;
    }

    /**
     * @description: 获取预制体的资源名
     */
    public GetPrefabPath(): string {
        return "ChessView";
    }



}