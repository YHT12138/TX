import { ListView } from "../../component/ui/list/ListView";
import { VipUpgradeLO } from "../../config/VipUpgradeLO";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { PlayerModule } from "../player/PlayerModule";
import { RechargeModule } from "./RechargeMoudle";
import { RechargeModuleEventType } from "./types/RechargeModuleEventType";
import { PlayerVipVO } from "./vos/PlayerVipVO";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { RechargeMgr } from "./RechargeMgr";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { GameButton } from "../../extension/game/GameButton";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { IRechargeItemData, RechargeItem } from "./component/RechargeItem";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { TimerManager } from "../../core/manager/TimerManager";
import { ActivityModule } from "../activity/ActivityModule";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { GameRichText } from "../../extension/game/GameRichText";
import { GameSprite } from "../../extension/game/GameSprite";
import { PerformType } from "../../core/constant/ClientEnum";

/**
 * 精灵
 */
@RefClass
export class RechargeView extends BasePanel {

    //ui
    public pb_vipExp!: cc.ProgressBar;
    public lb_vipitem_current!: GameSprite;
    public btn_oppr!: CommonButtonComponent;
    public gp_tips!: cc.Node;
    public vip_value !: cc.Label;
    public lb_title !: cc.Label;
    public lb_2 !: cc.Label;

    public lb_3 !: cc.Label;
    public lb_1: GameRichText;
    public gp_recharge!: cc.Node;
    public scl_recharge!: ListView;
    public list_recharge!: ListView;
    public _rechargeList: ScrollerListComponent<IRechargeItemData>;
    public btn_close: GameButton;
    private _tabbar: TabBarComponent;

    public gp_1: cc.Node;
    public gp_2: cc.Node;

    private rechargeProxy!: RechargeModule;

    private _curIndex = -1;

    public vipInfo: PlayerVipVO;

    //proxy

    public constructor() {
        super();
        this.skinName = "recharge/prefabs/RechargeSkin"
    }

    public init(root: cc.Node) {
        super.init(root);

        this.pb_vipExp = this.ResBase.getComponent("pb_vipExp", cc.ProgressBar) as cc.ProgressBar;
        this.lb_vipitem_current = this.ResBase.getComponent("lb_vipitem_current", GameSprite) as GameSprite;
        this.btn_oppr = this.ResBase.getComponent("btn_oppr", CommonButtonComponent) as CommonButtonComponent;
        this.gp_tips = this.ResBase.getNode("gp_tips") as cc.Node;
        this.lb_title = this.ResBase.getComponent("lb_title", cc.Label);
        this.vip_value = this.ResBase.getComponent("vip_value", cc.Label) as cc.Label;
        this.gp_recharge = this.ResBase.getNode("gp_recharge") as cc.Node;
        // this.scl_recharge = this.ResBase.getComponent("scl_recharge", ListView) as ListView;
        this._rechargeList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._rechargeList.setItemComponent(RechargeItem);
        this.lb_1 = this.ResBase.getComponent("lb_1", GameRichText);
        this.lb_2 = this.ResBase.getComponent("lb_2", cc.Label);
        this.lb_3 = this.ResBase.getComponent("lb_3", cc.Label);

        this.btn_close = this.ResBase.getComponent("img_close", GameButton);

        this.rechargeProxy = RechargeModule.Ins;
        this.vipInfo = PlayerModule.Ins.playerVip;

        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);

