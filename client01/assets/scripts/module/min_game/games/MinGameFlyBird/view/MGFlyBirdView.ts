/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-03-06 10:52:48
 * @LastEditors: yf
 * @LastEditTime: 2023-03-06 12:15:03
 */

import { PopMgr } from "../../../../../core/popMessage/PopMgr";
import { BaseView } from "../../../../../core/view/compoment/BaseView";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../../extension/game/GameLabel";
import { CommonButtonComponent } from "../../../../common/component/CommonButtonComponent";
import { MGFlyBirdMainComponent, MGFlyBirdMainComponentEvent } from "../components/MGFlyBirdMainComponent";


@RefClass
export class MGFlyBirdView extends BaseView {
    private _btn_begin: CommonButtonComponent;
    private _btn_reset: CommonButtonComponent;
    private _stage: MGFlyBirdMainComponent;
    private _lb_life: GameLabel;
    private _lb_result: GameLabel;
    private _btn_close: CommonButtonComponent;


    private _et_speed: cc.EditBox;
    private _et_gravity: cc.EditBox;
    private _et_power: cc.EditBox;
    private _et_life: cc.EditBox;
    private _et_obstacleSpacingX: cc.EditBox;
    private _et_obstacleSpacingY: cc.EditBox;
    private _et_obstacleCount: cc.EditBox;
    public constructor() {
        super()
        this.skinName = `MinGameFlyBird/prefabs/MGFlyBirdView`
    }

    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root, needFullScreen)
        this._btn_begin = this.ResBase.getComponent("btn_begin", CommonButtonComponent);
        this._btn_reset = this.ResBase.getComponent("btn_reset", CommonButtonComponent);
        this._stage = this.ResBase.getComponent("stage", MGFlyBirdMainComponent);
        this._lb_life = this.ResBase.getComponent("lb_life", GameLabel);
        this._lb_result = this.ResBase.getComponent("lb_result", GameLabel);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

        this._et_speed = this.ResBase.getComponent("et_speed", cc.EditBox);
        this._et_gravity = this.ResBase.getComponent("et_gravity", cc.EditBox);
        this._et_power = this.ResBase.getComponent("et_power", cc.EditBox);
        this._et_life = this.ResBase.getComponent("et_life", cc.EditBox);
        this._et_obstacleSpacingX = this.ResBase.getComponent("et_obstacleSpacingX", cc.EditBox);
        this._et_obstacleSpacingY = this.ResBase.getComponent("et_obstacleSpacingY", cc.EditBox);
        this._et_obstacleCount = this.ResBase.getComponent("et_obstacleCount", cc.EditBox);
    }


    public updateView(args: any): void {
        this._et_speed.string = this._stage.speed + ""
        this._et_gravity.string = this._stage.gravity + ""
        this._et_power.string = this._stage.power + ""
        this._et_life.string = this._stage.life + ""
        this._et_obstacleSpacingX.string = this._stage.obstacleMinDistance + ""
        this._et_obstacleSpacingY.string = this._stage.obstacleMinHeight + ""
        this._et_obstacleCount.string = this._stage.obstacleCount + ""



        this._stage.resetGame()
        this._lb_life.string = `生命：${this._stage.getCurLife()}`
        this._lb_result.string = ``
    }



    protected addEvents() {
        this._btn_close.addListener(BtnEventType.OnTouchTap, this._onBtnCloseTap, this)
        this._btn_begin.addListener(BtnEventType.OnTouchTap, this._onBtnBeginTap, this)
        this._btn_reset.addListener(BtnEventType.OnTouchTap, this._onBtnResetTap, this)


        this._stage.addListener(MGFlyBirdMainComponentEvent.CollisionObstacle, this._onCollisionObstacle, this)
        this._stage.addListener(MGFlyBirdMainComponentEvent.End, this._onEnd, this)
        this._stage.addListener(MGFlyBirdMainComponentEvent.Pass, this._onPASS, this)
        this._stage.addListener(MGFlyBirdMainComponentEvent.TouchBorder, this._onTouchBorder, this)
    }

    protected removeEvents() {
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this._onBtnCloseTap, this)
        this._btn_begin.removeListener(BtnEventType.OnTouchTap, this._onBtnBeginTap, this)
        this._btn_reset.removeListener(BtnEventType.OnTouchTap, this._onBtnResetTap, this)

        this._stage.removeListener(MGFlyBirdMainComponentEvent.CollisionObstacle, this._onCollisionObstacle, this)
        this._stage.removeListener(MGFlyBirdMainComponentEvent.End, this._onEnd, this)
        this._stage.removeListener(MGFlyBirdMainComponentEvent.Pass, this._onPASS, this)
        this._stage.removeListener(MGFlyBirdMainComponentEvent.TouchBorder, this._onTouchBorder, this)
    }


    private _onCollisionObstacle() {
        this._lb_life.string = `生命：${this._stage.getCurLife()}`
    }
    private _onEnd() {
        this._stage.pauseGame()
        this._lb_result.string = `生命值归0`
    }
    private _onPASS() {
        this._stage.pauseGame()
        this._lb_result.string = `通关`
    }
    private _onTouchBorder() {
        this._stage.pauseGame()
        this._lb_result.string = `出界了`
    }


    private _onBtnResetTap() {
        this._stage.speed = parseFloat(this._et_speed.string)
        this._stage.gravity = parseFloat(this._et_gravity.string)
        this._stage.power = parseFloat(this._et_power.string)
        this._stage.life = parseFloat(this._et_life.string)
        this._stage.obstacleMinDistance = parseFloat(this._et_obstacleSpacingX.string)
        this._stage.obstacleMinHeight = parseFloat(this._et_obstacleSpacingY.string)
        this._stage.obstacleCount = parseFloat(this._et_obstacleCount.string)


        this._stage.resetGame()
        this._lb_life.string = `生命：${this._stage.getCurLife()}`
        this._lb_result.string = ``

        PopMgr.Ins.show(`已应用设置`)
    }

    private _onBtnBeginTap() {
        this._stage.startGame()
        this._lb_life.string = `生命：${this._stage.getCurLife()}`
        this._lb_result.string = ``
    }

    private _onBtnCloseTap() {
        this.close()
    }
}