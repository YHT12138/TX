import { ACTIVITY_ENTRANCE, BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RichTextUtils } from "../../../core/utils/RichTextUtils";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameLabel } from "../../../extension/game/GameLabel";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { GameMgr } from "../../../core/manager/GameMgr";
import { GrayEffect } from "../../../extension/components/GrayEffect";
import { TimerManager } from "../../../core/manager/TimerManager";
import { GameButton } from "../../../extension/game/GameButton";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ActEntranceView } from "../../activity/ActEntranceView";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MapEditorView } from "../../guildFortress/mapEditor/views/MapEditorView";
import { ActivityModule } from "../../activity/ActivityModule";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";

export interface IChatTipsData {
    clickCB?: (ret: { type: number }) => void;
    clickLabAd?: (ret: { type: number }) => void;
    btnStyle?: { cancel?: { text: string, color: number }, confirm?: { text: string, color: number } };

    commonTips?: string;
    commonTips2?: string;
    costTips?: string;
    cost?: any;
    cb?: boolean;
    source?: string;
    customTips?: string;
    noOKBtn?: boolean;
    reset?: boolean;
    titleLb?: string;
    noCancelBtn?: boolean;
    adConfig?: { endTime: number, tip: string, btn_lb: string },
    /**是否只能点击按钮关闭该界面，默认否 */
    clickBtnClose?: boolean;
    /**道具显示 */
    itemshow?: boolean;
    itemdata?: any;
}

@RefClass
export class chatTips extends BasePanel {

    public lbWithImage!: GameLabel;
    public lb_tips_2!: cc.Label;
    public gp_cb!: cc.Node;
    public cb_tips!: cc.Toggle;
    public btn_cancle !: CommonButtonComponent;
    public btn_confirm !: CommonButtonComponent;
    public titleLb !: cc.Label;

    //广告配置
    private ad_node: cc.Node;
    public btn_ad !: GameButton;
    private btn_adv_label: GameLabel;
    private lb_ad2: GameLabel;
    private lb_ads: GameLabel;

    private _resourceBarComponent: ResourceBarComponent;
    private params: IChatTipsData;
    private clickCB?: Function;
    private clickLabAd?: Function;
    private needTipsToday = false;
    public static STORAGE_PREFIX = 'CommonTipsDialog';

    /**是否点击了按钮 */
    private _isClickBtn: boolean;

    public static BTN_STYLE = {
        CONFIRM: { text: "确定", color: BTN_COLOR.YELLOW },
        CANCEL: { text: "取消", color: BTN_COLOR.PURPLE },
        GOTO: { text: "前往", color: BTN_COLOR.YELLOW },
        RECHARGE: { text: "充值", color: BTN_COLOR.YELLOW },
    }

    public constructor() {
        super();
        this.skinName = 'chat/prefabs/view/chatTips'
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node): void {
        super.init(root);

        this.gp_cb = this.ResBase.getNode("gp_cb") as cc.Node;
        this.btn_cancle = this.ResBase.getComponent("btn_cancle", CommonButtonComponent) as CommonButtonComponent;
        this.btn_confirm = this.ResBase.getComponent("btn_confirm", CommonButtonComponent) as CommonButtonComponent;
        this.btn_confirm = this.ResBase.getComponent("btn_confirm", CommonButtonComponent) as CommonButtonComponent;
        this.cb_tips = this.ResBase.getComponent("cb_tips", cc.Toggle) as cc.Toggle;
        this.titleLb = this.ResBase.getComponent("titleLb", cc.Label) as cc.Label;
        this.lb_tips_2 = this.ResBase.getComponent("lb_tips_2", cc.Label) as cc.Label;
        this.ad_node = this.ResBase.getNode("btn_ad_box")
        this.btn_ad = this.ResBase.getComponent("btn_ad", GameButton) as GameButton;
        this.btn_adv_label = this.ResBase.getComponent("btn_adv_label", GameLabel);
        this.lb_ad2 = this.ResBase.getComponent("lb_ad2", GameLabel);
        this.lb_ads = this.ResBase.getComponent("lb_ads", GameLabel);
        this.lbWithImage = this.ResBase.getComponent("lbWithImage", GameLabel);

        this._resourceBarComponent = this.ResBase.getComponent<ResourceBarComponent>("resource", ResourceBarComponent);
    }

    public initRunData(args?: any): void {
        super.initRunData(args);
        this._isClickBtn = false;
        this.cb_tips.isChecked = false
    }

    public updateView(params: IChatTipsData): void {
        this.params = params;
        this.clickCB = params.clickCB;
        this.clickLabAd = params.clickLabAd;

        if (this.params.commonTips) {
            this.initForCommonTips();
        }

        if (!this.params.itemshow) {
            this._resourceBarComponent.node.active = false
        } else {
            this._resourceBarComponent.node.active = true
        }

        if (this.params.commonTips2) {
            this.lb_tips_2.node.active = true;
            this.lb_tips_2.string = this.params.commonTips2;
        } else {
            this.lb_tips_2.node.active = false;
        }

        this.updateshow();
        this._initBtnLabel();

        this.btn_confirm.node.active = this.params?.noOKBtn ? false : true;
        this.btn_cancle.node.active = this.params?.noCancelBtn ? false : true;

        this.decorateTitle();

        this.decorateAdConfig();
    }

    private _initBtnLabel(): void {
        //按钮文字及按钮颜色
        let fun = (btn: CommonButtonComponent, config: { text: string, color: number }) => {
            btn.string = i18n(config.text);
            btn.color = config.color;
        }
        fun(this.btn_cancle, this.params.btnStyle?.cancel || chatTips.BTN_STYLE.CANCEL);
        fun(this.btn_confirm, this.params.btnStyle?.confirm || chatTips.BTN_STYLE.CONFIRM);
    }

