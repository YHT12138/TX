import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { ListView } from "../../../component/ui/list/ListView";
import { VipLO } from "../../../config/VipLO";
import { VipUpgradeLO } from "../../../config/VipUpgradeLO";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { IPrivilegeItemData } from "../../recharge/component/PrivilegeItem";
import { VipPage } from "../../recharge/component/VipPage";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { PlayerVipVO } from "../../recharge/vos/PlayerVipVO";
import { ActEntranceBgColor } from "../ActEntranceView";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

/*
 * @Descripttion:  特权
 * @version: 
 * @Author: yf
 * @Date: 2021-09-16 10:53:13
 * @LastEditors: yf
 * @LastEditTime: 2021-09-24 14:11:32
 */
@RefClass
export class ActView94 extends ActivityBaseView {
    //ui
    public pb_vipExp!: cc.ProgressBar;
    public lb_vipitem_current!: GameSprite;
    public gp_tips!: cc.Node;
    public blb_num!: cc.Label;
    public vip_value !: cc.Label;
    public lb_1: cc.Label;
    public lb_2: cc.Label;
    public lb_curVip!: cc.Label;
    public scroll: cc.ScrollView;

    public scl_vip!: ListView;
    public top_bg_vip: GameSprite;

    public vip_page: VipPage;
    public btn_goRecharge: GameButton;

    //proxy
    private rechargeProxy!: RechargeModule;
    public vipInfo: PlayerVipVO;
    public curItemIndex: number

