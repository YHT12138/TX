import { TimerManager } from "../../core/manager/TimerManager";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { LoginMgr } from "../login/LoginMgr";
import { LoginMgrEventType } from "../login/types/LoginMgrEventType";
import { MasterTrapGameComp } from "./MasterTrapGameComp";
import { MasterTrapMoveComp } from "./MasterTrapMoveComp";
import { MasterTrapTool, MasterTrapToolEvent } from "./MasterTrapTool";

/**
 * 陷阱大师主界面
 */
@RefClass
export class MasterTrapMainView extends BaseView {

    private _formationComp: MasterTrapMoveComp;
    private _masterTrapView: MasterTrapGameComp;
    private _ColorBtn: CommonButtonComponent;

    private _levelLb: GameLabel;
    private _ColorBtnStop: GameSprite;
    private _blockAllNode: GameSprite;
    private _tipsLb: GameLabel;
    private _finger: cc.Node;
    private _damegeUseLb: GameLabel;


    private _fingerTween: cc.Tween = undefined;
    constructor() {
        super();
        this.skinName = 'MasterTrap/masterTrapView'
    }

    init(root: cc.Node): void {
        super.init(root);
        this._formationComp = this.ResBase.getComponent("formationComp", MasterTrapMoveComp);

        this._masterTrapView = this.ResBase.getComponent("masterTrapView", MasterTrapGameComp);
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);

        this._levelLb = this.ResBase.getComponent("levelLb", GameLabel);
        this._ColorBtnStop = this.ResBase.getComponent("ColorBtnStop", GameSprite);

