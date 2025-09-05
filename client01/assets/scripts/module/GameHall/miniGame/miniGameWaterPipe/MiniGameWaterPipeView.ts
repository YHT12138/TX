

import { MiniGamePipeLevelLO } from "../../../../config/MiniGamePipeLevelLO";
import { PerformType } from "../../../../core/constant/ClientEnum";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { BaseView } from "../../../../core/view/compoment/BaseView";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum, MODULE_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { MiniGameProxy } from "../../../../proxy/proxy/MiniGameProxy";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ICommonTipsDialogData, CommonTipsDialog } from "../../../common/view/CommonTipsDialog";
import { GMModule } from "../../../gm/GMModule";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";
import { IMiniGameResultViewData, MiniGameResultView } from "../../MiniGameResultView";
import { PipeType } from "./MiniGameWaterPipeEnum";
import { MiniGameWaterPipeTipView } from "./MiniGameWaterPipeTipView";

import WaterpipeItem, { WaterpipeItemData } from "./WaterpipeItem";

@RefClass
export class MiniGameWaterPipeView extends BaseView {
    private button_close: GameButton;
    private button_undo: GameButton;
    private button_restart: GameButton;
    private button_start: GameButton;
    private waterpipeItem: cc.Node
    private _items: cc.Node;
    private _n_touch: cc.Node;
    private _sp_leakage: GameSpine;
    private _sp_bath: GameSpine;
    private _n_next: cc.Node;
    // private _btn_log: CommonButtonComponent;
    // private _n_gm: cc.Node;
    private _EditBox_p: cc.EditBox;
    // private _btn_addItem: CommonButtonComponent;
    private _img_bath: cc.Node;
    private _level_name: cc.Label;
    private _node_shouzhi: cc.Node;
    private _n_xinshou: cc.Node;
    private _n_lockguide1: cc.Node;
    private _img_finger: cc.Node;

    private levelId: number;
    private _itemPool: Array<cc.Node> = []
    private pos2item = {}
    private _startPos = { x: -271, y: 272 }  //平六边形
    private _startPos2 = { x: -258, y: 262 } //尖六边形
    private _playingTween: boolean
    private _tween: cc.Tween<cc.Node>
    private _startPosNum: number = 1;
    private _successNum: number = 0;
    private _callLaterTimer: number;
    private usedAdd: boolean = false;
    private isPlaying: boolean = false;

    private _startTime: number = 0;

    private _isCanRotation: boolean = true;

    public constructor() {
        super()
        this.skinName = 'miniGameWaterPipe/prefab/miniGameWaterPipeView';
    }

    public init(root: cc.Node): void {
        super.init(root)

        this.button_close = this.ResBase.getComponent("btn_close", GameButton);
        this.button_undo = this.ResBase.getComponent("btn_undo", GameButton);
        this.button_restart = this.ResBase.getComponent("btn_restart", GameButton);
        this.button_start = this.ResBase.getComponent("btn_start", GameButton);
        this.waterpipeItem = this.ResBase.getNode('waterpipeItem');
        this._items = this.ResBase.getNode("items");
        this._n_touch = this.ResBase.getNode("n_touch");
        this._sp_leakage = this.ResBase.getComponent("sp_leakage", GameSpine);
        this._sp_bath = this.ResBase.getComponent("sp_bath", GameSpine);
        this._n_next = this.ResBase.getNode("n_next");
        // this._btn_log = this.ResBase.getComponent("btn_log", CommonButtonComponent);
        // this._n_gm = this.ResBase.getNode("n_gm");
        this._img_bath = this.ResBase.getNode("img_bath");
        this._EditBox_p = this.ResBase.getComponent("EditBox_p", cc.EditBox);
        // this._btn_addItem = this.ResBase.getComponent("btn_addItem", CommonButtonComponent);
        this._level_name = this.ResBase.getComponent("level_name", cc.Label);
        this._node_shouzhi = this.ResBase.getNode("node_shouzhi");
        this._n_xinshou = this.ResBase.getNode("n_xinshou");
        this._n_lockguide1 = this.ResBase.getNode("n_lockguide1");
        this._img_finger = this.ResBase.getNode("img_finger");
        this.waterpipeItem.removeFromParent()
        this._sp_leakage.source = 'miniGameWaterPipe/effect/ui_xiushuiguan'

    }

