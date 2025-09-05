
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { IListItem, ListView } from '../../../component/ui/list/ListView';
import { AttributeDescLO } from '../../../config/AttributeDescLO';
import { VipLO } from '../../../config/VipLO';
import { VipUpgradeLO } from '../../../config/VipUpgradeLO';
import { ATTR_CONFIG, BTN_COLOR, PerformType } from '../../../core/constant/ClientEnum';
import { UIMgr } from '../../../core/manager/UIMgr';
import { MsgUtils } from '../../../core/utils/MsgUtils';
import { NumberFormatUtils } from '../../../core/utils/NumberFormatUtils';
import { SDKMgr } from '../../../core/utils/SDKMgr';
import { BtnEventType } from '../../../extension/components/GameBtn/BtnEventType';
import { GameSprite } from '../../../extension/game/GameSprite';
import { UILayerType } from '../../../extension/view/types/UILayerType';
import { EEntityType_Common_Enum } from '../../../proxy/proto/CommonProto';
import { EPropertyType_Property_Enum } from '../../../proxy/proto/PropertyProto';
import { ColorCostBtnComponent } from '../../common/component/ColorCostBtnComponent';
import { CommonTipsDialog } from '../../common/view/CommonTipsDialog';
import { PlayerModule } from '../../player/PlayerModule';
import { RechargeMgr } from '../RechargeMgr';
import { RechargeModule } from '../RechargeMoudle';
import { PlayerVipVO } from '../vos/PlayerVipVO';
import { IVipDescIineData } from './VipDescIine';
const { ccclass, property } = cc._decorator;

const VIP_DESC = {
    "refreshShopTimes": {
        height: 34,
        type: 1,
        string: "鬼市刷新次数：",
        rate: 1
    },
    "touchGoldBuyTimes": {
        height: 34,
        type: 1,
        string: "获取铜钱兑换次数：",
        rate: 1
    },
    "goldEarnRatio": {
        height: 34,
        type: 1,
        string: "主线铜钱及挂机铜钱收益：",
        rate: 10
    },
    "attr1": {
        height: 34,
        type: 2,
        string: "上阵队士",
        rate: 100
    },
    "attr2": {
        height: 34 * 2,
        type: 2,
        string: "上阵队士",
        rate: 100
    },
    "friendMaxNum": {
        height: 34,
        type: 1,
        string: "可添加好友数：",
        rate: 1
    },
    "shopAutoBuy": {
        height: 34,
        type: 3, // 无冒号及后面内容的展示
        string: "鬼市可勾选自动刷新购买商品",
    },
    "qualifyingMaxBuyBattleTimes": {
        height: 34,
        type: 1,
        string: "排位赛可购买匹配次数：",
        rate: 1
    }
}

export interface IVipPageData {
    level: number;
}

@ccclass
export class VipPage extends BaseComponent implements IListItem {

    @property(ListView)
    list_desc: ListView = undefined;

    @property(ListView)
    gp_reward: ListView = undefined;

    @property(cc.Label)
    lb_price_origin: cc.Label = undefined;

    @property(GameSprite)
    icon_price_origin: GameSprite = undefined;

    @property(cc.Node)
    node_buy: cc.Node = undefined;

    @property(cc.Node)
    node_price: cc.Node = undefined;

    @property(cc.Label)
    lb_lock_tip: cc.Label = undefined;

    @property(cc.Label)
    lb_title: cc.Label = undefined;

    @property(cc.Node)
    showNode1: cc.Node = undefined;

    @property(cc.Node)
    showNode2: cc.Node = undefined;

    private vipInfo: PlayerVipVO;

    public index: number = 0;

    private _isStart: boolean = false;
    private _data: IVipPageData;
    private playerProxy: PlayerModule;
    private btn_buy: ColorCostBtnComponent;

    onLoad() {
        this._isStart = false;

        this.btn_buy = this.node_buy.getComponent(ColorCostBtnComponent) as ColorCostBtnComponent;
        this.btn_buy.fixStyle = true;
    }

    start() {
        // [3]
        this._isStart = true;
        this.playerProxy = PlayerModule.Ins;
        this.initialize()
        this.dataChanged();
    }

    public initialize() {

    }

