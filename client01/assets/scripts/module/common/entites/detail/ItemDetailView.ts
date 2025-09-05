import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ListView } from "../../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR, PerformType } from "../../../../core/constant/ClientEnum";
import { JumpMgr } from "../../../../core/manager/JumpMgr";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { ConfigUtils } from "../../../../core/utils/ConfigUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { BagProxy } from "../../../../proxy/proxy/BagProxy";
import { IEntityData } from "../base/IEntityData";
import { MultOptGroup } from "../../../../component/ui/item/MultOptGroup";
import { ItemDataLoader } from "../loader/ItemDataLoader";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { ItemTypeLO } from "../../../../config/ItemTypeLO";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { List } from "../../../../extension/basecore/List";
import { CommonButtonComponent } from "../../component/CommonButtonComponent";
import { MultOptGroupTypes } from "../../../../component/ui/item/MultOptGroupTypes";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UseProp_Bag_C2S, SellProp_Bag_C2S, Compound_Bag_C2S } from "../../../../proxy/proto/BagProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { EItemUseType_Prop_Enum, EPropType_Prop_Enum } from "../../../../proxy/proto/PropProto";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { MakeTestOper_Test_C2S } from "../../../../proxy/proto/TestProto";
import { TestProxy } from "../../../../proxy/proxy/TestProxy";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { CommonModule } from "../../CommonModule";
import { CommonModuleEventType } from "../../types/CommonModuleEventType";
import { MagicalType_Magical_Enum } from "../../../../proxy/proto/MagicalProto";

@RefClass
export class ItemDetailView extends BasePanel {

    private _baseItem !: BaseItem;

    public gp_main!: cc.Node;
    public gp_detail!: cc.Node;
    public gp_baseInfo!: cc.Node;
    public gp_baseitem!: cc.Node;
    public lb_desc!: cc.Label;
    public lb_name!: cc.Label;
    public lb_dt!: cc.Label;
    public lb_num!: cc.Label;
    public img_tier_icon!: GameSprite;
    public gp_limit!: cc.Node;
    public lb_limit!: cc.Label;
    public gp_btn!: cc.Node;
    public btn_left!: CommonButtonComponent;
    public btn_right!: CommonButtonComponent;
    public gp_access!: cc.Node;
    public gp_ways!: cc.Node;
    public lb_tips!: cc.Label;
    public lb_sub_name!: cc.Label;
    private btn_show_way !: cc.Button;
    private gp_sell_reward !: ListView;
    public quickAddResBtn!: CommonButtonComponent;


    public gp_reward!: ListView;

    public gp_oper !: cc.Node;
    public mult_opt_group!: MultOptGroup;

    public waylist !: ListView;

    private _data?: ItemDataLoader;

    private _batchUseNum: number = 1;
    private _showAccess: boolean = false;
    private _showAccectCode: number = 0;

    private _leftFun!: Function;
    private _rightFun!: Function;

    private _sellReward = new List<IEntityData>();

    public constructor() {
        super()
        this.skinName = ResPathUtils.getPrefabPath(`view/entites/detai/BaseItemDetailViewSkin`);
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._baseItem = this.ResBase.getComponent("base_item", BaseItem) as BaseItem;
        this.gp_main = this.ResBase.getNode("gp_main") as cc.Node;
        this.gp_detail = this.ResBase.getNode("gp_detail") as cc.Node;
        this.gp_baseInfo = this.ResBase.getNode("gp_baseInfo") as cc.Node;
        this.lb_desc = this.ResBase.getComponent("lb_desc", cc.Label) as cc.Label;
        this.lb_name = this.ResBase.getComponent("lb_name", cc.Label) as cc.Label;
        this.lb_dt = this.ResBase.getComponent("lb_dt", cc.Label) as cc.Label;
        this.lb_num = this.ResBase.getComponent("lb_num", cc.Label) as cc.Label;
        this.lb_sub_name = this.ResBase.getComponent("lb_sub_name", cc.Label) as cc.Label;
        this.img_tier_icon = this.ResBase.getComponent("img_tier_icon", GameSprite) as GameSprite;
        this.gp_limit = this.ResBase.getNode("gp_limit") as cc.Node;
        this.lb_limit = this.ResBase.getComponent("lb_limit", cc.Label) as cc.Label;
        this.gp_btn = this.ResBase.getNode("gp_btn") as cc.Node;
        this.btn_left = this.ResBase.getComponent("btn_left", CommonButtonComponent) as CommonButtonComponent;
        this.btn_right = this.ResBase.getComponent("btn_right", CommonButtonComponent) as CommonButtonComponent;
        this.gp_access = this.ResBase.getNode("gp_access") as cc.Node;
        this.gp_ways = this.ResBase.getNode("gp_ways") as cc.Node;
        this.waylist = this.ResBase.getComponent("gp_ways", ListView) as ListView;
        this.lb_tips = this.ResBase.getComponent("lb_tips", cc.Label) as cc.Label;
        this.gp_oper = this.ResBase.getNode("gp_oper") as cc.Node;
        this.mult_opt_group = this.ResBase.getComponent("mult_opt_group", MultOptGroup) as MultOptGroup;
        this.btn_show_way = this.ResBase.getComponent("btn_show_way", cc.Button) as cc.Button;
        this.gp_sell_reward = this.ResBase.getComponent("gp_sell_reward", ListView) as ListView;
        this.gp_reward = this.ResBase.getComponent("gp_reward", ListView) as ListView;
        this.quickAddResBtn = this.ResBase.getComponent("quickAddResBtn", CommonButtonComponent) as CommonButtonComponent;
        this.isBlockInputEvents = false;
    }