    private _itemHeight: number = 86;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView94"
        this.curItemIndex = -1;
        this.code = 94
    }

    public init(root: cc.Node) {
        super.init(root);

        this.pb_vipExp = this.ResBase.getComponent("gp_bg", cc.ProgressBar);
        this.lb_vipitem_current = this.ResBase.getComponent("lb_vipitem_current", GameSprite);
        this.lb_curVip = this.ResBase.getComponent("lb_curVip", cc.Label);
        this.gp_tips = this.ResBase.getNode("gp_tips") as cc.Node;
        this.blb_num = this.ResBase.getComponent("blb_num", cc.Label);
        this.vip_value = this.ResBase.getComponent("vip_value", cc.Label);
        this.scl_vip = this.ResBase.getComponent("scl_vip", ListView);
        this.vip_page = this.ResBase.getComponent("RechargeView_VipPage", VipPage);
        this.lb_1 = this.ResBase.getComponent("lb_1", cc.Label);
        this.lb_2 = this.ResBase.getComponent("lb_2", cc.Label);
        this.scroll = this.ResBase.getComponent("scroll", cc.ScrollView);
        this.btn_goRecharge = this.ResBase.getComponent("btn_goRecharge", GameButton);
        this.rechargeProxy = RechargeModule.Ins;
        this.vipInfo = PlayerModule.Ins.playerVip;
        this.curItemIndex = -1;
        this.top_bg_vip = this.ResBase.getComponent("top_bg_vip", GameSprite);

        this._itemHeight = this.ResBase.getNode("item").height;

    }

    public initRunData(args?: any): void {
        this.vipInfo = PlayerModule.Ins.playerVip;
        this.updateBaseInfo()
        this.updateList(args != undefined);
    }

    public updateView(params?: any): void {
        super.updateView(params);
        this.decorateTitleImg(this.top_bg_vip);

    }

    public addEvents() {

        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        PlayerModule.Ins.addListener(PlayerModuleEventType.VipExpUpdate, this._updateVip, this)
        this.scl_vip.node.on(ListEvent.ListItemTouched, this.onSorterItemTap, this)
        PlayerModule.Ins.addListener(PlayerModuleEventType.VipExpUpdate, this.updateBaseInfo, this)
        // this.cu_pageScroller.node.on("scroll-ended", this._onPageViewScrollEnded, this)
        this.btn_goRecharge.addListener(BtnEventType.OnTouchTap, this.goRecharge, this);

        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, ActEntranceBgColor.LightBrown)
    }

    public removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        // this.cu_pageScroller.node.off("scroll-ended", this._onPageViewScrollEnded, this)
        this.scl_vip.node.off(ListEvent.ListItemTouched, this.onSorterItemTap, this)
        PlayerModule.Ins.removeListener(PlayerModuleEventType.VipExpUpdate, this._updateVip, this)
        PlayerModule.Ins.removeListener(PlayerModuleEventType.VipExpUpdate, this.updateBaseInfo, this)
        this.btn_goRecharge.removeListener(BtnEventType.OnTouchTap, this.goRecharge, this);
    }

    private onSorterItemTap(index: number, selected: boolean) {
        if (selected) {
            this.curItemIndex = index;
            this.updateVip(index)
        }
    }


    // 基本信息
    public updateBaseInfo() {

        let vipConfig = VipUpgradeLO.get(this.vipInfo.vipLevel + 1)
        this.lb_vipitem_current.source = `activity/ui/94/ui/viptq_img_vip_${this.vipInfo.vipLevel}.png`//this.vipInfo.vipLevel.toString();

        if (!vipConfig) {
            //满级
            vipConfig = VipUpgradeLO.get(this.vipInfo.vipLevel)
            this.gp_tips.active = false
            this.pb_vipExp.progress = 1;
            this.lb_1.string = i18n("已满级")
            this.lb_2.string = ""
            this.vip_value.string = `${this.vipInfo.exp}/${this.vipInfo.exp}`
            this.lb_curVip.string = ""
            this.blb_num.string = ""
        } else {
            this.gp_tips.active = true
            this.pb_vipExp.progress = this.vipInfo.exp / vipConfig.exp;
            this.vip_value.string = `${this.vipInfo.exp}/${vipConfig.exp}`
            let left = Math.ceil((vipConfig.exp - this.vipInfo.exp));

            this.lb_1.string = i18n`升级到`
            this.lb_curVip.string = `VIP${this.vipInfo.vipLevel + 1}`
            this.lb_2.string = i18n("还需")
            this.blb_num.string = i18n`${left}经验`
        }

        if (SDKMgr.Ins.globalIAPSuffix != i18n("元")) {
            this.gp_tips.active = false
        }

    }


    private updateList(algin: boolean = false) {
        let listData: IPrivilegeItemData[] = [];
        let curLevel = PlayerModule.Ins.playerVip.vipLevel;
        if (this.curItemIndex < 0) {
            this.curItemIndex = curLevel;
        }
        let vipGiftGot = PlayerModule.Ins.playerVip.vipGiftGot;
        if (algin) {

            let firtCanBuy = -1;
            let totalNum = VipLO.store.length - 1;
            for (let i = 0; i < totalNum && i <= curLevel + 3; i++) {
                if (firtCanBuy < 0 && !vipGiftGot[i]) {
                    firtCanBuy = i;
                }
                let data = {
                    level: i,
                    curLevel: curLevel,
                    isSelect: i == firtCanBuy,
                    buyInfo: vipGiftGot[i],
                };
                listData.push(data);
            }

            if (firtCanBuy < 0) {
                listData[curLevel].isSelect = true;
                firtCanBuy = curLevel;
            }

            let p = 0;

            this.scl_vip.dataProvider = listData;
            this.scl_vip.getComponent(cc.Widget).updateAlignment()
            let scorll = this.scl_vip.getComponent(cc.ScrollView);
            let k = scorll.node.height / this._itemHeight;

            if (firtCanBuy >= totalNum - k) {
                p = 0;
            } else {
                p = (totalNum - firtCanBuy - k) / (totalNum - k);
            }

            setTimeout(() => {
                scorll.scrollToPercentVertical(p, 1);
                this.updateVip(firtCanBuy)
            }, 100)
        } else {

            let firtCanBuy = this.curItemIndex;
            let totalNum = VipLO.store.length - 1;
            for (let i = 0; i < totalNum && i <= curLevel + 3; i++) {
                let data = {
                    level: i,
                    curLevel: curLevel,
                    isSelect: i == firtCanBuy,
                    buyInfo: vipGiftGot[i],
                };
                listData.push(data);
            }

            this.scl_vip.reSetDataProvider = listData;
            this.updateVip(firtCanBuy)
        }


    }

    // 特权界面
    public updateVip(firtCanBuy: number) {
        this.vip_page.data = {
            level: firtCanBuy,
        }
        setTimeout(() => {
            this.scroll.scrollToTop();
        }, 100)
    }

    private goRecharge() {
        RechargeMgr.Ins.openRechargeView();
    }


    private _updateVip() {
        console.log("刷新vip数据0")
        this.initRunData();
    }

}