    public initRunData(levelId: number): void {
        this._sp_leakage.setCompleteListener(null);


        this.button_undo.node.active = (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1);


        this.levelId = levelId;
        if (!levelId) {
            console.error('未传入关卡信息')
            return
        }
        this._isCanRotation = true;
        this.button_undo.isGrey = false;
        this.usedAdd = false;
        this._n_next.active = this._n_touch.active = false;
        this._sp_bath.node.active = false;
        // this._n_gm.active = GMModule.Ins.checkOpen()
        this._img_bath.active = true;
        this._sp_leakage.play('shui', true, false);
        this._sp_leakage.node.active = true;
        this._level_name.string = `第${this.levelId}关`
        this._initItems()
        this._checkGuideView();
        this._startTime = TimerManager.Ins.getServerTime(false);
    }

    protected addEvents() {
        this.button_close.addListener(BtnEventType.OnTouchTap, this.onClickClose, this);
        this.button_undo.addListener(BtnEventType.OnTouchTap, this.requestAdvTip, this);
        this.button_restart.addListener(BtnEventType.OnTouchTap, this.restart, this);
        this.button_start.addListener(BtnEventType.OnTouchTap, this._startWaterTween, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnPipeTweenDone, this._playActions, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnPipeTweenSucccess, this._onSuccess, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnSavePipeShowTips, this._onAdvTips, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnPipeSkipWarter, this._checkSuccess, this);
        this._n_touch.on(cc.Node.EventType.TOUCH_END, this._onLockTouches, this);
        this._n_next.on(cc.Node.EventType.TOUCH_END, this._onNextTouches, this);
        // this._btn_log.addListener(BtnEventType.OnTouchTap, this._outPutLoad, this)
        // this._btn_addItem.addListener(BtnEventType.OnTouchTap, this._addItemToStage, this)
    }

    protected removeEvents() {
        this.button_close.removeListener(BtnEventType.OnTouchTap, this.onClickClose, this);
        this.button_undo.removeListener(BtnEventType.OnTouchTap, this.requestAdvTip, this);
        this.button_restart.removeListener(BtnEventType.OnTouchTap, this.restart, this);
        this.button_start.removeListener(BtnEventType.OnTouchTap, this._startWaterTween, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnPipeTweenDone, this._playActions, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnPipeTweenSucccess, this._onSuccess, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnSavePipeShowTips, this._onAdvTips, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnPipeSkipWarter, this._checkSuccess, this);
        this._n_touch.off(cc.Node.EventType.TOUCH_END, this._onLockTouches, this);
        this._n_next.off(cc.Node.EventType.TOUCH_END, this._onNextTouches, this);
        // this._btn_log.removeListener(BtnEventType.OnTouchTap, this._outPutLoad, this)
        // this._btn_addItem.removeListener(BtnEventType.OnTouchTap, this._addItemToStage, this)
        this._isCanRotation = true;
        this._sp_leakage.setCompleteListener(null);

    }

    private _guideTween: cc.Tween<cc.Node>
    private _checkGuideView() {
        if (this.levelId == 1) {
            this._img_finger.active = true
            this._node_shouzhi.active = false
            this._n_xinshou.active = true
            this._guideTween = cc.tween(this._img_finger)
                .set({ x: 10, y: 0 })
                .to(0.8, { x: 60, y: -90 })
                .delay(0.4)
                .union()
                .repeatForever()
                .start();
        }
        else {
            this._n_xinshou.active = false
        }
    }

