
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { UIUtils } from "../../core/utils/UIUtils";
import { UnlockMgr } from "../../core/utils/UnlockMgr";

import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";

import { GameHallEntranceConfig } from "./GameHallEntranceConfig";
import { GameHallItemComp, GameHallItemCompData } from "./GameHallItemComp";


@RefClass
export class GameHallMainView extends BaseView {
    private _ScrollView: ScrollerListComponent<GameHallItemCompData>;
    private _backBtn: GameButton;
    private _act_1: GameSprite;
    private _act_2: GameSprite;
    private _act_3: GameSprite;
    private _act_4: GameSprite;
    private _act_5: GameSprite;

    private _nextBtn: GameButton;
    private _levelBtnEn: GameButton;
    private _showLb: cc.Label;
    private _showNode: cc.Node;
    private _rightFake: cc.Node;
    private _leftFake: cc.Node;
    private _midLb: cc.Label;


    private _preBtn: GameButton;
    private startScro_pos: cc.Vec2 = undefined

    private _midPos = [0, 7]
    private _otherY = 75
    private _spanX = 334
    private _preIndex: number = 0
    private _curIndex: number = 0

    private _tween1: cc.Tween<cc.Node> = null
    private _tween2: cc.Tween<cc.Node> = null
    private _tween3: cc.Tween<cc.Node> = null
    private _tween4: cc.Tween<cc.Node> = null
    private _tween5: cc.Tween<cc.Node> = null



    constructor() {
        super();
        this.skinName = 'GameHall/prefabs/GameHallMainView'
        this.isOpaque = true
    }

    public init(root: cc.Node) {
        super.init(root);
        this._backBtn = this.ResBase.getComponent("backBtn", GameButton);
        this._ScrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._ScrollView.setItemComponent(GameHallItemComp)
        for (let i = 1; i < 6; i++) {
            this[`_act_${i}`] = this.ResBase.getComponent(`act_${i}`, GameSprite);
        }
        this._preBtn = this.ResBase.getComponent("preBtn", GameButton);
        this._nextBtn = this.ResBase.getComponent("nextBtn", GameButton);
        this._levelBtnEn = this.ResBase.getComponent("levelBtnEn", GameButton);
        this._showLb = this.ResBase.getComponent("showLb", cc.Label);
        this._showNode = this.ResBase.getNode("showNode");
        this._rightFake = this.ResBase.getNode("rightFake");
        this._leftFake = this.ResBase.getNode("leftFake");
        this._midLb = this.ResBase.getComponent("midLb", cc.Label);

    }

    protected addEvents(): void {
        this._backBtn.addListener(BtnEventType.OnTouchEnd, this.close, this)

        this._levelBtnEn.addListener(BtnEventType.OnTouchEnd, this._openLevelMainView, this)
        this._nextBtn.addListener(BtnEventType.OnTouchTap, this._nextGame, this)
        this._preBtn.addListener(BtnEventType.OnTouchTap, this._preGame, this)

        this._rightFake.on(cc.Node.EventType.TOUCH_END, this._nextGame, this)
        this._leftFake.on(cc.Node.EventType.TOUCH_END, this._preGame, this)


    }

    protected removeEvents(): void {
        this._backBtn.removeListener(BtnEventType.OnTouchEnd, this.close, this)
        this._ScrollView.scrollerView.node.off("scroll-began", this._onScrollBegin, this);
        this._ScrollView.scrollerView.node.off("scroll-ended", this._onScrollEnd, this);
        this._levelBtnEn.removeListener(BtnEventType.OnTouchEnd, this._openLevelMainView, this)
        this._nextBtn.removeListener(BtnEventType.OnTouchTap, this._nextGame, this)
        this._preBtn.removeListener(BtnEventType.OnTouchTap, this._preGame, this)
        this._rightFake.off(cc.Node.EventType.TOUCH_END, this._nextGame, this)
        this._leftFake.off(cc.Node.EventType.TOUCH_END, this._preGame, this)


        this._stopAllTween_view()
    }

