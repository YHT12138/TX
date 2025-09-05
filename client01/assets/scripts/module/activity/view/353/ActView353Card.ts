import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { IEntityData } from "../../../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;


export interface ActView353CardData {
    /**序号 */
    key: number,
    /**是否是隐藏状态，是代表未翻开 */
    isBlack: boolean,
    /**点击回调函数 */
    cb(info: ActView353CardData): void,
    /**类型不同卡片颜色不同 */
    type: number,
    /**道具 */
    itemData?: IEntityData,
    /**是否最高等级 */
    isHeight: boolean
    /**积分 */
    score: number
}


@ccclass
export class ActView353Card extends BaseComponent {

    @property(cc.Label)
    lbText: cc.Label = null


    @property(cc.Node)
    textBg: cc.Node = null

    @property(GameSprite)
    bg_use: GameSprite = null

    @property(GameSprite)
    blankNode: GameSprite = null

    @property(BaseItem)
    item_base: BaseItem = null


    @property(GameSpine)
    sp1: GameSpine = null

    @property(GameSpine)
    sp2: GameSpine = null



    private _data: ActView353CardData = null;
    private _tween: cc.Tween<cc.Node> = null

    private _isTweenIng: boolean = false

    get isTweenIng() {
        return this._isTweenIng
    }

    get data() {
        return this._data
    }
    set data(val: ActView353CardData) {
        this._data = val
        //只显示和隐藏节点，不做移动
        this.lbText.string = `积分+${val.score}`
        if (val.itemData) {
            this.item_base.data = val.itemData;
        }
        else {
            this.item_base.node.active = false
        }
        if (val.type == 1) {
            if (val.isBlack) {
                this.bg_use.source = 'activity/ui/353/auto/drqd_img_huapai'
            }
            else {
                this.bg_use.source = 'activity/ui/353/auto/drqd_img_huapai'
            }
            this.blankNode.source = 'activity/ui/353/auto/drqd_img_hua'
        }
        else {

            if (val.isBlack) {
                this.bg_use.source = 'activity/ui/353/auto/drqd_img_zhupai'
            }
            else {
                this.bg_use.source = 'activity/ui/353/auto/drqd_img_zhupai'
            }

            this.blankNode.source = 'activity/ui/353/auto/drqd_img_zhu'

        }

        if (val.isBlack) {
            this._hideData()
        }
        else {
            this._showData()
        }
    }






    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.clickFun, this)
        this._isTweenIng = false
    }

    protected onDisable(): void {
        this.stopTween()
        this.node.off(cc.Node.EventType.TOUCH_END, this.clickFun, this)
        this._isTweenIng = false
        this.sp1.node.opacity = 0
        this.sp2.node.opacity = 0
    }


    private clickFun() {
        if (this._isTweenIng) return

        this._data.cb(this._data)
    }


    public flipCard(cb: Function, time: number = 0.2) {
        this._isTweenIng = true
        this.stopTween();
        this._tween = cc.tween(this.node)
            .to(time, { scaleX: 0 })
            .call(() => {
                this._showData()
            })
            .to(time, { scaleX: 1 })
            .call(() => {
                this._isTweenIng = false
                this._data.isBlack = false
                cb && cb()
            })
            .start()
    }

    //展示数据
    private _showData() {
        this.lbText.node.opacity = 255
        this.textBg.opacity = 255
        this.item_base.node.active = true
        this.blankNode.node.opacity = 0
        if (this._data.isHeight) {
            if (this.data.type == 1) {
                this.sp1.source = 'activity/ui/353/spine/ui_fanpai_fen_03'
                this.sp2.source = 'activity/ui/353/spine/ui_fanpai_fen_04'
                this.sp1.play('ui_fanpai_fen_03', true, true)
                this.sp2.play('ui_fanpai_fen_04', true, true)
            }
            else {
                this.sp1.source = 'activity/ui/353/spine/ui_fanpai_lv_03'
                this.sp2.source = 'activity/ui/353/spine/ui_fanpai_lv_04'
                this.sp1.play('ui_fanpai_lv_03', true, true)
                this.sp2.play('ui_fanpai_lv_04', true, true)
            }


            this.sp1.node.x = - 4
            this.sp1.node.y = 0
            this.sp2.node.x = - 4
            this.sp2.node.y = 0

            this.sp1.node.opacity = 255
            this.sp2.node.opacity = 255
        }
        else {
            this.sp1.node.opacity = 0
            this.sp2.node.opacity = 0
        }
    }


    private _hideData() {
        this.lbText.node.opacity = 0
        this.textBg.opacity = 0
        this.item_base.node.active = false
        this.blankNode.node.opacity = 255
        this.sp1.node.opacity = 0
        this.sp2.node.opacity = 0

    }

    /**需要传入最新数据 */
    public movefun(data: ActView353CardData) {
        if (this._isTweenIng) return
        let time = 0.4
        let ori = this.node.position;
        this.stopTween()
        this._isTweenIng = true
        this._tween = cc.tween(this.node)
            .delay(0.1)
            .to(time, { x: 0, y: - 72 - 50 })
            .call(() => {
                this.data = data
            })
            .delay(0.2)
            .to(time, { x: ori.x, y: ori.y })
            .call(() => {
                this._isTweenIng = false
            })
            .start()
    }

    private stopTween() {
        if (this._tween) {
            this._tween.stop();
            this._tween = null
        }
        this.node.scaleX = 1
    }



}