    private updateshow() {
        this._resourceBarComponent.setData({
            data: [
                [this.params.itemdata?.costtype, this.params.itemdata?.costcode, true],
            ],
        });
    }


    private initForCommonTips(): void {
        console.log("this.params.commonTips", this.params.commonTips);
        let richText = "";
        // if (Array.isArray(this.params.commonTips)) {
        //     this.params.commonTips.forEach((element) => {
        //         let size = 28;
        //         let color = "0x301e1b"
        //         if (element.style) {
        //             if (element.style.size) {
        //                 size = element.style.size;
        //             }
        //             if (element.style.textColor) {
        //                 color = element.style.textColor
        //             }
        //         }
        //         richText += RichTextUtils.getText(element.text, size, color);
        //     })
        // } else {
        richText = this.params.commonTips;
        // }
        console.log("richText", richText);
        this.lbWithImage.string = richText;
        this.decorateCB();
    }

    private decorateCB(): void {
        if (this.params.cb && this.params.source && this.params.source != "") {
            this.gp_cb.active = true
        } else {
            this.gp_cb.active = false
        }
    }

    // 修饰标题
    private decorateTitle() {
        if (null == this.params.titleLb) {
            this.titleLb.string = i18n("提 示");
            return;
        }
        this.titleLb.string = this.params.titleLb;
    }


    private _adcdschel: number = 0;
    //
    private decorateAdConfig() {

        let adConfig = this.params.adConfig
        if (adConfig) {
            this.ad_node.active = true;
            this.btn_adv_label.string = adConfig.btn_lb;
            this._adcdschel = TimeMgr.Ins.callInterval(1, this.updateADCD.bind(this));
            this.updateADCD();
            let leftTime = adConfig.endTime - TimerManager.Ins.getServerTime();
            this.btn_ad.getComponent(GrayEffect).enabled = (leftTime > 0);
            this.lb_ads.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.MonthCard);
        } else {
            this.ad_node.active = false;
            if (this._adcdschel) {
                TimeMgr.Ins.remove(this._adcdschel);
                this._adcdschel = 0;
            }
        }
    }

    private updateADCD() {
        let adConfig = this.params.adConfig
        if (adConfig) {
            let leftTime = adConfig.endTime - GameMgr.Ins.serverTime();
            if (leftTime > 0) {
                this.lb_ad2.string = `${TimerManager.Ins.getFormatBySecond3(leftTime)}后可继续观看`
            } else {
                this.lb_ad2.string = ``
            }
        }
    }

    private onClick(type: number): void {
        this._isClickBtn = true;
        this.close();
        if (this.clickCB) {
            this.clickCB({
                type: type
            });
        }
        if (this.params.cb && this.cb_tips.isChecked) {
            UserCacheMgr.Ins.saveTodayData(this.params.source, { isSkip: true })
        }
    }

    public perShow(params) {
        // let ret = true
        // if (params.directCall && params.directCall()) {
        //     params.clickCB && params.clickCB({ type: COMPONENT_ENUM.LABEL })
        //     ret = false
        // } else if (params.source && Utils.LocalStorageUtil.getTodayVaild(`${CommonTipsDialog.STORAGE_PREFIX}${params.source}`)) {
        //     if (params.clickCB) {
        //         params.clickCB({ type: COMPONENT_ENUM.LABEL })
        //         ret = false
        //     }
        // }
        // return ret
    }

    private _onCancel(): void {
        this.onClick(0);
    }

    private _onConfirm(): void {
        // if (this.needTipsToday) {
        //     Utils.LocalStorageUtil.setTodayVaild(`${CommonTipsDialog.STORAGE_PREFIX}${this.params.source}`)
        // } else {
        //     Utils.LocalStorageUtil.removeItem(`${CommonTipsDialog.STORAGE_PREFIX}${this.params.source}`)
        // }
        this.onClick(1);
    }

    private _onAdBtn(): void {
        this.onClick(3);
    }

    public close(isDestroy: boolean = false) {
        if (this.params.clickBtnClose && !this._isClickBtn) {
            return;
        }
        super.close(isDestroy);
    }

    private onAdsClick(): void {
        if (this.clickLabAd) {
            this.clickLabAd();
        }
    }

    protected addEvents(): void {
        this.btn_cancle.addListener(BtnEventType.OnTouchEnd, this._onCancel, this);
        this.btn_confirm.addListener(BtnEventType.OnTouchEnd, this._onConfirm, this);
        this.btn_ad.addListener(BtnEventType.OnTouchEnd, this._onAdBtn, this);
        this.lb_ads.node.on(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);

        if (this.params.itemdata) {

            //消耗道具的code
            let costCode = this.params.itemdata.costcode;
            BagModule.Ins.addItemListen(costCode, this.updateshow, this);
        }
    }

    protected removeEvents(): void {

        this.btn_cancle.removeListener(BtnEventType.OnTouchEnd, this._onCancel, this);
        this.btn_confirm.removeListener(BtnEventType.OnTouchEnd, this._onConfirm, this);
        this.btn_ad.removeListener(BtnEventType.OnTouchEnd, this._onAdBtn, this);
        this.lb_ads.node.off(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);
        if (this.params.itemdata) {

            //消耗道具的code
            let costCode = this.params.itemdata.costcode;
            BagModule.Ins.removeItemListen(costCode, this.updateshow, this);
        }
    }
}