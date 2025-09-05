/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-02-23 11:45:53
 * @LastEditors: yf
 * @LastEditTime: 2023-02-27 15:50:29
 */

import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { RechargeModule } from "../RechargeMoudle";
import { RechargeModuleEventType } from "../types/RechargeModuleEventType";

@RefClass
export class QrcodePanel extends BasePanel {
    private _img_qrCode: GameSprite;

    private _orderId = ""
    public constructor() {
        super()
        this.skinName = `recharge/prefabs/QrcodePanel`
    }

    protected init(root: cc.Node): void {
        super.init(root)
        this._img_qrCode = this.ResBase.getComponent("img_qrCode", GameSprite);
        let canvasSize = cc.view.getCanvasSize();
        let scale = canvasSize.width * 0.6 / this.root.width
        this.root.scaleX = this.root.scaleY = scale
    }


    public initRunData(args?: any): void {
        if (args) {
            this._img_qrCode.source = args.qrCode
            this._orderId = args.orderId
        }
    }

    protected addEvents(): void {
        RechargeModule.Ins.addListener(RechargeModuleEventType.PushRechargeSuccessPPush, this._onBuyDone, this)
    }

    protected removeEvents(): void {
        RechargeModule.Ins.removeListener(RechargeModuleEventType.PushRechargeSuccessPPush, this._onBuyDone, this)
    }


    private _onBuyDone(source: RechargeModule, args: any[]) {
        let orderId = args && args[0] || ""
        if (orderId && orderId == this._orderId) {
            this.close()
        }
    }
}
