import { ACTIVITY_ENTRANCE, BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { CommonButtonComponent } from "../component/CommonButtonComponent";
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
import { GameRichText } from "../../../extension/game/GameRichText";

export interface ICommonTipsDialogData {
    clickCB?: (ret: { type: number }) => void;
    clickLabAd?: (ret: { type: number }) => void;
    btnStyle?: { cancel?: { text: string, color: number }, confirm?: { text: string, color: number } };

    commonTips?: { text: string, style?: { size: number, textColor: any } }[] | string;
    commonTips2?: string;
    costTips?: string;
    cost?: any;
    cb?: boolean;
    source?: string;
    noOKBtn?: boolean;
    customTips?: string;
    reset?: boolean;
    titleLb?: string;
    noCancelBtn?: boolean;
    adConfig?: { endTime: number, tip: string, btn_lb: string },
    /**是否只能点击按钮关闭该界面，默认否 */
    clickBtnClose?: boolean;
}

@RefClass
export class CommonTipsDialog extends BasePanel {

    public lbWithImage!: GameRichText;
    public lb_tips_2!: cc.Label;
    public gp_cb!: cc.Node;
    public cb_tips!: cc.Toggle;
    public btn_cancle !: CommonButtonComponent;
    public btn_confirm !: CommonButtonComponent;
    public titleLb !: cc.Label;
    private _btn_close: GameButton;

    //广告配置
    private ad_node: cc.Node;
    public btn_ad !: GameButton;
    private btn_adv_label: GameLabel;
    private lb_ad2: GameLabel;
    private lb_ads: GameLabel;

    private params: ICommonTipsDialogData;
    private clickCB?: Function;
    private clickLabAd?: Function;
    private needTipsToday = false;
    public static STORAGE_PREFIX = 'CommonTipsDialog';

    /**是否点击了按钮 */
    private _isClickBtn: boolean;

    public static BTN_STYLE = {
        CONFIRM: { text: "确定", color: BTN_COLOR.YELLOW },
        CANCEL: { text: "取消", color: BTN_COLOR.RED },
        GOTO: { text: "前往", color: BTN_COLOR.YELLOW },
        RECHARGE: { text: "充值", color: BTN_COLOR.YELLOW },
    }

    public constructor() {
        super();
        this.skinName = ResPathUtils.getPrefabPath("view/common/CommonTipsDialogSkin");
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
        this.cb_tips = this.ResBase.getComponent("cb_tips", cc.Toggle) as cc.Toggle;
        this.titleLb = this.ResBase.getComponent("titleLb", cc.Label) as cc.Label;
        this.lb_tips_2 = this.ResBase.getComponent("lb_tips_2", cc.Label) as cc.Label;
        this.ad_node = this.ResBase.getNode("btn_ad_box")
        this.btn_ad = this.ResBase.getComponent("btn_ad", GameButton) as GameButton;
        this.btn_adv_label = this.ResBase.getComponent("btn_adv_label", GameLabel);
        this.lb_ad2 = this.ResBase.getComponent("lb_ad2", GameLabel);
        this.lb_ads = this.ResBase.getComponent("lb_ads", GameLabel);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);

        this.lbWithImage = this.ResBase.getComponent("lbWithImage", GameRichText) as GameRichText;
    }

    public initRunData(args?: any): void {
        super.initRunData(args);
        this._isClickBtn = false;
        this.cb_tips.isChecked = false
    }

    public updateView(params: ICommonTipsDialogData): void {
        this.params = params;
        this.clickCB = params.clickCB;
        this.clickLabAd = params.clickLabAd;

        if (this.params.commonTips) {
            this.initForCommonTips();
        } else {
            this.initForCost();
        }

        if (this.params.commonTips2) {
            this.lb_tips_2.node.active = true;
            this.lb_tips_2.string = this.params.commonTips2;
        } else {
            this.lb_tips_2.node.active = false;
        }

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
        fun(this.btn_cancle, this.params.btnStyle?.cancel || CommonTipsDialog.BTN_STYLE.CANCEL);
        fun(this.btn_confirm, this.params.btnStyle?.confirm || CommonTipsDialog.BTN_STYLE.CONFIRM);
    }


    private initForCommonTips(): void {
        let richText = "";
        if (Array.isArray(this.params.commonTips)) {
            this.params.commonTips.forEach((element) => {
                let size = 28;
                let color = "0x301e1b"
                if (element.style) {
                    if (element.style.size) {
                        size = element.style.size;
                    }
                    if (element.style.textColor) {
                        color = element.style.textColor
                    }
                }
                richText += i18n(RichTextUtils.getText(element.text, size, color));
            })
        } else {
            richText = i18n(this.params.commonTips);
        }
        this.lbWithImage.string = richText;
        this.decorateCB();
    }

    private initForCost(): void {
        let cost = typeof this.params.cost == "string" ? JSON.parse(this.params.cost)[0] : this.params.cost[0];
        let richText = "";
        let size = 28;
        let color = new cc.Color(0x30, 0x1e, 0x1b, 0xff);
        if (cost) {
            let costConfig = GeneralConfig.getEntityConfigByCode(cost[0], cost[1]);
            if (costConfig.icon && costConfig.icon != "") {
                if (this.params.customTips) {
                    richText += RichTextUtils.getText(this.params.customTips, size, color);
                } else {
                    richText += RichTextUtils.getText(this.params.reset ? i18n`是否花费` : i18n`确定消耗`, size, color);
                }
                richText += RichTextUtils.getImage(ResPathUtils.getShuzhiPath(costConfig.icon), "center", 50, 50);
                richText += RichTextUtils.getText(`x${cost[2]}`, size, new cc.Color(0xd3, 0x83, 0x2e, 0xff));
                if (this.params.costTips) {
                    richText += RichTextUtils.getText(i18n(this.params.costTips), size, color);
                } else {
                    richText += RichTextUtils.getText(i18n("，兑换一次挑战次数？"), size, color);
                }
            }
        } else {
            if (this.params.reset) {
                richText += RichTextUtils.getText(i18n(this.params.costTips), size, color);
            } else {
                richText += RichTextUtils.getText(i18n`确定${i18n(this.params.costTips)}`, size, color);
            }
        }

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
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
    }

    protected removeEvents(): void {
        if (this._adcdschel) {
            TimeMgr.Ins.remove(this._adcdschel);
            this._adcdschel = 0;
        }
        this.btn_cancle.removeListener(BtnEventType.OnTouchEnd, this._onCancel, this);
        this.btn_confirm.removeListener(BtnEventType.OnTouchEnd, this._onConfirm, this);
        this.btn_ad.removeListener(BtnEventType.OnTouchEnd, this._onAdBtn, this);
        this.lb_ads.node.off(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
    }
}