    private _updateTopLb() {
        let data = this._ScrollView.dataProvider[this._curIndex];
        let moduleId = data.moduleId;
        let isAllow = true
        let info = undefined
        if (moduleId) {
            info = UnlockMgr.Ins.checkPass(moduleId, false)
            isAllow = info.allow
        }

        if (isAllow) {
            this._showNode.opacity = 255
            this._showLb.node.opacity = 0
        }
        else {
            this._showNode.opacity = 0
            this._showLb.node.opacity = 255
            this._showLb.string = info.ext.tips
        }

        let configs = GameHallEntranceConfig

        //顶部虚化
        for (let i = 1; i < 6; i++) {
            let a: GameSprite = this[`_act_${i}`]
            let aNode = a.node;
            if (!aNode.active) continue
            if (aNode.opacity == 0) continue
            if (Math.abs(aNode.x) <= this._spanX) {
                let lbString = aNode.children[0].getComponent(cc.Label).string;
                for (let key in configs) {
                    let config = configs[key]
                    if (config.playName == lbString) {
                        if (config.moduleId) {
                            let lockInfo = UnlockMgr.Ins.checkPass(config.moduleId, false)
                            UIUtils.setGrey(aNode, !lockInfo.allow)
                        }
                        else {
                            UIUtils.setGrey(aNode, false)
                        }
                        break
                    }
                }
            }
        }

    }




    private _stopAllTween_view() {
        for (let i = 1; i < 6; i++) {
            let a: cc.Tween<cc.Node> = this[`_tween${i}`]
            if (a) {
                a.stop();
                a = null
            }
        }
    }

    private _nextGame() {
        if (!this._isActEnd()) {
            return
        }
        this._preIndex = this._curIndex
        this._curIndex++
        this._updateViewByIndex()
    }

    private _preGame() {
        if (!this._isActEnd()) {
            return
        }
        this._preIndex = this._curIndex
        this._curIndex--
        this._updateViewByIndex()
    }

    public initRunData(args?: any): void {
        this._curIndex = 0
        this._stopAllTween_view()
        this._updateList()
        this._updateNextAndPreBtn()
        this._initCard()
        this._updateTopLb()
    }

    private _initCard() {
        let dataProvider = this._ScrollView.dataProvider
        let max = dataProvider.length;
        for (let i = 1; i < 6; i++) {
            let a: GameSprite = this[`_act_${i}`];
            if (i > max) {
                a.node.active = false
            }
            else {
                a.node.active = true
                let b = dataProvider[i - 1]
                if (b) {
                    this._setTittleInfo(i, b)
                }
            }

        }
        // if (dataProvider.length >= 3) {

        // }
        // else {

        //     for (let i = 1; i < 6; i++) {
        //         let a: GameSprite = this[`_act_${i}`]
        //         if (i > max) {
        //             a.node.active = false
        //         }
        //         else {
        //             a.node.active = true
        //             let b = dataProvider[i - 1]
        //             if (b) {
        //                 this._setTittleInfo(i, b)
        //             }
        //         }
        //     }
        // }
    }


    private _setTittleInfo(btnNum: number, data: GameHallItemCompData) {
        let a: GameSprite = this[`_act_${btnNum}`];
        if (this._curIndex == data.index) {
            a.source = 'GameHall/ui/auto/xyx_img_dakadie2'
            a.node.x = this._midPos[0]
            a.node.y = this._midPos[1]
            a.node.scale = 1
        }
        else {
            a.source = 'GameHall/ui/auto/xyx_img_dakadie'
            let b = data.index - this._curIndex
            a.node.x = b * this._spanX
            a.node.y = this._otherY
            a.node.scale = 0.7
        }
        a.node.children[0].getComponent(cc.Label).string = data.playName

    }

    private _updateList() {
        let configs = GameHallEntranceConfig
        let dataList: GameHallItemCompData[] = []
        for (let key in configs) {
            let config = configs[key]
            if (config.isBlock && config.isBlock()) {
                continue
            }
            dataList.push(config)
        }

        dataList.sort((a: GameHallItemCompData, b: GameHallItemCompData) => {
            return a.priority - b.priority
        })

        dataList.forEach((value, index) => {
            value.index = index
        })

        this._ScrollView.dataProvider = dataList
        this._ScrollView.scrollerView.node.on("scroll-began", this._onScrollBegin, this);
        this._ScrollView.scrollerView.node.on("scroll-ended", this._onScrollEnd, this);
    }


    private _updateViewByIndex() {
        this._stopAllTween_view()
        this._updateNextAndPreBtn();
        this._ScrollView.scrollToIndex(this._curIndex, 0.1)
        this._runAcionCard()
        this._updateTopLb()
    }


