/**
 * @description: 棋子显示对象  okkkkk
 * @author: Zeros
 */

import { ChessItemEventType } from "./Types/ChessItemEventType";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EaseType } from "../../../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../../../extension/view/utils/EaseUtils";
import { IPoolInstance } from "../../../../../extension/pool/IPoolInstance";
import { ChessModule } from "../ChessModule/ChessModule";
import { EventSubView } from "../../../../../core/view/compoment/EventSubView";
import { GameSprite } from "../../../../../extension/game/GameSprite";



@RefClass
export class ChessItem extends EventSubView<ChessItemEventType, ChessItem> implements IPoolInstance {
    private static readonly MoveSpeed: number = 800;
    private static readonly ScaleTime: number = 0.10;
    private static readonly ScaleX: number = 1.2;
    private static readonly ScaleY: number = 0.8;
    private static readonly OnPressScale: number = 0.8;
    private static readonly OnPressScaleTime: number = 0.2;
    private static readonly DarkColor: cc.Color = cc.color(160, 160, 160);
    private static readonly NormalColor: cc.Color = cc.color(255, 255, 255);

    private m_ChessSet: cc.Sprite;
    private m_ChessIcon: GameSprite;
    private m_Light: cc.ParticleSystem;
    private m_IsSuper: boolean = false;

    private m_Type: number;
    private m_IsoPosition: cc.Vec2;

    private m_MoveTween: cc.Tween<cc.Node>;
    private m_ScaleTween: cc.Tween<cc.Node>;
    private m_OnPressTween: cc.Tween<cc.Node>;
    private m_EliminateTween: cc.Tween<cc.Node>;
    private m_IsMoveDone: boolean = false;
    private m_IsLock: boolean = false;
    private m_IsEliminate: boolean = false;
    private m_IsPlayMoveDoneSound: boolean = false;



    /**
     * @description: 初始化
     * @param root 显示对象
     */
    public init(root: cc.Node) {
        super.init(root);


        this.m_ChessSet = this.ResBase.getComponent("ChessSet", cc.Sprite);
        this.m_ChessIcon = this.ResBase.getComponent("Icon", GameSprite);
        this.m_Light = this.ResBase.getComponent("Light", cc.ParticleSystem);
    }

    /**
     * @description: 根据数据初始化
     * @param heroType 英雄类型
     * @param level 棋子等级
     * @param isoPosition 位置
     * @return: 
     */
    public Open(heroType: number, startPosition: cc.Vec3 = null) {
        this.m_Type = heroType;

        if (startPosition != null) {
            this._root.position = startPosition.add(new cc.Vec3(0, ChessModule.GridSize.y / 2));
            this.m_IsMoveDone = false;
        }
        else {
            this.m_IsMoveDone = true;
        }


        // this.m_ChessSet.spriteFrame = ChessModule.Ins.GetChessBgSF(this.m_Type);

        this.m_ChessIcon.source = ChessModule.Ins.GetChessItemSF(this.m_Type);
        this.IsLight = false;
    }

    /**
     * @description: 移动到的目标位置
     */
    public get IsoPosition(): cc.Vec2 {
        return this.m_IsoPosition;
    }
    public set IsoPosition(value: cc.Vec2) {
        this.m_IsoPosition = value;
        this.UpdateMoveState();

        // this.CheckToPosition();
    }

    /**
     * @description: 检查移动
     * @param isPlayMoveDoneSound 播放移动结束音效
     */
    public CheckToPosition(isPlayMoveDoneSound: boolean = false) {
        if (this.m_IsMoveDone)
            return;

        let vo = ChessModule.Ins.GetGridVo(this.m_IsoPosition.x, this.m_IsoPosition.y);
        let targetPosition = vo.Position.add(new cc.Vec3(0, ChessModule.GridSize.y / 2));
        let distance = cc.Vec3.distance(this._root.position, targetPosition);
        if (distance <= 0)
            return;

        this.m_IsPlayMoveDoneSound = isPlayMoveDoneSound;
        this.ClearMoveTween();

        //移动
        this.m_MoveTween = cc.tween(this._root);
        let moveTime = distance / ChessItem.MoveSpeed;
        this.m_MoveTween.to(moveTime, { position: targetPosition }, EaseUtils.GetEaseData(EaseType.InCubic));
        this.m_MoveTween.call(this.MoveDoneHandler.bind(this));
        this.m_MoveTween.start();
    }