        this.btn_oppr.string = i18n("VIP特权")
    }

    public initRunData(params: any) {
        RechargeMgr.Ins.getGoodList();
        if (params) {
            this.updateTab();
            this.upadteViewByIndex(params.index)
            this._tabbar.setIndex(this._curIndex)
        }
    }

    private updateTab() {
        this.initTabbar();
        if (RechargeModule.Ins.isRechargeVouchersOpen()) {
            this._tabbar.node.parent.active = true;
        } else {
            this._tabbar.node.parent.active = false;
        }

        this.gp_1 = this.ResBase.getNode("gp_1");
        this.gp_2 = this.ResBase.getNode("gp_2");

        this.gp_1.active = this._curIndex == 0;
        this.gp_2.active = this._curIndex == 1;
    }

    private rechConfig = [
        { moduleID: 1010, name: "勾玉市场" },
        //{ moduleID: 1012, name: "彩玉市场" },
    ]
    private initTabbar() {
        let data: ITabBarItemData[] = [];
        for (let i = 0; i < this.rechConfig.length; i++) {
            let config = this.rechConfig[i];
            data.push({ index: i, text: config.name, backgroundSelected: "recharge/ui/cz_img_yeqian1", background: "recharge/ui/cz_img_yeqian2" });
        }
        this._tabbar.setData(data);
    }

    private _updateTab(index: number, data?: ITabBarItemData) {
        if (this._curIndex != index && index < this.rechConfig.length) {
            this._curIndex = index;
            this.upadteViewByIndex(this._curIndex)
        }
    }

    private upadteViewByIndex(flag: number) {
        this._curIndex = flag
        if (flag == 0) {
            this.updateBaseInfo();
        } else {
            this.updateBaseInfo2();
        }
        let config = this.rechConfig[this._curIndex];
        this.lb_title.string = i18n(config.name)
        this.gp_1.active = flag == 0;
        this.gp_2.active = flag == 1;
        this.updateRecharge();
    }

    protected addEvents() {
        if (ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.VipPrivilege)) {
            this.btn_oppr.node.active = true
            this.btn_oppr.addListener(BtnEventType.OnTouchTap, this._onopt, this);
        } else {
            this.btn_oppr.node.active = false
        }

        //审核服配置 VIP特权
        if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            this.btn_oppr.node.active = false;
        }
        RechargeModule.Ins.addListener(RechargeModuleEventType.GoodListUpdated, this.updateRecharge, this)
        PlayerModule.Ins.addListener(PlayerModuleEventType.VipExpUpdate, this.updateBaseInfo, this)
        RechargeModule.Ins.addListener(RechargeModuleEventType.RechargeActivityChanged, this.updateTab, this)
        this.btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._tabbar.onItemSelectCallback = this._updateTab.bind(this);
    }

    protected removeEvents() {
        if (ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.VipPrivilege)) {
            this.btn_oppr.removeListener(BtnEventType.OnTouchTap, this._onopt, this);
        }
        this.btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._tabbar.onItemSelectCallback = undefined;
        RechargeModule.Ins.removeListener(RechargeModuleEventType.GoodListUpdated, this.updateRecharge, this);
        PlayerModule.Ins.removeListener(PlayerModuleEventType.VipExpUpdate, this.updateBaseInfo, this)
        RechargeModule.Ins.removeListener(RechargeModuleEventType.RechargeActivityChanged, this.updateTab, this)
    }

    // 基本信息
    public updateBaseInfo() {

        let vipConfig = VipUpgradeLO.get(this.vipInfo.vipLevel + 1)
        this.lb_vipitem_current.source = `activity/ui/94/ui/viptq_img_vip_${this.vipInfo.vipLevel}.png`//this.vipInfo.vipLevel.toString();

        if (!vipConfig) {
            //满级
            vipConfig = VipUpgradeLO.get(this.vipInfo.vipLevel)
            this.gp_tips.active = false
            this.lb_1.string =i18n`<color=#2a2a36>已满级</color>`//i18n("已满级")
            this.pb_vipExp.progress = 1;
            this.vip_value.string = i18n(`${this.vipInfo.exp}/${this.vipInfo.exp}`)
        } else {
            this.gp_tips.active = true
            let left = Math.ceil((vipConfig.exp - this.vipInfo.exp));
            this.lb_1.string = i18n`<color=#2a2a36>升级到VIP${this.vipInfo.vipLevel + 1}还需<color=#3FECF7>${left}</color>经验</color>`//i18n(`升级到VIP${this.vipInfo.vipLevel + 1}还需${left}经验`);
            this.pb_vipExp.progress = this.vipInfo.exp / vipConfig.exp;
            this.vip_value.string = i18n(`${this.vipInfo.exp}/${vipConfig.exp}`);
        }

        if (SDKMgr.Ins.globalIAPSuffix != i18n("元")) {
            this.gp_tips.active = false
        }
    }


    // 基本信息
    public updateBaseInfo2() {


        let content = RechargeModule.Ins.vouchersInfo;
        if (content) {
            this.lb_2.string = i18n("PS:金券可用于游戏内的其他充值礼包抵扣")
            this.lb_3.string = i18n(`开始时间：${TimerManager.Ins.getFormatBySecond4(content[0])}-${TimerManager.Ins.getFormatBySecond4(content[1])}（可购买）`)
        }
    }


    // 充值界面
    public updateRecharge() {
        let list = this.rechargeProxy.goodList;
        let dataList: any[] = []
        let module_id = this.rechConfig[this._curIndex]?.moduleID;

        list.forEach((v, i) => {
            if (v.is_show == 1 && v.module_id == module_id) {
                dataList.push({
                    info: v,
                    code: v.code_id,
                })
            }
        });

        dataList.sort((itemA, itemB) => {
            return itemB.code - itemA.code
        })

        dataList.forEach((v, i) => {
            v.index = i;
        });

        this._rechargeList.replaceAll(dataList);
        // this.scl_recharge.dataProvider = dataList
    }

    private _onopt() {
        RechargeMgr.Ins.openVipView();
    }
}