        this._blockAllNode = this.ResBase.getComponent("blockAllNode", GameSprite);
        this._tipsLb = this.ResBase.getComponent("tipsLb", GameLabel);
        this._finger = this.ResBase.getNode("finger");
        this._damegeUseLb = this.ResBase.getComponent("damegeUseLb", GameLabel);

    }

    /**初始化辅助工具 */
    private _initTools() {

        this._masterTrapView.initPlacelayer()

        MasterTrapTool.Ins.tipsNode = this._tipsLb;

        MasterTrapTool.Ins.costLb = this._masterTrapView.costNumLb;

        MasterTrapTool.Ins.trapItem = this._masterTrapView.trapItem;
        MasterTrapTool.Ins.monsterItem = this._masterTrapView.monsterItem;
        MasterTrapTool.Ins.boxItem = this._masterTrapView.boxItem;


        MasterTrapTool.Ins.damageLb = this._damegeUseLb;
        MasterTrapTool.Ins.damageLayer = this._damegeUseLb.node.parent;







    }

    private _stopFingerTween() {
        if (this._fingerTween) {
            this._fingerTween.stop();
            this._fingerTween = undefined;
        }
    }

    /**关卡变更需要改变的东西 */
    private _onLevelUpdate() {



        //关卡
        this._updateCurLevel();
        let curStayLevel = MasterTrapTool.Ins.curLevel;
        this._levelLb.string = `第${curStayLevel}关`;

        //暂停
        MasterTrapTool.Ins.isStop = false;
        MasterTrapTool.Ins.initData();
        this._updateStopBtn();

        //开始按钮
        this._ColorBtn.node.active = true;


        //布阵状态重置
        this._formationComp.initComp();

        this._masterTrapView.resetDataOnGameStart();


        if (curStayLevel == 1) {
            MasterTrapTool.Ins.popTips('拖动或点击卡片安装宠物', 3)
        }
        else {
            this._tipsLb.node.parent.active = false;
        }

    }


    public initRunData(): void {
        this._stopFingerTween();

        this._initTools();
        this._onLevelUpdate();
        //判断要不要指引
        if (MasterTrapTool.Ins.curLevel == 1) {
            this._finger.parent.active = true;
            //显示一个动作
            let cardNode = this._formationComp.posNodes[2];

            let startPos = cardNode.parent.convertToWorldSpaceAR(cardNode.position);
            startPos = this._finger.parent.convertToNodeSpaceAR(startPos);

            let endNode = this._masterTrapView.placeLayer.children[1];
            let endPos = endNode.parent.convertToWorldSpaceAR(endNode.position);
            endPos = this._finger.parent.convertToNodeSpaceAR(endPos);

            let distance = cc.Vec3.distance(endPos, startPos)
            let speed = 300;
            let time = distance / speed;

            this._fingerTween = cc.tween(this._finger)
                .set({ position: startPos })
                .delay(0.1)
                .to(time, { position: endPos })
                .union()
                .repeatForever()
                .start();
        }
        else {
            this._finger.parent.active = false;
        }
    }

    private _hideGuideNode() {

        this._finger.parent.active = false;
        this._stopFingerTween();

    }


    private _updateCurLevel() {

        let save = localStorage.getItem(MasterTrapTool.Ins.saveString);
        let curStayLevel = 1

        if (save) {
            let info = JSON.parse(save)
            let curTime = TimerManager.Ins.getServerTime();
            if (curTime - info.time <= 24 * 60 * 60) {
                //@ts-ignore
                curStayLevel = info.level
            }
        }
        MasterTrapTool.Ins.curLevel = curStayLevel;
    }


    private _updateStopBtn() {
        if (MasterTrapTool.Ins.isStop) {
            this._ColorBtnStop.source = 'MasterTrap/ui/auto/mg_btn_zanting';

            this._blockAllNode.node.active = true;
        }
        else {
            this._ColorBtnStop.source = 'MasterTrap/ui/auto/mg_btn_jixu';
            this._blockAllNode.node.active = false;
        }
    }

    private _stopFun() {
        if (MasterTrapTool.Ins.isStop) {
            //继续
            MasterTrapTool.Ins.isStop = false;
            this._blockAllNode.node.active = false;
            MasterTrapTool.Ins.dispatchEvent(MasterTrapToolEvent.continueGame);
        }
        else {
            //暂停
            MasterTrapTool.Ins.isStop = true;
            MasterTrapTool.Ins.dispatchEvent(MasterTrapToolEvent.stopGame);
            this._blockAllNode.node.active = true;
        }
        this._updateStopBtn();
    }


    private _gameStart() {

        this._masterTrapView.onGameStart()

        this._ColorBtn.node.active = false;
    }

    protected addEvents(): void {
        this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this._gameStart, this);

        this._ColorBtnStop.node.on(cc.Node.EventType.TOUCH_END, this._stopFun, this);

        MasterTrapTool.Ins.addListener(MasterTrapToolEvent.gameRestart, this._gameRestart, this);
        MasterTrapTool.Ins.addListener(MasterTrapToolEvent.nextLevel, this._nextLevel, this);

        this._finger.parent.on(cc.Node.EventType.TOUCH_END, this._hideGuideNode, this)
    }

    protected removeEvents(): void {
        this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this._gameStart, this);
        this._ColorBtnStop.node.off(cc.Node.EventType.TOUCH_END, this._stopFun, this);
        MasterTrapTool.Ins.removeListener(MasterTrapToolEvent.gameRestart, this._gameRestart, this);
        MasterTrapTool.Ins.removeListener(MasterTrapToolEvent.nextLevel, this._nextLevel, this);
        this._finger.parent.off(cc.Node.EventType.TOUCH_END, this._hideGuideNode, this);
        this._stopFingerTween();

    }

    private _gameRestart() {
        this._onLevelUpdate();
    }
    private _nextLevel() {
        let cur = MasterTrapTool.Ins.curLevel;
        let maxLevel = Object.keys(MasterTrapTool.Ins.gameLevelData).length;
        if (cur >= maxLevel) {
            this._onSkipBtnClick();
        }
        else {



            this._onLevelUpdate();
        }
    }

    private _onSkipBtnClick(): void {
        this.close();
        this._stopFingerTween();

        LoginMgr.Ins.dispatchEvent(LoginMgrEventType.EnterMainGame);
    }


    destroy(): void {
        MasterTrapTool.Ins.clearAllData();
        super.destroy();
    }

}