    /**
     * @description: 更新移动状态
     */
    private UpdateMoveState() {
        let vo = ChessModule.Ins.GetGridVo(this.m_IsoPosition.x, this.m_IsoPosition.y);
        let targetPosition = vo.Position.add(new cc.Vec3(0, ChessModule.GridSize.y / 2));
        let distance = cc.Vec3.distance(this._root.position, targetPosition);
        if (distance == 0)
            this.m_IsMoveDone = true;
        else
            this.m_IsMoveDone = false;
    }

    /**
     * @description: 移动结束
     */
    private MoveDoneHandler() {
        if (this.m_IsPlayMoveDoneSound) {
            // AudioMgr.Ins.PlaySound("Chess_MoveDone");
            this.m_IsPlayMoveDoneSound = false;
        }

        this.m_MoveTween = null;
        this.UpdateMoveState();

        this.ClearScaleTween();

        //缩放
        this.m_ChessSet.node.scale = 1;
        this.m_ScaleTween = cc.tween(this.m_ChessSet.node);
        this.m_ScaleTween.to(ChessItem.ScaleTime, { scaleX: ChessItem.ScaleX, scaleY: ChessItem.ScaleY }, EaseUtils.GetEaseData(EaseType.OutCubic));
        this.m_ScaleTween.to(ChessItem.ScaleTime * 0.7, { scaleX: 1, scaleY: 1 }, EaseUtils.GetEaseData(EaseType.InCubic));
        this.m_ScaleTween.call(this.ScaleDoneHandler.bind(this));
        this.m_ScaleTween.start();

        this.dispatchEvent(ChessItemEventType.MoveComplete);
    }

    /**
     * @description: 播放超级消除动画
     * @return: 
     */
    public PlayEliminateTween(isSuper: boolean) {
        this.ClearEliminateTween();
        this.ClearMoveTween();
        this.ClearScaleTween();
        this.ClearPressTween();


        this.m_IsEliminate = true;
        this.m_IsSuper = isSuper;
        if (this.m_IsSuper) {
            this.IsLight = true;

            this._root.parent.height = 1000
            let x = this._root.x
            let y = this._root.y
            this._root.zIndex = 1000
            this._root.angle = 0;
            this._root.opacity = 255;
            this.m_EliminateTween = cc.tween(this._root);
            this.m_EliminateTween.set({ color: ChessItem.NormalColor });
            this.m_EliminateTween.to(0.15, { scale: 1.2 }, EaseUtils.GetEaseData(EaseType.OutCirc));
            this.m_EliminateTween.to(0.15, { scale: 0.8 }, EaseUtils.GetEaseData(EaseType.InBack));
            this.m_EliminateTween.delay(0.1);
            this.m_EliminateTween.to(0.2, { angle: 360, scale: 2 }, EaseUtils.GetEaseData(EaseType.OutCirc));
            this.m_EliminateTween.to(0.2, { x: 0, y: 780, scale: 0.8 });
            this.m_EliminateTween.call(this.EliminateTweenDoneHandler.bind(this));
            this.m_EliminateTween.start();
        }
        else {
            this._root.opacity = 255;
            this.m_EliminateTween = cc.tween(this._root);
            this.m_EliminateTween.to(0.15, { opacity: 0, scale: 1.5 }, EaseUtils.GetEaseData(EaseType.InOutBack));
            this.m_EliminateTween.call(this.EliminateTweenDoneHandler.bind(this));
            this.m_EliminateTween.start();
        }
    }

    /**
     * @description: 超级消除动画结束
     */
    private EliminateTweenDoneHandler() {
        this._root.opacity = 0
        this._root.zIndex = 0
        // this._root.parent.height = 594
        this.m_EliminateTween = null;
        this.dispatchEvent(ChessItemEventType.EliminateComplete);
    }

    /**
     * @description: 清除超级消除动画
     */
    private ClearEliminateTween() {
        if (this.m_EliminateTween != null) {
            this.m_EliminateTween.stop();
            this.m_EliminateTween = null;
        }
    }

    /**
     * @description: 缩放结束
     */
    private ScaleDoneHandler() {
        this.m_ScaleTween = null;
    }

    /**
     * @description: 清除移动动画
     */
    private ClearMoveTween() {
        if (this.m_MoveTween != null) {
            this.m_MoveTween.stop();
            this.m_MoveTween = null;
        }
    }

    /**
     * @description: 清除缩放动画
     */
    private ClearScaleTween() {
        if (this.m_ScaleTween != null) {
            this.m_ScaleTween.stop();
            this.m_ScaleTween = null;
        }
    }

