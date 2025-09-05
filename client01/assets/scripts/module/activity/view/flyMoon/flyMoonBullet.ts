
import { AudioMgr } from "../../../../extension/audio/AudioMgr";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { flyMoonTools } from "./flyMoonTools";

const { ccclass, property } = cc._decorator;



@ccclass
export default class flyMoonBullet extends cc.Component {

    @property(GameSprite)
    icon: GameSprite = null;

    @property(cc.Node)
    targetNode: cc.Node = null;

    @property(cc.Node)
    btn_1: cc.Node = null

    @property(cc.Node)
    btn_2: cc.Node = null






    /**速度 */
    private _speed: number = 0
    get speed() {
        return this._speed
    }
    set speed(value: number) {
        this._speed = value
    }

    /**颜色类型 */
    private _colorType: number = 1

    /**是否使用过了，使用过的节点不在触发逻辑加分逻辑 */
    private _isUse: boolean = false
    set isUse(value: boolean) {
        this._isUse = value
    }

    private _isCanMove: boolean = false;

    /**节点序号 */
    private _index: number = 0




    update(dt) {
        if (this._isCanMove) {
            //节点运动逻辑
            this.node.x += dt * this._speed
            if (!this._isUse) {
                //被动触发miss
                let x1 = this.node.x;
                let x2 = this.targetNode.x
                let distance = flyMoonTools.Ins.baseNum
                if (x2 - x1 > (2 * distance)) {
                    this._isUse = true
                    this.missFunc()
                }
            }
            this.recoverNode()
        }
    }


    //相交圆,miss特效
    missFunc() {

        flyMoonTools.Ins.playMissSpine()
        let num = flyMoonTools.Ins.getMissNum()
        this.addScore(num)
        //清空连击
        flyMoonTools.Ins.comboNumber = 0

    }
    //同心圆prefect特效
    prefectFunc() {
        flyMoonTools.Ins.playPrefectSpine()

        let num = flyMoonTools.Ins.getPrefctNum()
        this.addScore(num)
        this.playSound()
        this.moveOutPos()
    }
    //内含圆,good特效
    goodFunc() {
        flyMoonTools.Ins.playGoodSpine()
        let num = flyMoonTools.Ins.getGoodNum()
        this.addScore(num)
        this.playSound()
        this.moveOutPos()
    }



    playSound() {
        AudioMgr.Ins.playSound('activity_gu_2');
    }

    /**点击判断逻辑 */
    checkNeedNum() {
        let baseNum = flyMoonTools.Ins.baseNum
        let curX1 = this.node.x;
        let curX2 = this.targetNode.x

        let a = Math.abs(curX1 - curX2);

        if (a <= baseNum) {
            this.prefectFunc()
        }
        else if (a <= 2 * baseNum) {
            this.goodFunc()
        }
        else {
            this.missFunc()
        }
    }

    /**得分 */
    addScore(score: number) {
        this._isUse = true
        flyMoonTools.Ins.addClickNum(score)

        let curClickIndex = flyMoonTools.Ins.curClickIndex
        //第一次被点
        if (!curClickIndex) {
            flyMoonTools.Ins.curClickIndex = this._index
            flyMoonTools.Ins.comboNumber = 1
        }
        else {
            //是否相邻
            if (this._index == (curClickIndex + 1)) {
                //相邻
                flyMoonTools.Ins.comboNumber = (1 + flyMoonTools.Ins.comboNumber)
            }
            else {
                //不相邻的话直接清空
                flyMoonTools.Ins.comboNumber = 0
            }
            flyMoonTools.Ins.curClickIndex = this._index
        }
    }




    /** 颜色1check */
    check1() {
        let need = this.isNeedCheck()

        if (this._colorType == 2 && need) {
            this.isUse = true;
            this.missFunc()
            return
        }

        //距离很接近的时候才会去判断
        if (this._colorType == 1 && need) {
            this.checkNeedNum()
        }
    }

    /**颜色2check */
    check2() {
        let need = this.isNeedCheck()

        if (this._colorType == 1 && need) {
            this.isUse = true;
            this.missFunc()
            return
        }

        if (this._colorType == 2 && need) {
            this.checkNeedNum()
        }
    }

    /**是否需要检测 */
    isNeedCheck() {
        return (!this._isUse) && (this.node.x < -40) && (this.node.parent) && this._isCanMove
    }


    /**回收节点 */
    recoverNode() {
        if (this.node.x < -294) {
            this.node.removeFromParent();
            this.setNodeOriginal()
            flyMoonTools.Ins.recoverNode(this.node)
        }
    }


    /** 节点初始化*/
    setIconType(colorType: number, index: number, icon: string) {
        this.node.setPosition(444, -191)
        this._colorType = colorType
        this._isUse = false
        this._isCanMove = true

        this.icon.source = icon

        this.speed = -200;
        this._index = index
    }


    /**节点设置为不可使用状态 */
    setNodeOriginal() {
        this._speed = 0
        this._isUse = true;
        this._isCanMove = false
    }




    protected onEnable(): void {
        this.btn_1.on(cc.Node.EventType.TOUCH_START, this.check1, this)
        this.btn_2.on(cc.Node.EventType.TOUCH_START, this.check2, this)
    }

    protected onDisable(): void {
        this.btn_1.off(cc.Node.EventType.TOUCH_START, this.check1, this)
        this.btn_2.off(cc.Node.EventType.TOUCH_START, this.check2, this)
    }






    /**将节点移动到屏幕外 */
    moveOutPos() {
        this._isCanMove = false
        let tween = undefined;
        let pos = new cc.Vec2(413, 58)
        let posMiddle = new cc.Vec2(115, 222)
        tween = cc.tween(this.node)
            .bezierTo(1, this.node.getPosition(), posMiddle, pos)
            .call(() => {
                flyMoonTools.Ins.recoverNode(this.node)
                tween = undefined
            })
            .start()
    }
}
