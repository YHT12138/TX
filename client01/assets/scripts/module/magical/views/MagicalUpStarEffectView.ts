/*
 * @Author: yg
 * @Date: 2022/08/25
 * @Description: 武器升星特效界面
 */

import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../extension/game/GameSpine";

export interface IMagicalUpStarEffectViewData {
    endCb: () => any;
}

@RefClass
export class MagicalUpStarEffectView extends BaseView {
    private _upStarEffect: GameSpine;

    public constructor() {
        super();
        this.skinName = "magical/prefabs/magicalUpStarEffectView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._upStarEffect = this.ResBase.getComponent("upStarEffect", GameSpine);
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: IMagicalUpStarEffectViewData): void {
        super.updateView(arg);

        this._upStarEffect.setCompleteListener(() => {
            arg.endCb();
            this.close();
        })
        // 预制第二次实例化时需要延后一帧才有动画数据，具体原因待查
        this._upStarEffect.scheduleOnce(() => {
            this._upStarEffect.play('ui_shengxing', false, true);
        })
    }
}