    /**
     * @description: 点击动画
     */
    public OnPressTween() {
        this.ClearPressTween();

        this._root.scale = 1;
        this.m_OnPressTween = cc.tween(this._root);
        this.m_OnPressTween.to(ChessItem.OnPressScaleTime, { scale: ChessItem.OnPressScale }, { easing: cc.easing.elasticOut });
        this.m_OnPressTween.call(this.OnPressTweenDoneHandler.bind(this));
        this.m_OnPressTween.start();

        // this.IsLight = true;
    }

    public OnReleaseTween() {
        this.ClearPressTween();

        this._root.scale = ChessItem.OnPressScale;
        this.m_OnPressTween = cc.tween(this._root);
        this.m_OnPressTween.to(ChessItem.OnPressScaleTime, { scale: 1 }, { easing: cc.easing.backOut });
        this.m_OnPressTween.call(this.OnPressTweenDoneHandler.bind(this));
        this.m_OnPressTween.start();

        // this.IsLight = false;
    }

    private OnPressTweenDoneHandler() {
        this.m_OnPressTween = null;
    }

    public ClearPressTween() {
        if (this.m_OnPressTween != null) {
            this.m_OnPressTween.stop();
            this.m_OnPressTween = null;
        }
    }

    /**
     * @description: 锁定状态
     */
    public get IsLock(): boolean {
        return this.m_IsLock;
    }
    public set IsLock(value: boolean) {
        if (this.m_IsLock == value)
            return;

        this.m_IsLock = value;
        if (this.m_IsLock && this.m_EliminateTween == null) {
            this.m_ChessSet.node.color = ChessItem.DarkColor;
            this.m_ChessIcon.node.color = ChessItem.DarkColor;
        }
        else {
            this.m_ChessSet.node.color = ChessItem.NormalColor;
            this.m_ChessIcon.node.color = ChessItem.NormalColor;
        }
    }

    public get IsLight(): boolean {
        return this.m_Light.node.active;
    }

    public set IsLight(value: boolean) {
        if (value) {
            this.m_Light.resetSystem();
            this.m_ChessSet.node.color = ChessItem.NormalColor;
            this.m_ChessIcon.node.color = ChessItem.NormalColor;
        }
        else {
            this.m_Light.stopSystem();
            if (this.m_IsLock) {
                this.m_ChessSet.node.color = ChessItem.DarkColor;
                this.m_ChessIcon.node.color = ChessItem.DarkColor;
            }
        }

        this.m_Light.node.active = value;
    }

    /**
     * @description: 已消除
     */
    public get IsEliminate(): boolean {
        return this.m_IsEliminate;
    }

    /**
     * @description: 消除过程播放结束
     */
    public get IsEliminateComplete(): boolean {
        return this.m_EliminateTween == null;
    }

    public get IsSuper(): boolean {
        return this.m_IsSuper;
    }


    /**
     * @description: 类型
     */
    public get Type(): number {
        return this.m_Type;
    }


    /**
     * @description: 是否移动完毕
     */
    public IsMoveDone(): boolean {
        if (this.m_IsMoveDone) {
            let vo = ChessModule.Ins.GetGridVo(this.m_IsoPosition.x, this.m_IsoPosition.y);
            let targetPosition = vo.Position.add(new cc.Vec3(0, ChessModule.GridSize.y / 2));
            let distance = cc.Vec3.distance(this._root.position, targetPosition);
            if (distance != 0) {
                console.warn("偷偷检查到其实没有移动结束");
            }
        }
        return this.m_IsMoveDone;
    }

    public impl() {
        this.m_IsMoveDone = false;
        if (this._root != null)
            this._root.active = true;
    }

    public recover() {
        this.clearListeners();
        this.ClearMoveTween();
        this.ClearScaleTween();
        this.ClearPressTween();
        this.ClearEliminateTween();

        this.IsLock = false;
        this.m_IsEliminate = false;
        this.m_IsPlayMoveDoneSound = false;

        this.m_IsMoveDone = false;

        this._root.angle = 0;
        this._root.opacity = 255;

        if (this._root.parent != null)
            this._root.parent.removeChild(this._root);

        if (this._root != null) {
            this._root.scale = 1;
            this._root.active = false;
        }

        if (this.m_ChessSet != null)
            this.m_ChessSet.node.scale = 1;

        this.m_Light.stopSystem();
        this.m_ChessSet.node.color = cc.color(255, 255, 255);
        this.m_ChessIcon.node.color = cc.color(255, 255, 255);
    }
}