    public initRunData(args?: any): void {
        super.initRunData(args);
        if (SDKMgr.Ins.getPerformConfig(PerformType.AddResQuickly, 0)) {
            this.quickAddResBtn.node.active = true;
        } else {
            this.quickAddResBtn.node.active = false;
        }
    }

    public updateView(args: { data: ItemDataLoader, showAccess?: boolean }) {
        super.updateView(args);

        this.reset();

        this._data = args.data;

        this._showAccectCode = 0;

        if (!this._data) return

        this._sellReward.clear();

        this.decorateCommonInfo()
        switch (this._data.type) {
            default: {
                this.decorateItem()
                break
            }
        }

        this._showAccess = args.showAccess != undefined ? !args.showAccess : true;
        this.switchGpAccessVisible();

        this.updateSellReward();
    }

    protected addEvents() {
        this.btn_left.node.on(cc.Node.EventType.TOUCH_END, this.callBackLeft, this);
        this.btn_right.node.on(cc.Node.EventType.TOUCH_END, this.callBackRight, this);
        this.btn_show_way.node.on(cc.Node.EventType.TOUCH_END, this.switchGpAccessVisible, this);
        this.mult_opt_group.addListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);
        this.quickAddResBtn.addListener(BtnEventType.OnTouchEnd, this._onQuickAddResBtnTouchEndHandler, this);
    }

    protected removeEvents() {
        this.btn_left.node.off(cc.Node.EventType.TOUCH_END, this.callBackLeft, this);
        this.btn_right.node.off(cc.Node.EventType.TOUCH_END, this.callBackRight, this);
        this.btn_show_way.node.off(cc.Node.EventType.TOUCH_END, this.switchGpAccessVisible, this);
        this.mult_opt_group.removeListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);
        this.quickAddResBtn.removeListener(BtnEventType.OnTouchEnd, this._onQuickAddResBtnTouchEndHandler, this);
    }


    private decorateCommonInfo() {

        this.lb_name.string = this._data.name
        this.lb_desc.string = this._data.desc

        if (this._data.name == i18n("令状等级"))
            this.lb_num.node.active = false

        if (this._data) {
            this._baseItem.loader = this._data;
            this._baseItem.isShowNumLabel = false;
        }

        if (this._data.type == EEntityType_Common_Enum.EEntityTypeItem) {
			this.lb_sub_name.string = ItemTypeLO.get(this._data.config.type)?.desc || ""; //this.config.type.toString();
		} else if (this._data.type == EEntityType_Common_Enum.EEntityTypeMoney) {
			this.lb_sub_name.string = i18n("货币");
		} else if (this._data.type == EEntityType_Common_Enum.EEntityTypeExp) {
			this.lb_sub_name.string = i18n("经验");
		} else if (this._data.type == EEntityType_Common_Enum.EEntityTypeMagical) {
			this.lb_sub_name.string = i18n("武器");
			if (this._data.config.type == MagicalType_Magical_Enum.Exp) {
				this.lb_sub_name.string = i18n("消耗道具");
			}
		} else if (this._data.type == EEntityType_Common_Enum.EEntityTypeGuildIcon) {
			this.lb_sub_name.string = i18n("旗帜");
		}

        this.lb_num.string = i18n`数量：${this._data.hasNum}`;
        let color = this._data.config.color;
        let cColor = (color && COLOR_2_FONT_COLOR[color] ? COLOR_2_FONT_COLOR[color] : "ffffff")
        this.lb_name.node.color = new cc.Color().fromHEX(cColor);
        this.updateExpireTime();

        if (this._data.config.timeLimitType == 1) {
            this.lb_tips.node.active = true;
        } else {
            this.lb_tips.node.active = false;
        }
    }

    private updateSellReward() {

        if (this._sellReward.length > 0) {
            this.gp_sell_reward.node.active = true;

            let cloneReward: IEntityData[] = [];
            for (let i = 0; i < this._sellReward.length; i++) {
                let t = this._sellReward.get(i);
                cloneReward.push({
                    type: t.type,
                    code: t.code,
                    num: (t.num || 0) * this._batchUseNum,
                })
            }
            this.gp_sell_reward.dataProvider = cloneReward;
        } else {
            this.gp_sell_reward.node.active = false;
        }
    }

    private onOptNumChanged(target: MultOptGroup, ...args: any[]) {
        // let num = args[0] as number;

        // console.log("批量", this.mult_opt_group.num)
        this._batchUseNum = this.mult_opt_group.num;
        this.updateSellReward();
    }


    private updateMultOptGroup(cur: number, step: number = 1) {
        if (this._data.config.batchType != 0 && cur > 0) {
            this.gp_oper.active = true;
            this.mult_opt_group.max = cur;
            if (this._data.config.batchType == 1) {
                //最大
                this.mult_opt_group.num = cur;
                this._batchUseNum = cur;
            } else {
                //最小
                this.mult_opt_group.num = 1;
                this._batchUseNum = 1;
            }
        } else {
            this._batchUseNum = 1;
            this.gp_oper.active = false
        }
    }

    private updateExpireTime() {

        if (this._data.expiredDt > 0) {
            this.lb_dt.node.active = true
            let dt = this._data.expiredDt - TimerManager.Ins.getServerTime()
            let day = Math.ceil(dt / 86400)
            this.lb_dt.string = `有效期：${day > 1 ? day : (i18n("今"))}天`
        } else {
            this.lb_dt.node.active = false
        }
    }

    private decorateItem() {

        let tips = "";
        if (this._data) {
            let loader = this._data as ItemDataLoader;
            tips = loader.canUsedTips()
            if (tips == "") {
                //可用
                this.gp_limit.active = false
            } else {
                this.lb_limit.string = tips;
                this.gp_limit.active = true
            }
        }

        if (this._data && tips == "") {
            this.gp_btn.active = true;

            let selectEnable = false;

            //TODO 类型选则
            if (this._data.config.type == 9) {
                selectEnable = true; //自选宝箱
            }

            switch (this._data.config.useType) {
                case 1: {
                    this.btn_right.string = i18n("使用")
                    this.btn_right.node.active = true;
                    this._rightFun = this.useItem.bind(this)
                    this.updateMultOptGroup(this._data.hasNum);
                    break
                }
                case 2: {// 碎片
                    this.btn_right.string = i18n("合成")
                    this.btn_right.node.active = true;
                    this._rightFun = this.combine.bind(this)

                    let requestNum = this._data.effectData.compoundNum
                    let num = this._data.hasNum;
                    if (requestNum <= num) {
                        let t = Math.floor(num / requestNum)
                        this.updateMultOptGroup(t);
                    } else {
                        this.updateMultOptGroup(0);
                    }
                    if (this._data.config.effect.length > 0 && this._data.config.type != EPropType_Prop_Enum.EPropTypeFashionGift) {
                        let effect = JSON.parse(this._data.config.effect)
                        if (effect.length == 1) {
                            // chl effect长度为1时才是指定英雄的合成碎片，否则都那种x星碎片，那种不需要详情和稀有度标签
                            let code = effect[0] && effect[0][1]
                            let type = effect[0] && effect[0][0]
                            if (type == EEntityType_Common_Enum.EEntityTypeHero) {// || type == EEntityType_Common_Enum.EEntityTypePet
                                this.img_tier_icon.source = GeneralConfig.getHeroTierTag(code)
                            }
                        }
                    }

                    break
                }
                case 4: {
                    this.btn_right.string = i18n("使用")
                    this.btn_right.node.active = true;
                    this._rightFun = this.openItem.bind(this)
                    this.updateMultOptGroup(this._data.hasNum);
                    break
                }
                default: {
                    this.updateMultOptGroup(0);
                    this.btn_right.node.active = false;
                    break
                }
            }

            // if (this._data.config.sellRewards != "") {
            //     this.btn_left.string = "出售";
            //     this.btn_left.node.active = true;
            //     this.updateMultOptGroup(this._data.hasNum);
            //     this._leftFun = this.sell.bind(this)
            //     let sellReward = JSON.parse(this._data.config.sellRewards);
            //     for (let i = 0; i < sellReward.length; i++) {
            //         this._sellReward.push({
            //             type: sellReward[i][0],
            //             code: sellReward[i][1],
            //             num: sellReward[i][2],
            //         })
            //     }
            // } else {
                this.btn_left.node.active = false;
            // }

            let ret = []
            if (this._data.config.effect && this._data.config.type != EPropType_Prop_Enum.EPropTypeFashionGift) {
                let effect = this._data.effectData
                for (let i = 0; i < effect.length; i++) {
                    ret.push({
                        type: effect[i][0],
                        code: effect[i][1],
                        num: effect[i][2],
                        selectEnable: selectEnable,
                        isSelect: false,
                    })
                }
            }
            this.updateRewardPreView(ret)
            this.gp_btn.active = (this.btn_left.node.active || this.btn_right.node.active)
        } else {
            this.updateRewardPreView([])
            this.updateMultOptGroup(0);
            this.gp_btn.active = false;
        }
    }

    private makeAccess() {
        if (!this._data) return;

        if (this._showAccectCode != this._data.code) {
            this._showAccectCode = this._data.code
            let dataList = [];
            let jumpCodes = ConfigUtils.getMainWayConfigByIdAndEntityType(this._data.code, this._data.type)
            if (jumpCodes.length > 0) {
                for (let jumpCode of jumpCodes) {
                    let data = {
                        wayCode: jumpCode,
                        callBack: () => {
                            this.close();
                            CommonModule.Ins.dispatchEvent(CommonModuleEventType.ItemAccessJump);
                        }
                    }
                    dataList.push(data)
                }
            }

            if (dataList.length <= 0) {
                dataList.push({})
            }
            this.waylist.dataProvider = dataList
        }
    }

    private updateRewardPreView(rewards: IEntityData[]) {
        if (rewards.length > 0) {
            this.gp_reward.dataProvider = rewards;
            this.gp_reward.node.active = true;
        } else {
            this.gp_reward.node.active = false;
        }
    }

    private switchGpAccessVisible() {
        this._showAccess = !this._showAccess;
        if (this._showAccess) {
            this.makeAccess()
        }
        this.gp_access.active = this._showAccess;
    }

    public callBackLeft() {
        if (this._leftFun) {
            this._leftFun();
        }
    }


    public callBackRight() {
        if (this._rightFun) {
            this._rightFun();
        }
    }

    private reset() {
        this._data = undefined;

        this._batchUseNum = 1;
        this._showAccess = false;
        this._showAccectCode = 0;
        this._sellReward.clear();
    }

    private closeView() {
        this.close();
    }


    //使用物品
    private useItem() {
        if (this._data) {
            if (this._data.config.useType == EItemUseType_Prop_Enum.Direct) {
                let s2c = new UseProp_Bag_C2S();
                s2c.code = this._data.code;
                s2c.num = this._batchUseNum;
                if (this._data.config.effect != "" && this._data.config.type == 9) {
                    //自选宝箱
                    let select = this.gp_reward.getSelectedData();
                    if (select.length > 0) {
                        s2c.id = select[0].code;
                        BagProxy.Ins.UsePropRequest(s2c, []);
                        this.close();
                    } else {
                        PopMgr.Ins.show(i18n("“请选择心仪道具后，再使用”"))
                    }
                } else {

                    BagProxy.Ins.UsePropRequest(s2c, []);
                    this.close();
                }
            }
        }
    }

    private sell() {
        if (this._data) {
            if (this._data.config.sellRewards != "") {
                let s2c = new SellProp_Bag_C2S();
                s2c.code = this._data.code;
                s2c.num = this._batchUseNum;
                BagProxy.Ins.SellPropRequest(s2c, []);
                this.close();
            }
        }
    }


    private combine() {
        if (this._data) {
            let requestNum = this._data.effectData.compoundNum || 1;
            let num = this._data.hasNum;
            if (requestNum > num) {
                PopMgr.Ins.show(i18n("所需碎片不足"))
                //    Utils.MsgUtils.addMidMsg("所需碎片不足")
            } else {
                let combineNum = Math.floor(num / requestNum)
                let c2s = new Compound_Bag_C2S();
                c2s.code = this._data.code;
                c2s.num = this._batchUseNum;
                BagProxy.Ins.CompoundRequest(c2s, []);
                this.close();
            }
        }
    }

    private openItem() {
        if (this._data) {
            // if (this._data.config.effectEx == MODULE_Common_Enum.ActivityBraveBaoZang) { //&& !GameMVC.activityPy.isOpen(EActivityType.NewBraveBook)
            //活动没开直接用
            // PopUpManager.addPopUp({
            // obj: new UsePropPanel({ code: this.params.code })
            // })
            // this.close()
            // } else {
            // JumpMgr.Ins.jumpTo(this._data.config.effectEx)
            // this.close()
            // }
        }
    }

    private _onQuickAddResBtnTouchEndHandler() {
        if (!SDKMgr.Ins.getPerformConfig(PerformType.AddResQuickly, 0)) {
            return;
        }

        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "AddRewards";
        // cmd.extra = "{\"rewards\": \"[[3,30000001,999999],[3,30000002,1],[1,2,999999]]\"}";
        cmd.extra = `{"rewards":"[[${this._data.type}, ${this._data.code}, ${10000}]]"}`;
        TestProxy.Ins.MakeTestOperRequest(cmd, []);
    }
}