    private buy() {
        if (this.vipInfo.vipGiftGot[this.data.level]) {
            MsgUtils.Ins.addMidMsg(i18n("已兑换"));
        } else {
            // 如果用点券即弹窗确认
            let vip = this.data.level;
            let cfg = VipUpgradeLO.get(vip);
            let cost = cfg.costs.entites[0];
            if (cost.type == EEntityType_Common_Enum.EEntityTypeMoney &&
                cost.code == EPropertyType_Property_Enum.EPropertyTypeDiamond) {     // 判断消耗物是点券
                let params = {
                    clickCB: (ret: { type: number }) => {
                        if (ret.type) {
                            RechargeMgr.Ins.getVipLevelGift(this.data.level);
                        }
                    },
                    costTips: i18n`兑换？`,
                    cost: [[cost.type, cost.code, cost.num]]
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
            }
            else {
                RechargeMgr.Ins.getVipLevelGift(this.data.level);
            }
        }
    }

    public dataChanged() {

        if (this._data && this._isStart) {
            this.vipInfo = this.playerProxy.playerVip;

            this.lb_title.string = i18n`VIP${this._data.level}特权`

            // 特权描述
            let descs: IVipDescIineData[] = [];
            let isShowCfg = VipLO.get(999999)
            let config = VipLO.get(this._data.level);
            for (var key in VIP_DESC) {
                let value = config[key];
                if (VIP_DESC[key] && (isShowCfg[key] == 1)) {
                    let styCfg = VIP_DESC[key];
                    switch (styCfg.type) {
                        case 1:
                            if (value > 0) {
                                let textF: IVipDescIineData = {
                                    desc: `<color=#F9C57A>${i18n(styCfg.string)}</c><color=#F9C57A>+${value / styCfg.rate}${styCfg.rate > 1 ? "%" : ""}</c>`,
                                    height: styCfg.height,
                                }
                                descs.push(textF);
                            }
                            break;
                        case 3:
                            if (!!value) {
                                let textF: IVipDescIineData = {
                                    desc: `<color=#F9C57A>${i18n(styCfg.string)}</c>`,
                                    height: styCfg.height
                                }
                                descs.push(textF);
                            }
                        default:
                            let jsonArray = JSON.parse(value);
                            let str = `<color=#F9C57A>${i18n(styCfg.string)}</c>`
                            let p = ""
                            let flag = false;
                            for (let i = 0; i < jsonArray.length; i++) {
                                let t1 = jsonArray[i][0];
                                let t2 = jsonArray[i][1];
                                if (t2 > 0) {
                                    flag = true;
                                    str = str + p + `<color=#ee5e4c>${AttributeDescLO.get(t1).shortDesc}+${t2 / styCfg.rate}${i == 0 ? "" : "%"}</c>`;
                                    p = "，";
                                }
                            }
                            if (flag) {
                                let textF: IVipDescIineData = {
                                    desc: str,
                                    height: styCfg.height,
                                }
                                descs.push(textF);
                            }
                            break;
                    }
                }
            }
            console.log(descs)
            this.list_desc.dataProvider = descs;

            let vip = this.data.level;
            let cfg = VipUpgradeLO.get(vip);
            // let dailyRewards = JSON.parse(cfg.wholeLifeCardEmailRewards)

            let cost = cfg.costs.entites[0];
            this.lb_price_origin.string = `${cost.num / (cfg.discount / 100)}`

            if (cost.num == 0) {
                this.showNode1.active = false
                this.showNode2.active = false

            }
            else {
                this.showNode1.active = true
                this.showNode2.active = true
            }


            this.icon_price_origin.source = cost.icon;

            this.gp_reward.dataProvider = cfg.gifts.entites.cloneJsList();

            if (vip > this.vipInfo.vipLevel) {
                this.node_price.active = false;
                this.lb_lock_tip.string = i18n`累积获得${cfg.exp}特权经验即可解锁`;
            } else if (this.vipInfo.vipGiftGot[vip]) {
                this.node_price.active = true;
                this.btn_buy.string = i18n("已兑换")
                this.btn_buy.color = BTN_COLOR.TASK_DAILY;
                this.btn_buy.label.node.x = 0
                this.btn_buy.label.node.y = 0;
                this.btn_buy.cost = undefined;
                this.lb_lock_tip.string = "";
            } else {
                if (cost.num == 0) {
                    this.btn_buy.color = BTN_COLOR.YELLOW;
                    this.btn_buy.string = i18n('免费领取')
                    this.btn_buy.cost = null;
                    this.btn_buy.label.node.x = 0
                }
                else {
                    this.btn_buy.color = BTN_COLOR.YELLOW;
                    this.btn_buy.string = `${NumberFormatUtils.formatNumStyle1(cost.num)}`
                    this.btn_buy.cost = cost;
                    this.btn_buy.label.node.x = 30;


                }
                this.node_price.active = true;
                this.btn_buy.label.node.y = 0;

                this.lb_lock_tip.string = "";
            }
        }
    }

    public set data(data: IVipPageData) {
        this._data = data;
        this.dataChanged();
    }

    public get data() {
        return this._data;
    }

    onEnable() {
        this.btn_buy.addListener(BtnEventType.OnTouchTap, this.buy, this);
    }

    onDisable() {
        this.btn_buy.removeListener(BtnEventType.OnTouchTap, this.buy, this);
    }
}