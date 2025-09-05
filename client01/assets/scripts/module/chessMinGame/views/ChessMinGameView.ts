/*
 * @Author: yg
 * @Date: 2022/12/15
 * @Description: 三消小游戏
 */

import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { PoolMgr } from "../../../extension/pool/PoolMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import ActView337DamageComp from "../../activity/view/chess/ActView337DamageComp";
import { ChessModule } from "../../activity/view/chess/ChessModule/ChessModule";
import { ChessItem } from "../../activity/view/chess/ChressView/ChessItem";
import { ActConfigChess } from "../../activity/view/chess/ChressView/ChessView";
import { IsoGridHandler } from "../../activity/view/chess/ChressView/IsoGridHandler";
import { LoginMgr } from "../../login/LoginMgr";
import { LoginMgrEventType } from "../../login/types/LoginMgrEventType";
import { MinGameModule } from "../../min_game/MinGameModule";
import { IWatermelonMinGameEndViewData, WatermelonMinGameEndView } from "../../watermelonMinGame/views/WatermelonMinGameEndView";

@RefClass
export class ChessMinGameView extends BaseView {
    private m_CanvasSize: cc.Vec2;
    private m_ChessContainer: cc.Node;
    private m_GridContainer: cc.Node;
    private m_OriginalGrid: cc.Node;
    private m_GridMaps: List<IsoGridHandler> = new List<IsoGridHandler>();
    private _ChessItem_ccc: cc.Node;
    private _model: GameSpine;
    private _taskPartNode: cc.Node;
    private _ColorBtn: GameButton;
    private _blockNode: cc.Node;
    private _ChessStore: cc.Node;
    private _timeNode: cc.Node;

    /**变为点击次数 */
    private _damageLb: cc.Label;

    private _damageLayer: cc.Node;
    private _h_lb_num: cc.Label;
    private _damege_spine_2: GameSpine;

    private _ActView337Damage: cc.Node;
    private _damege_spine_1: GameSpine;
    private _newTime: cc.Label;
    private _game_uselb: cc.Label;

    private normalHeight = 594

    private _preDamge: number = 0
    private _time_all: number = undefined
    /**游戏时长 */
    private _gameEndTime: number = undefined
    private _gameEndTimeOut: NodeJS.Timer = undefined

    private _time_cur: number = 0
    private _iconSource: string[] = [];
    private _bg: GameSprite;
    private _bgSpine: GameSpine;

    public constructor() {
        super();
        this.skinName = "chessMinGame/prefabs/chessMinGameView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._ChessItem_ccc = this.ResBase.getNode("ChessItem_ccc");
        this.m_ChessContainer = this.ResBase.getNode("ChessContainer");
        this.m_GridContainer = this.ResBase.getNode("GridContainer");
        this.m_OriginalGrid = this.ResBase.getNode("GridItem");
        this._model = this.ResBase.getComponent("model", GameSpine);
        this._model.source = 'activity/ui/chess/spine/NGR_01'
        this._model.play(ROLE_ACTION.DJ, true, true)
        this.m_OriginalGrid.active = false;
        if (this.m_OriginalGrid.parent != null) {
            this.m_OriginalGrid.parent.removeChild(this.m_OriginalGrid);
        }

        this._taskPartNode = this.ResBase.getNode("taskPartNode");
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", GameButton);
        this._blockNode = this.ResBase.getNode("blockNode");
        this._damageLb = this.ResBase.getComponent("damageLb", cc.Label);
        this._damageLayer = this.ResBase.getNode("damageLayer");
        this._ActView337Damage = this.ResBase.getNode("ActView337Damage");
        this._h_lb_num = this.ResBase.getComponent("h_lb_num", cc.Label);
        this._bg = this.ResBase.getComponent("bg", GameSprite);
        this._damege_spine_2 = this.ResBase.getComponent("damege_spine_2", GameSpine);
        this._damege_spine_1 = this.ResBase.getComponent("damege_spine_1", GameSpine);
        this._newTime = this.ResBase.getComponent("newTime", cc.Label);
        this._game_uselb = this.ResBase.getComponent("game_uselb", cc.Label);
        this._ChessStore = this.ResBase.getNode("ChessStore");
        this._timeNode = this.ResBase.getNode("timeNode");
        this._bgSpine = this.ResBase.getComponent("damege_spine_1 copy", GameSpine);

    }