    //-----------------------生成节点部分start---------------------------//
    private _resetItems() {
        while (this._items.children.length > 0) {
            const node = this._items.children[0];
            node.removeFromParent();
            node.off(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
            this._itemPool.push(node)
        }
    }

    private _levelType: number //当前关卡类型1平六边形 2尖六边形
    private _initItems() {
        this._levelType = 0
        this._resetItems()
        let store = MiniGamePipeLevelLO.store
        for (let i = 0; i < store.length; i++) {
            const element = store[i];
            if (element.id == this.levelId) {
                if (!this._levelType) {
                    this._levelType = element.levelType
                }
                let node = this.creatItemNode()
                this._items.addChild(node)
                let pos = element.levelType != 2 ? this._getPosByIndex(element.posion) : this._getPosByIndex2(element.posion)
                node.x = pos.x
                node.y = pos.y
                let item = node.getComponent(WaterpipeItem)
                let data = {
                    cfg: element,
                    direction: 0,
                    index: element.posion
                }
                item.updateData(data)
                this.pos2item[element.posion] = item
                !element.islock && node.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
            }
        }
    }

    private creatItemNode() {
        if (this._itemPool.length > 0) {
            return this._itemPool.pop();
        }
        return cc.instantiate(this.waterpipeItem)
    }

    //平六边形获取位置 7*6
    private _getPosByIndex(index: number): { x: number, y: number } {
        let hor = Math.ceil(index / 7)
        let ver = index % 7 || 7
        let isDouble = ver % 2 == 0
        let x = this._startPos.x + (ver - 1) * 89
        let y = isDouble ? this._startPos.y - (hor - 1) * 103 - 52 : this._startPos.y - (hor - 1) * 103
        return { x: x, y: y }
    }

    //尖六边形获取位置 第一行6个 第二行7个
    private _getPosByIndex2(index: number): { x: number, y: number } {
        let hor = Math.ceil(index / 13)
        let ver = index % 13 || 13
        let actVer = ver > 6 ? 7 - (13 - ver) % 7 : ver
        let actHor = ver > 6 ? hor * 2 : hor * 2 - 1
        let isDouble = actHor % 2 == 0
        let x = isDouble ? this._startPos2.x + (actVer - 1) * 103 - 52 : this._startPos2.x + (actVer - 1) * 103
        let y = this._startPos2.y - (actHor - 1) * 89
        return { x: x, y: y }
    }
    //-----------------------生成节点部分end---------------------------//

    //-----------------------拖拽部分start---------------------------//
    private _itemIndex: number
    private _onTouchStart(e) {
        this._items.children.forEach(node => node.zIndex = 0)
        let node: cc.Node = e.currentTarget
        node.zIndex = 1
        this._items.sortAllChildren();
        let item = node.getComponent(WaterpipeItem)
        this._itemIndex = item.data.index
        node.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        node.on(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
    }

    private _onTouchMove(e) {
        let location = e.getLocation();
        let node: cc.Node = e.currentTarget
        node.position = node.parent.convertToNodeSpaceAR(location);
    }

    private _onTouchEnd(e) {
        let location = e.getLocation();
        let node: cc.Node = e.currentTarget
        let pos = node.parent.convertToNodeSpaceAR(location);
        let targetNode: cc.Node
        for (let i = 0; i < this._items.children.length; i++) {
            const child = this._items.children[i];
            if (child == node || child.getComponent(WaterpipeItem).data.cfg.islock) {
                continue
            }
            let rect = child.getBoundingBox();
            if (rect.contains(pos)) {
                targetNode = child;
                break;
            }
        }
        node.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        node.off(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        if (targetNode) {
            //交换位置
            let item = targetNode.getComponent(WaterpipeItem)
            let targetIndex = item.data.index
            item.index = this._itemIndex
            let pos1 = this._levelType != 2 ? this._getPosByIndex(this._itemIndex) : this._getPosByIndex2(this._itemIndex)
            targetNode.x = pos1.x
            targetNode.y = pos1.y
            this.pos2item[this._itemIndex] = item


            let pos2 = this._levelType != 2 ? this._getPosByIndex(targetIndex) : this._getPosByIndex2(targetIndex)
            let oriItem = node.getComponent(WaterpipeItem)
            oriItem.index = targetIndex
            node.x = pos2.x
            node.y = pos2.y
            this.pos2item[targetIndex] = oriItem

            if (this.levelId == 1) {
                this._guideTween?.stop()
                this._n_lockguide1.active = false;
                this._guideTween = null;
                this._img_finger.active = false
                this._node_shouzhi.active = true
            }
            this.isPlaying = true
        }
        else {
            //放回原位
            let oriPos = this._levelType != 2 ? this._getPosByIndex(this._itemIndex) : this._getPosByIndex2(this._itemIndex)
            node.x = oriPos.x
            node.y = oriPos.y
        }
    }
    //-----------------------拖拽部分end---------------------------//

    //-----------------------水流部分start---------------------------//
    private _startWaterTween() {
        if (!this._isCanRotation) {
            return
        }
        this._isCanRotation = false;

        this._resetItemTweens()
        this._isplayIngSuc = false
        this._successNum = 0
        this.str = '当前水流路径：'
        this._n_touch.active = true
        this._tween?.stop()
        this._tween = null
        this._tween = cc.tween(this.button_start.node.children[0])
            .set({ rotation: 0 })
            .to(0.5, { rotation: 359, })
            .call(() => {
                this._isCanRotation = true;
            })
            .start()
        this._playingTween = true
        let startNodes = this._items.children.filter(node => node.getComponent(WaterpipeItem).data.cfg.type == PipeType.Start)
        for (let i = 0; i < startNodes.length; i++) {
            const node = startNodes[i];
            let item = node.getComponent(WaterpipeItem)
            item.playAction()
        }
        if (this.levelId == 1) {
            this._node_shouzhi.active = false
        }
        let endNodes = this._items.children.filter(node => node.getComponent(WaterpipeItem).data.cfg.type == PipeType.End)
        this._startPosNum = endNodes.length
    }

    private _resetItemTweens() {
        for (let i = 0; i < this._items.children.length; i++) {
            const child = this._items.children[i];
            let item: WaterpipeItem = child.getComponent(WaterpipeItem)
            item.resetTweens()
        }
    }

    private _playActions(target?, args?) {
        let nextPos = 0
        let lastPoint
        if (args[0]) {
            let lastItem: WaterpipeItem = args[0].item
            let pointIndex = args[0].pointIndex
            let nodes = lastItem.getPoints()
            const lastNode = nodes[pointIndex]
            lastPoint = lastNode.parent.convertToWorldSpaceAR(lastNode.position)
            let found: boolean = false
            for (const key in this.pos2item) {
                const item: WaterpipeItem = this.pos2item[key];
                if (item.data.index != lastItem.data.index) {
                    let nodes = item.getPoints()
                    for (let i = 0; i < nodes.length; i++) {
                        const no = nodes[i];
                        let point = no.parent.convertToWorldSpaceAR(no.position)
                        if (this._getDistance(lastPoint, point) < 10) {//找到下一个点了
                            nextPos = item.data.index
                            found = true
                            break
                        }
                    }
                }
                if (found) {
                    break
                }
            }
        }
        if (nextPos) {
            let curItem: WaterpipeItem = this.pos2item[nextPos]
            if (!curItem) {
                console.log('====================>>>>>>未找到位置为：' + nextPos + "的六边形，结束当前水流")
                return
            }
            this.str = this.str + `类型：${curItem.data.cfg.type} 位置${curItem.data.index} 角度${curItem.data.cfg.angle}度\n`
            let type = curItem.data.cfg.type
            switch (type) {
                case PipeType.End:
                case PipeType.Vertically:
                case PipeType.Arc:
                case PipeType.Corner: {
                    let nodes = curItem.getPoints()
                    let targetIndex
                    for (let i = 0; i < nodes.length; i++) {
                        const no = nodes[i];
                        let point = no.parent.convertToWorldSpaceAR(no.position)
                        if (this._getDistance(lastPoint, point) < 10) {
                            targetIndex = i
                            break
                        }
                    }
                    if (targetIndex != undefined) {
                        curItem.playAction(targetIndex)
                    }
                    else {
                        //不联通
                        // this.nextPos = 0
                        return
                    }
                    break
                }
                case PipeType.ThreeProngedFork2:
                case PipeType.ThreeProngedFork1:
                case PipeType.ThreeProngedFork3:
                case PipeType.ThreeProngedFork4: {
                    let nodes = curItem.getPoints()
                    let targetIndex
                    for (let i = 0; i < nodes.length; i++) {
                        const no = nodes[i];
                        let point = no.parent.convertToWorldSpaceAR(no.position)
                        if (this._getDistance(lastPoint, point) < 10) {
                            targetIndex = i
                            break
                        }
                    }
                    if (targetIndex != undefined) {
                        curItem.playAction(targetIndex)
                    }
                    else {
                        //不联通
                        // this.nextPos = 0
                        return
                    }
                    break
                }
                case PipeType.Start: {
                    curItem.playAction()
                    // let pointNode = curItem.getPoints()[0]
                    // this._lastPoint = pointNode.parent.convertToWorldSpaceAR(pointNode.position)
                    break
                }
                default:
                    break
            }
        }
        else {

            this._sp_leakage.play('ui_xiushuiguan', true, true)
            if (!this._isItemsPlayTween()) {//所有都播完了
                this._onLockTouches()
                PopMgr.Ins.addMidMsg('修复失败')
            }
        }
    }

    private _isItemsPlayTween(): boolean {
        for (const key in this.pos2item) {
            const element = this.pos2item[key];
            if (element.isPlayingTween) {
                return true
            }
        }
        return false
    }

    private _getDistance(start, end) {
        var pos = cc.v2(start.x - end.x, start.y - end.y);
        var dis = Math.sqrt(pos.x * pos.x + pos.y * pos.y);
        return dis;
    }
    //-----------------------水流部分end---------------------------//
    //成功联通
    private _onSuccess() {
        this._playingTween = false;
        this._successNum++
        this._checkSuccess();
    }

    private _isplayIngSuc: boolean = false;
    private _checkSuccess() {
        if (this._isplayIngSuc) {
            return
        }
        if (this._successNum >= this._startPosNum && !this._isItemsPlayTween()) {
            this._isplayIngSuc = true
            PopMgr.Ins.addMidMsg('修复成功')


            this._sp_leakage.play('ui_xiushuiguan', true, true);

            this._sp_leakage.setCompleteListener(() => {
                this._sp_leakage.node.active = false;
                this._sp_leakage.setCompleteListener(null);
                this._img_bath.active = false;
                this._sp_bath.node.active = true;
                this._sp_bath.node.setPosition(225, -450);

                this._sp_bath.play('ui_xizao', true, true);
                this._callLaterTimer = TimeMgr.Ins.callLater(2, () => {
                    this._n_touch.active = false
                    this.onResult(true);
                })
            })





        }
        else {
            if (!this._isItemsPlayTween()) {//所有都播完了
                // this._sp_leakage.source = 'miniGameWaterPipe/effect/ui_xiushuiguan_sh'
                this._sp_leakage.play('shui', true, true)
                this._onLockTouches()
                PopMgr.Ins.addMidMsg('修复失败')
            }
        }
    }

    private _onAdvTips() {
        this._playingTween = true
        this.usedAdd = true;
        this.button_undo.isGrey = true;
        this._n_touch.active = true;
        this._correctLoad()
    }

    private _onLockTouches() {
        this._resetItemTweens();
        this._playingTween = false;
        this._n_touch.active = false;
        // this._sp_leakage.source = 'miniGameWaterPipe/effect/ui_xiushuiguan_sh'
        this._sp_leakage.play('shui', true, false)
        this._sp_bath.node.active = false;
        this._img_bath.active = true;
    }

    private _onNextTouches() {
        // if (!MiniGamePipeRewardsLO.get(this.levelId + 1)) {
        //     PopMgr.Ins.addMidMsg('已到最后一关')
        //     return
        // }
        // this._resetItemTweens();
        // this.initRunData(this.levelId + 1)
        // this._playingTween = false;
    }

    //正确路径
    private _correctLoad() {
        if (!this._playingTween) {
            return
        }
        // let hasCorrect = false;
        for (const key in this.pos2item) {
            const item: WaterpipeItem = this.pos2item[key];
            let index = item.data.index
            let targetIndex = item.data.cfg.correctPos
            if (!!targetIndex && !item.data.cfg.islock && targetIndex != index) {
                // hasCorrect = true
                let curPos = this._levelType != 2 ? this._getPosByIndex(index) : this._getPosByIndex2(index)
                let targetPos = this._levelType != 2 ? this._getPosByIndex(targetIndex) : this._getPosByIndex2(targetIndex)
                let targetItem = this.pos2item[targetIndex]
                targetItem.data.index = index
                item.data.index = targetIndex
                this.pos2item[index] = targetItem
                this.pos2item[targetIndex] = item
                cc.tween(item.node).to(0.3, { x: targetPos.x, y: targetPos.y }).start()
                cc.tween(targetItem.node).to(0.3, { x: curPos.x, y: curPos.y }).call(() => {
                    this._correctLoad()
                }).start()
                return
            }
        }
        // if (!hasCorrect) {//全部在正确路径了
        //     PopMgr.Ins.addMidMsg('已联通')
        //     this._startWaterTween()
        // }
    }

    requestAdvTip() {

        if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1) {

            if (this.usedAdd) {
                // PopMgr.Ins.addMidMsg('每个关卡单局只能获取1次提示')
                return
            }
            UIMgr.Ins.open(MiniGameWaterPipeTipView, UILayerType.View)
        }



    }

    restart() {
        let params: ICommonTipsDialogData = {
            commonTips: "当前正在进行游戏，是否重置并清空游戏进度？",
            clickCB: (ret) => {
                if (ret.type == 1) {
                    this.button_undo.isGrey = false;
                    this.usedAdd = false;
                    this._initItems()
                }
            },
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
    }


    onResult(isPass: boolean) {

        if (isPass) {
            let end = TimerManager.Ins.getServerTime()
            let useTime = end - this._startTime
            GameHallModule.Ins.passMiniGame(EMiniGameType_Common_Enum.MiniGamePipe, this.levelId, useTime)
        } else {
            let data: IMiniGameResultViewData = {
                level: this.levelId,
                gameType: EMiniGameType_Common_Enum.MiniGamePipe,
                isWin: isPass,
                rewards: undefined
            }
            UIMgr.Ins.open(MiniGameResultView, UILayerType.View, data);
        }
        this.close()

    }

    private onClickClose() {
        if (!this.isPlaying) {
            this.close();
        } else {
            let params: ICommonTipsDialogData = {
                commonTips: "当前正在进行游戏，是否退出？\n退出后将清空游戏进度",
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        this.close();
                    }
                },
            }
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
        }
    }

    protected onClose(): void {
        super.onClose()
        this._successNum = 0
        this._tween?.stop()
        this._tween = null
        this._callLaterTimer && TimeMgr.Ins.remove(this._callLaterTimer)
        this._callLaterTimer = undefined
        this._guideTween?.stop()
        this._guideTween = null
    }

    //导出当前路径
    private str = ''
    private _outPutLoad() {
        console.log('===============当前所有节点路径信息==================')
        let strs = ''
        for (const key in this.pos2item) {
            const curItem = this.pos2item[key];
            strs = strs + `类型：${curItem.data.cfg.type}  位置：${curItem.data.index} 角度：${curItem.data.cfg.angle}度\n`
        }
        console.log(strs)
        console.log('===============当前正确节点路径信息==================')
        console.log(this.str)
    }

    private _addItemToStage() {
        let strs = this._EditBox_p.string
        if (strs.length > 0) {
            let strList = strs.split(',')
            let data: any = {
                type: +strList[0],
                posion: +strList[1],
                angle: +strList[2],
                levelType: +strList[3] || 1,
            }
            let node = this.creatItemNode()
            this._items.addChild(node)
            let pos = data.levelType != 2 ? this._getPosByIndex(data.posion) : this._getPosByIndex2(data.posion)
            node.x = pos.x
            node.y = pos.y
            let item = node.getComponent(WaterpipeItem)
            let itemData = {
                cfg: data,
                direction: 0,
                index: data.posion
            }
            item.updateData(itemData)
            this.pos2item[data.posion] = item
            node.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        }
    }
}