import { SDKMgr } from "../../core/utils/SDKMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { RechargeMgr } from "./RechargeMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { GameSprite } from "../../extension/game/GameSprite";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameHttp } from "../../core/http/GameHttp";
import { HostType } from "../../AgentConfig";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { PlayerModule } from "../player/PlayerModule";
import { RechargeModule } from "./RechargeMoudle";
import { Agent } from "http";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../core/utils/LanguageUtils";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { PerformType } from "../../core/constant/ClientEnum";

@RefClass
export class ThirdRechargePanel extends BasePanel {

    sdkNode: cc.Node
    webNode: cc.Node
    moneyLabel: GameLabel;
    closeBtn:CommonButtonComponent;
    public constructor() {
        super();
        this.skinName = "recharge/prefabs/ThirdRechargePanel"
        this.isClickMaskerToClose = false
    }

    public init(root: cc.Node) {
        super.init(root);
        this.sdkNode = this.ResBase.getNode("item_sdk");
        this.webNode = this.ResBase.getNode("item_web");
        this.moneyLabel = this.ResBase.getComponent("img_money_num", GameLabel);
        this.closeBtn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
        // 官方支付开关
        this.sdkNode.active = !SDKMgr.Ins.getPerformConfig(PerformType.CloseOfficialPay, false)

        if (cc.sys.os == cc.sys.OS_IOS) {
            this.sdkNode.getChildByName("Label").getComponent(GameLabel).string = "Apple Pay";
            this.sdkNode.getChildByName("icon").getComponent(GameSprite).source = "recharge/ui/apple_logo.png";
        }

    }

    public initRunData(params: any) {
        let purchaseInfo = RechargeModule.Ins.purchaseInfo;
        this.moneyLabel.string = LanguageUtils.getInstance().getPriceTextByLan(purchaseInfo.itemPrice);
    }

    protected addEvents(): void {
        this.sdkNode.on(cc.Node.EventType.TOUCH_END, this.onSdkPay, this);
        this.webNode.on(cc.Node.EventType.TOUCH_END, this.onWebPay, this);
        this.closeBtn.addListener(BtnEventType.OnTouchEnd, this.close, this);
    }

    protected removeEvents(): void {
        this.sdkNode.off(cc.Node.EventType.TOUCH_END, this.onSdkPay, this);
        this.webNode.off(cc.Node.EventType.TOUCH_END, this.onWebPay, this);
        this.closeBtn.removeListener(BtnEventType.OnTouchEnd, this.close, this);
    }


    private onSdkPay() {
        RechargeMgr.Ins.sdkPurchase();
    }

    private onWebPay() {
        // 拉取第三方支付地址
        let purchaseInfo = RechargeModule.Ins.purchaseInfo;

        let args = new Dictionary<string, string>();
        args.setValue("action", "getPayUrl");
        args.setValue("userId", AgentMgr.Ins.account)
        args.setValue("goodsId", purchaseInfo.itemSDKId)
        args.setValue("cpOrderNo", purchaseInfo.orderID)
        args.setValue("orderSubject", purchaseInfo.itemName)
        args.setValue("roleName", PlayerModule.Ins.playerInfo.name)
        args.setValue("serverName", purchaseInfo.serverName)
        args.setValue("ext", SDKMgr.Ins.sdkInitExt)

        GameHttp.get(HostType.Center, args, (error: any, jsStr: string) => {
            if (!error) {
                let data = JSON.parse(jsStr);
                if (data.code != 0) {
                    PopMgr.Ins.show(`获取充值地址错误`)
                    return;
                }
                cc.sys.openURL(data.data.payUrl)
                this.close();
            }
        }, true)
    }


    public close(isDestroy?: boolean): void {
        super.close(isDestroy);
    }

}