import { ActivityImgLO } from "../../../config/ActivityImgLO";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { MathLabel } from "../../../extension/game/MathLabel";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { ActivityConfig } from "../ActivityConfig";

@RefClass
export class ActView123UpLevelView extends BasePanel {
    private _spine: GameSpine;
    private _num: MathLabel;
    private _tips: GameLabel;
    private _timer: NodeJS.Timeout = undefined

    private _tween: cc.Tween

    public constructor() {
        super()
        this.skinName = 'activity/prefabs/views/ActView123UpLevelView'
    }

    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._spine = this.ResBase.getComponent("spine", GameSpine);
        this._num = this.ResBase.getComponent("num", MathLabel);
        this._tips = this.ResBase.getComponent("tips", GameLabel);
    }

    initRunData(args) {
        super.initRunData(args)

        this._num.value = 0
        this._spine.node.active = true
        this._num.node.active = true
        this.stopAni()
        this._spine.play('ui_shengjila', false, true)

        // this._tween = cc.tween(this._num.node)
        //     .to(0.05, { scaleY: -1 })
        //     .to(0.05, { scaleY: 1 })
        //     .union()
        //     .repeat(3)
        //     .start()

        let code = args[2];
        let config = ActivityConfig.Ins.getActivityImg(code);
        this._tips.string = `${config?.des_title ? JSON.parse(config.des_title)[0] : '历练战令'}等级达到`;
        
        this._tween = cc.tween(this._num);
        this._tween.delay(0.1);
        this._tween.to(0.2, { tempValue: args[0] }, EaseUtils.GetEaseData(EaseType.OutCirc))
            .start()


        this._timer = setTimeout(() => {
            this._num.node.active = false
            this._spine.node.active = false
            this.close()
        }, 990)


    }

    stopAni() {
        if (this._timer) {
            clearTimeout(this._timer);
            this._timer = undefined
        }

        if (this._tween) {
            this._tween.stop();
            this._tween = undefined
        }
    }

    addEvents() {
        super.addEvents()
    }

    removeEvents() {
        super.removeEvents()
        this.stopAni()
    }
}