    protected addEvents(): void {
        super.addEvents();
        this._ColorBtn.addListener(BtnEventType.OnTouchTap, this.gameStart_fly, this);

        LoginMgr.Ins.addListener(LoginMgrEventType.EnterMainGame, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._ColorBtn.removeListener(BtnEventType.OnTouchTap, this.gameStart_fly, this)

        LoginMgr.Ins.removeListener(LoginMgrEventType.EnterMainGame, this.close, this);

        this.resetGameData()
        this._model.setCompleteListener(null)
        this._damege_spine_1.setCompleteListener(null)
        this.stopTimeOut()
        this._damege_spine_2.setCompleteListener(null)

        // 需要执行一些清理操作，否则主游戏消消乐活动会异常
        this._onEnterMainGame();
    }


    private _changUI() {
        let config = ActConfigChess[9999];
        this._bg.source = config.bgImg;
        this._iconSource = config.iconArr;
        this._model.qualityLevel = config.modelQualityLevel;
        this._model.source = config.modelSource;
        this._model.play(ROLE_ACTION.DJ, true, true);

        this._bgSpine.source = config.bgSpineSource;
        this._bgSpine.play(config.bgSpineAniName, true, true);

    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        this._changUI();

        ChessModule.Ins.setChessView(this)
        ChessModule.Ins.setDamageLb(this._h_lb_num);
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
        ChessModule.Ins.setBaseScore(1)
        this._time_all = 500
        this._gameEndTime = 180
    }

    /**更新剩余次数 */
    updateTimes() {
        let b = MinGameModule.Ins.minGameCache ?? 0
        this._h_lb_num.string = b + i18n('分')
        this._game_uselb.string = i18n('最高分数')
    }

    /**重置小游戏数据 */
    public resetGameData() {
        this.ClearGridStore();
        ChessModule.Ins.ClearCacheData()
        this._time_cur = 0
        this.m_ChessContainer.height = this.normalHeight
    }

    stopTimeOut() {
        if (this._gameEndTimeOut) {
            clearInterval(this._gameEndTimeOut)
            this._gameEndTimeOut = undefined
        }
    }

    private _showGameResult(score: number, enterMainGame = true): void {
        let param: IWatermelonMinGameEndViewData = {
            tipsLabel: '恭喜通关',
            enterMainGame: enterMainGame
        }
        UIMgr.Ins.open(WatermelonMinGameEndView, UILayerType.View, param);
    }

    /**生成游戏棋盘 */
    creatorChess() {
        ChessModule.Ins.setChessView(this)
        ChessModule.Ins.setDamageLb(this._h_lb_num);
        ChessModule.Ins.setIconSource(this._iconSource);
        ChessModule.Ins.setBaseStoreNode(this._ChessStore)
        ChessModule.Ins.setItemPrefab(this._ChessItem_ccc)
        ChessModule.Ins.InitModuleCacheData()

    }

    /**挡住游戏界面 */
    blockChessView() {
        this._blockNode.active = true
        this._taskPartNode.active = true
        this._timeNode.active = false
        this._damageLb.node.parent.active = false
    }

    /**解开游戏界面 */
    openChessView() {
        this._blockNode.active = false
        this._taskPartNode.active = false
        this._timeNode.active = true
        this._damageLb.node.parent.active = true
    }

    /**显示伤害了 */
    showDamegeLb(num: number, damage: number) {

        this._model.play(ROLE_ACTION.SK, false, true)
        this._model.setCompleteListener(() => {
            this._model.play(ROLE_ACTION.DJ, true, true)
            this._model.setCompleteListener(null)
        })

        let a = PoolMgr.Ins.impl(ActView337DamageComp)
        a.init(cc.instantiate(this._ActView337Damage))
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
        let score = ChessModule.Ins.getEndNum()
        let show = this._time_all - score
        this._damageLb.string = i18n`${show}/${this._time_all}`;
        if (show <= 0) {
            this.gameEnd();
        }
    }

    /**游戏结束 */
    gameEnd() {
        let score = ChessModule.Ins.getEndNum()
        this._showGameResult(score);
        MinGameModule.Ins.minGameCache = score;

        this.resetGameData()
        this.blockChessView()
        this.creatorChess()
        this._model.setCompleteListener(null)
        this._model.play(ROLE_ACTION.DJ, true, true)
        this.stopTimeOut()
        this.m_ChessContainer.height = this.normalHeight
    }


    /**开始计时 */
    gameStart_fly() {
        this.stopTimeOut()
        ChessModule.Ins.setDamageLb(this._h_lb_num)

        this.decorateTimer_337()
        this.openChessView()
    }



    protected decorateTimer_337() {
        let leftTime = this._time_all
        this._damageLb.string = i18n`${leftTime}/${leftTime}`;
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

    private _onEnterMainGame(): void {
        PoolMgr.Ins.clearByType(ActView337DamageComp);
        PoolMgr.Ins.clearByType(IsoGridHandler);
        PoolMgr.Ins.clearByType(ChessItem);
        ChessModule.Ins.clearResStore();
    }
}