    private _openLevelMainView() {
        let a = this._ScrollView.dataProvider[this._curIndex];
        if (a && a.clickFun) {
            a.clickFun()
        }
    }

    private _updateNextAndPreBtn() {
        let max = this._ScrollView.dataProvider.length - 1
        this._nextBtn.node.active = this._curIndex >= max ? false : true
        this._preBtn.node.active = this._curIndex == 0 ? false : true
        this._rightFake.active = this._nextBtn.node.active;
        this._leftFake.active = this._preBtn.node.active

        let con = this._ScrollView.dataProvider[this._curIndex]
        this._midLb.string = con.btnString ? con.btnString : '关卡列表'

    }

    /**返回true才能进行操作 */
    private _isActEnd() {
        for (let i = 1; i < 6; i++) {
            let a: cc.Tween<cc.Node> = this[`_tween${i}`]
            if (a) return false
        }
        return true
    }

    private _runAcionCard() {
        let move = -this._spanX
        if (this._curIndex < this._preIndex) move *= -1
        //创建移动
        for (let i = 1; i < 6; i++) {
            let a: GameSprite = this[`_act_${i}`]
            let aNode = a.node
            let curX = aNode.x
            let targetX = curX + move
            let targetY = this._otherY
            let targetScale = 0.7
            if (targetX == 0) {
                targetY = this._midPos[1]
                targetScale = 1
            }

            //边界值隐藏,透明度区分，初始化用active冲突
            if (!this._nextBtn.node.active && targetX > 0) {
                //右边隐藏
                aNode.opacity = 0
            }
            else if (!this._preBtn.node.active && targetX < 0) {
                aNode.opacity = 0
            }
            else {
                aNode.opacity = 255
            }

            //动作回调
            let callFunc = () => {
                if (targetX == 0) {
                    a.source = 'GameHall/ui/auto/xyx_img_dakadie2'
                }
                else {
                    a.source = 'GameHall/ui/auto/xyx_img_dakadie'
                }
                //转移越界标题,修改标题
                if (Math.abs(targetX) > 2 * this._spanX) {
                    let findData = null
                    if (targetX > 0) {
                        aNode.x = -2 * this._spanX
                        findData = this._ScrollView.dataProvider[this._curIndex - 2];
                    }
                    else {
                        aNode.x = 2 * this._spanX
                        findData = this._ScrollView.dataProvider[this._curIndex + 2];
                    }
                    if (findData) aNode.children[0].getComponent(cc.Label).string = findData.playName
                }
                this[`_tween${i}`].stop();
                this[`_tween${i}`] = null
            }

            if (targetX == 0) {
                let offDef = 30
                this[`_tween${i}`] = cc.tween(aNode)
                    .to(0.1, { x: targetX, y: targetY + offDef, scale: targetScale })
                    .to(0.1, { y: targetY })
                    .call(() => {
                        callFunc()
                    })
                    .start()
            }
            else {
                this[`_tween${i}`] = cc.tween(aNode)
                    .to(0.1, { x: targetX, y: targetY, scale: targetScale })
                    .call(() => {
                        callFunc()
                    })
                    .start()
            }
        }
    }

    private _onScrollBegin() {
        this.startScro_pos = this._ScrollView.scrollerView.getScrollOffset()
    }

    private _onScrollEnd(event) {
        if (!this._isActEnd()) {
            this._ScrollView.scrollToIndex(this._curIndex)
            return
        }

        let endScro_pos = this._ScrollView.scrollerView.getScrollOffset()
        if (this.startScro_pos) {
            //取中心点
            let x2 = Math.abs(endScro_pos.x) + 279
            let minX = 999999
            let day = undefined
            let parent = this._ScrollView.content.children
            for (let i = 0; i < parent.length; i++) {
                let node = parent[i]
                let comp = node.getComponent(GameHallItemComp)
                let dex = Math.abs(node.x - x2)
                if (dex < minX) {
                    minX = dex
                    day = comp.data.index
                }
            }
            this.startScro_pos = undefined
            this._ScrollView.scrollToIndex(day, 0.1)
            if (day == this._curIndex) return
            this._preIndex = this._curIndex
            this._curIndex = day
            this._updateNextAndPreBtn()
            this._runAcionCard()
        }
        this._updateNextAndPreBtn()

    }

}
