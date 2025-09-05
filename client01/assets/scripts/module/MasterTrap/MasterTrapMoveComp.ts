
import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { MasterTrapGameComp } from "./MasterTrapGameComp";
import { MasterTrapTool, MasterTrapToolEvent } from "./MasterTrapTool";

import { TrapCardItemComp } from "./TrapCardItemComp";

const { ccclass, property } = cc._decorator;


/**
 * 放置卡牌组件
 */
@ccclass
export class MasterTrapMoveComp extends cc.Component {


    @property(cc.Node)
    public posNodes: cc.Node[] = [];

    @property(GameSpine)
    public moveModelNode: GameSpine = undefined;

    @property(cc.Node)
    public useClickNode: cc.Node = undefined;

    @property(MasterTrapGameComp)
    gameMainComp: MasterTrapGameComp = undefined

    private _canMove: boolean = false;


    //已经选中的；
    private _curChoosedIndex: number = -1;
    set curChoosedIndex(value: number) {
        this._curChoosedIndex = value;
        MasterTrapTool.Ins.cardIndex = value;
    }

    //判定中，还没确定下
    private _saveChooseIndex: number = -2;



    private _touchFirstPos: cc.Vec2 = undefined;




    public onEnable(): void {
        this.useClickNode.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.useClickNode.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.useClickNode.on(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.useClickNode.on(cc.Node.EventType.TOUCH_CANCEL, this._onTouchCancel, this);
        this.moveModelNode.node.active = false;
        MasterTrapTool.Ins.addListener(MasterTrapToolEvent.UncheckedState, this._resetChooseState, this)

    }

    public onDisable(): void {
        this.useClickNode.off(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.useClickNode.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.useClickNode.off(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.useClickNode.off(cc.Node.EventType.TOUCH_CANCEL, this._onTouchCancel, this);
        this.moveModelNode.node.active = false;
        MasterTrapTool.Ins.removeListener(MasterTrapToolEvent.UncheckedState, this._resetChooseState, this)

    }
    private _isPosOnNode(clickPos: cc.Vec2, node: cc.Node): boolean {
        // 创建rect这里前两个参数是左下角坐标
        let rect = cc.rect(node.x - node.width / 2, node.y - node.height / 2, node.width, node.height);
        return rect.contains(clickPos);
    }

    private _getMatchPos(event: cc.Event.EventTouch): number {

        let localLocation = this.node.convertToNodeSpaceAR(event.getLocation());
        for (let i = 0; i < this.posNodes.length; i++) {
            let node = this.posNodes[i];
            if (this._isPosOnNode(localLocation, node)) {
                return i;
            }
        }
        return -1;
    }



    private _onTouchStart(event: cc.Event.EventTouch) {
        //道具不足直接跳过；

        //满了跳过

        //


        let matchPos = this._getMatchPos(event);
        this.moveModelNode.node.active = false;
        this._canMove = false;
        this._touchFirstPos = undefined;
        this._hideCanPlacePos();
        this._saveChooseIndex = -2;
        if (matchPos >= 0) {
            //0123;
            this._touchFirstPos = event.getLocation()
            //说明点击到了item范围
            let node_choose = this.posNodes[matchPos];
            let compH = this.moveModelNode;
            if (compH) {
                let compC = node_choose.getComponent(TrapCardItemComp)
                compH.qualityLevel = MODEL_QUALITY.LOW;
                compH.source = compC.data.module;
                compH.node.scaleY = 0.15;
                compH.node.scaleX = -0.15
                compH.play(ROLE_ACTION.PB, true, true);
              
            }
            let localLocation = this.node.convertToNodeSpaceAR(this._touchFirstPos);
            this.moveModelNode.node.setPosition(localLocation);
            this._saveChooseIndex = matchPos;
            this._canMove = true;
        }
    }


    private _onTouchMove(event: cc.Event.EventTouch) {
        if (!this._canMove) {
            return
        }
        let pos = event.getLocation();
        let localLocation = this.node.convertToNodeSpaceAR(pos);
        this.moveModelNode.node.setPosition(localLocation);
        if (!this.moveModelNode.node.active && this._touchFirstPos) {
            //移动大于一定距离直接显示出模型；
            let dis = cc.Vec2.distance(this._touchFirstPos, pos);
            if (dis >= 20) {
                this.moveModelNode.node.active = true;
            }
            this._showCanPlacePos();
            this._updateCurChoose();
            this.curChoosedIndex = this._saveChooseIndex;
        }
        else if (this.moveModelNode.node.active) {
            //根据位置显示出当前点预览;
            //在区域内部

            //1.可放置，预览
            //2.红色；

            this.gameMainComp.placeMoveShow(pos, this.moveModelNode.source)
        }
    }

    private _onTouchEnd(event: cc.Event.EventTouch) {
        if (!this._canMove) {
            return
        }
        this._updateCurChoose();

        if (this.moveModelNode.node.active) {
            this.gameMainComp.placeMoveEnd(event.getLocation());
            //2.必须执行，取消选中，放置区域；
            this._resetChooseState()
        }
        else {
            //显示出可以放置的区域；
            if (this._saveChooseIndex != this._curChoosedIndex) {
                this.curChoosedIndex = this._saveChooseIndex;
                this._showCanPlacePos();
                this._updateCurChoose();
            }
            else {
                this._resetChooseState();
            }

        };

        this.moveModelNode.node.active = false;
    }

    private _onTouchCancel(event: cc.Event.EventTouch) {
        if (this._canMove) {
            if (this.moveModelNode.node.active) {
                this.gameMainComp.placeMoveEnd(event.getLocation());
            }
            this._resetChooseState();
        }
    }



    //取消陷阱选中，隐藏模型，隐藏可放置区域
    private _resetChooseState() {
        this.curChoosedIndex = -1;
        this._updateCurChoose();
        this._hideCanPlacePos();
        this.moveModelNode.node.active = false;
       
    }


    /**初始化组件数据 */
    public initComp() {
        this.moveModelNode.node.active = false;
        this._canMove = false;
        this._touchFirstPos = undefined;
        this.curChoosedIndex = -1;
        this._saveChooseIndex = -2;
        this.initCard();
        this._updateCurChoose();
        this._hideCanPlacePos();
    }


    /**初始化卡牌 */
    private initCard() {
        let config = MasterTrapTool.Ins.cardConfig;
        config.sort((a, b) => {
            return a.costNum - b.costNum
        })

        config.forEach((value, index) => {
            let node = this.posNodes[index];
            let comp = node.getComponent(TrapCardItemComp)
            if (comp) [
                comp.data = value
            ]
        })
    }



    private _updateCurChoose() {
        this.posNodes.forEach((value, index) => {
            let comp = value.getComponent(TrapCardItemComp);
            comp.chooseNode.active = index == this._curChoosedIndex;
        });
    }



    /**
     * 显示可以放置的区域 
     * 1.直接选中，移动模型不显示
     * 2.模型移动中，匹配位置显示；
     * */
    private _showCanPlacePos() {
        this.gameMainComp.placeLayer.active = true;
        this.gameMainComp.showPlaceLayer();
    }




    private _hideCanPlacePos() {
        this.gameMainComp.placeLayer.active = false;
        this.gameMainComp.preSpine.node.active = false;
    }


}
