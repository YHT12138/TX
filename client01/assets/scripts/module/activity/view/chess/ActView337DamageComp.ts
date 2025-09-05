import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";

export interface ActView337DamageCompdata {
    posy?: number,
    posX?: number
    fontColor?: string,
    fontSize?: number,
    //自定义文案
    desc?: string

}



@RefClass
export default class ActView337DamageComp implements IPoolInstance {

    private label: cc.Label = undefined
    public node: cc.Node = undefined
    private sprite: GameSprite = undefined
    private layout: cc.Layout = undefined

    init(node: cc.Node) {
        if (!node) {
            return
        }
        this.label = node.children[1].getComponent(cc.Label)
        this.sprite = node.children[0].getComponent(GameSprite)
        this.layout = node.getComponent(cc.Layout)
        this.node = node
    }

    private _tween: cc.Tween = undefined;
    /**
     * 
     * @param range 范围，范围不同，颜色不同
     * @param damage 伤害数值
     * @param parent 父节点
     * @param args 自定义参数
     * @returns 
     */
    public setNum(range: number, damage: number, parent: cc.Node, args?: ActView337DamageCompdata) {
        this.stopTween()

        if (!this.node) {
            return
        }
        this.node.active = true
        if (this.node.parent) {
            this.node.removeFromParent()
        }
        if (parent) {
            this.node.parent = parent
            this.node.y = args?.posy ?? 280;
            this.node.x = args?.posX ?? 0;
        }

        this.label.fontSize = args?.fontSize ?? 50

        let useColor = (new cc.Color()).fromHEX('#fbf2af');



        //颜色不一样
        if (range >= 4) {
            useColor = (new cc.Color()).fromHEX('#ff6846')
            this.sprite.node.active = true
            this.sprite.source = 'battle/dynamic/msg_icon/pz_img_baoji'
            this.node.scale = 1.5
        }
        else {
            this.sprite.node.active = false
            this.node.scale = 1
        }

        if (args && args.fontColor) {
            useColor = (new cc.Color()).fromHEX(args.fontColor);
        }

        this.label.node.color = useColor;

        this.layout.updateLayout();
        if (args?.desc && args.desc != '') {
            this.label.string = args?.desc;
        }
        else {
            this.label.string = String(damage);
        }

        this._tween = cc.tween(this.node)
            .by(0.5, { y: 50 })
            .call(() => {
                this.node.active = false
                this.stopTween()
                PoolMgr.Ins.recover(this)
            })
            .start()
    }

    stopTween() {
        if (this._tween) {
            this._tween.stop()
            this._tween = undefined
        }
    }

    onDisable() {
        this.stopTween();
        this.node.active = false;
    }

    impl() {

    }

    recover() {
        this.node.active = false
        this.node.removeFromParent()
        this.stopTween()
    }

}
