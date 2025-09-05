import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { ConstLO } from "../../config/ConstLO";
import { HangUpTurretLO } from "../../config/HangUpTurretLO";
import { ItemLO } from "../../config/ItemLO";
import { ShopLO } from "../../config/ShopLO";
import { ACTIVITY_ENTRANCE, ADV_FUNTION_NAME, ATTR_CONFIG, PerformType } from "../../core/constant/ClientEnum";
import { GameMgr } from "../../core/manager/GameMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { SDKMgrEvents } from "../../core/utils/SDKMgrEvents";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GrayEffect } from "../../extension/components/GrayEffect";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EColorType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { UseTurret_HangUpCompetition_C2S } from "../../proxy/proto/HangUpCompetitionProto";
import { UseTurret_HangUpSystem_C2S } from "../../proxy/proto/HangUpSystemProto";
import { HangUpCompetitionProxy } from "../../proxy/proxy/HangUpCompetitionProxy";
import { HangUpSystemProxy } from "../../proxy/proxy/HangUpSystemProxy";
import { ActEntranceView } from "../activity/ActEntranceView";
import { ActivityModule } from "../activity/ActivityModule";
import { BagModule } from "../bag/BagModule";
import { IBagFilterItem, IBagSelecter } from "../bag/selecter/IBagSelecter";
import { BagItem } from "../bag/view/BagItem";
import { BattleBossDescViewVo } from "../battle/vos/BattleBossDescViewVo";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { ItemDataLoader } from "../common/entites/loader/ItemDataLoader";
import { CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { ShopBuyNumView } from "../shop/ShopBuyNumView";
import { ShopModule } from "../shop/ShopModule";
import { TournamentModule } from "../Tournament/TournamentModule";
import { TournamentModuleEventType } from "../Tournament/TournamentModuleEventType";
import { HangUpModule } from "./HangUpModule";
import { HangUpModuleEventType } from "./HangUpModuleEventType";


const COLOR_CONFIG = {
	0: 0,
	1: EColorType_Common_Enum.EColorTypeGreen,
	2: EColorType_Common_Enum.EColorTypeBlue,
	3: EColorType_Common_Enum.EColorTypePurple,
}

@RefClass
export class HangupTorchView extends BasePanel {

	private lb_leftTime!: cc.Label;
	private lb_cur_name!: cc.Label;
	private bg_bottom: cc.Node;

	private _tabBar!: TabBarComponent;
	private _listCmp!: ScrollerListComponent<any>;
	private curType: number = -1;
	public targetConfig!: IBagSelecter;
	private _itemIcon: GameSprite;
	private _itemDesc: cc.Label;
	private _itemNum: cc.Label;
	private _itemName: cc.Label;
	private _contentNode: cc.Node;
	private _btnUse: GameButton;
	private _btnInfo: GameButton;
	private _itemBg: GameSprite;
	private _closeBtn: GameButton;
	/**选中每次重新打开页面及切页签会重置为0 */
	private _curClickCode = 0
	private _curClickIndex = 0

	private lb_ad1: GameLabel;
	private lb_ad2: GameLabel;
	private btn_adv_label: GameLabel;
	private btn_ad: GameButton;
	private advNode: cc.Node;
	private _descUseLb: GameLabel;
	private lb_ads: GameLabel;
	private spr_ad: GameSprite;

	private schel_adv = 0;
	private _adv_target_time: number = 0;

	private _battleType: EBattleType_Battle_Enum;


	constructor() {
		super();
		this.skinName = "hangup/prefabs/view/hangupTorchView";
	}


	public init(root: cc.Node) {
		super.init(root);
		this.lb_leftTime = this.ResBase.getComponent("lb_leftTime", cc.Label);
		this.lb_cur_name = this.ResBase.getComponent("lb_cur_name", cc.Label);

		this.bg_bottom = this.ResBase.getNode("bg_bottom")


		this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent) as TabBarComponent;
		this._listCmp = this.ResBase.getComponent("ScrollView", ScrollerListComponent) as ScrollerListComponent<IEntityData>;
		this._itemIcon = this.ResBase.getComponent("itemIcon", GameSprite);
		this._itemDesc = this.ResBase.getComponent("itemDesc", cc.Label);
		this._itemNum = this.ResBase.getComponent("itemNum", cc.Label);
		this._itemName = this.ResBase.getComponent("itemName", cc.Label);
		this._contentNode = this.ResBase.getNode("contentNode");
		this._btnUse = this.ResBase.getComponent("btnUse", GameButton);
		this._itemBg = this.ResBase.getComponent("itemBg", GameSprite);
		this._btnInfo = this.ResBase.getComponent("btn_info", GameButton);
		this._closeBtn = this.ResBase.getComponent("close_btn", GameButton);
		// this.initTabbar();
		this._curClickCode = 0;

		this.lb_ad1 = this.ResBase.getComponent("lb_ad1", GameLabel);
		this.lb_ad2 = this.ResBase.getComponent("lb_ad2", GameLabel);
		this.btn_adv_label = this.ResBase.getComponent("btn_adv_label", GameLabel);
		this.btn_ad = this.ResBase.getComponent("btn_ad", GameButton);
		this.advNode = this.ResBase.getNode("btn_ad_box");
		this._descUseLb = this.ResBase.getComponent("descUseLb", GameLabel);

		this.lb_ads = this.ResBase.getComponent("lb_ads", GameLabel);
		this.spr_ad = this.ResBase.getComponent("spr_ad", GameSprite);

	}

	private _downCount;
	private _endTime: number;

	//在此处初始化界面数据
	public initRunData(args: { battleType: EBattleType_Battle_Enum }) {
		this._battleType = args.battleType;
		super.initRunData();
		// this._tabBar.setIndex(0, false);
		this.curType = 0;
		this.updateList();
		this.updateDownCount();
		this._updateAdv();
	}


	private uppdateData() {
		this.updateDownCount();
		this.updateList();
		this._updateAdv();

	}

	/**
	 * 初始化分类器
	 */
	private initTabbar() {
		let tabbarData: ITabBarItemData[] = [];
		tabbarData.push({ index: 0, text: "全部" });
		tabbarData.push({ index: 1, text: "稀有" });
		tabbarData.push({ index: 2, text: "传说" });
		tabbarData.push({ index: 3, text: "神话" });
		this._tabBar.setData(tabbarData);
		this._tabBar.onItemSelectCallback = this.updateTab.bind(this);
	}

	private updateTab(index: number) {
		if (this.curType == index) return
		if (this.curType != index) {
			this.curType = index;
		}
		this._curClickCode = 0;
		this.updateList();
	}

	public updateList() {
		this._contentNode.opacity = 255
		this._btnUse.node.active = true
		let dataList = [];

		let selectColor = COLOR_CONFIG[this.curType] || 0;
		let cfgs = HangUpTurretLO.store;
		for (let i = 0; i < cfgs.length; i++) {
			let cfg = cfgs.getValueByIndex(i);
			let cost = cfg.cost.entites[0];

			if (selectColor == 0 || selectColor == cost.color) {
				let pushData = {
					info: EntityDataLoader.Ins.getDataLoader({ type: cost.type, code: cost.code, num: cost.hasNum }),
					isChoose: false,
					id: cfg.id,
					itemType: this.curType,
				}
				dataList.push(pushData);
			}
		}

		dataList.sort((a, b) => {
			if (a.info.color == b.info.color) {
				if (a.info.hasNum == b.info.hasNum) {
					return a.info.id - b.info.id;
				} else {
					return b.info.hasNum - a.info.hasNum;
				}
			} else {
				return a.info.color - b.info.color;
			}
		})

		//说明道具可能消耗了，导致选中的目标消失,默认选中最后一个
		if (dataList.length > 0) {
			if (this._curClickCode > 0) {
				let targetCode = this._curClickCode
				this._curClickCode = 0;
				this._curClickIndex = 0
				for (let i = 0; i < dataList.length; i++) {
					let t = dataList[i];
					if (t.id == targetCode) {
						this._curClickCode = targetCode;
						this._curClickIndex = i;
						t.isChoose = true;
						break;
					}
				}
			}
			if (this._curClickCode <= 0) {
				this._curClickIndex = 0
				this._curClickCode = dataList[this._curClickIndex].id;
				dataList[this._curClickIndex].isChoose = true;
			}
		}

		this._listCmp.replaceAll(dataList);
		this.updateDescPart()
	}


	/**
	 * 
	 * @returns 更新道具描述
	 */
	updateDescPart() {

		if (this._listCmp.dataProvider.length <= 0) {
			this._btnUse.node.active = false
			this._contentNode.opacity = 0
			return
		}
		let data = this._listCmp.dataProvider[this._curClickIndex]

		let info = data.info as ItemDataLoader;
		this._itemDesc.string = info.config.desc
		this._itemBg.source = this.getColorBg(info.color)
		this._itemIcon.source = info.icon;
		this._itemNum.string = `x${NumberFormatUtils.formatNumStyle1(info.hasNum)}`
		this._itemName.string = info.name

		if (info.hasNum <= 0) {
			this._btnUse.getComponentInChildren(cc.Label).string = i18n("获 取")
		} else {
			this._btnUse.getComponentInChildren(cc.Label).string = i18n("使 用")
		}
		this.updateTorchDetail(data.id);

	}

	public getItem(code: number) {
		for (let i = 0; i < this._listCmp.content.children.length; i++) {
			let node = this._listCmp.content.children[i];
			let data = node.getComponent(BagItem)
			if (data.data.code == code) {
				return node
			}
		}
		return null;
	}

	public getSelectItemCode() {
		if (this._curClickCode > 0) {
			let info = HangUpTurretLO.get(this._curClickCode)
			return info.cost.entites[0].code
		}
		return 0
	}

	updateTorchDetail(code: number) {
		let config = HangUpTurretLO.get(code);
		this._setStr(this.ResBase.getNode("heroAttrItem1"), i18n("时间："), i18n`+${config.duration / 60}分钟`);
		if (this._battleType == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
			this.ResBase.getNode("heroAttrItem2").active = true;
			this._setStr(this.ResBase.getNode("heroAttrItem2"), i18n("伤害："), i18n`${config.frequence}次/秒`);
			this._descUseLb.node.active = false;
		}
		else {
			this.ResBase.getNode("heroAttrItem2").active = false;
			this._descUseLb.node.active = true;
			this._descUseLb.string = '巅峰赛内使用料理后，主角不会攻击'

		}
		this._setStr(this.ResBase.getNode("heroAttrItem3"), i18n("加速："), `${config.speed}%`);
		let attr = JSON.parse(config.buff);
		this._setStr(this.ResBase.getNode("heroAttrItem4"), i18n("能力："), `+${attr[0][1] / 100}%${i18n(ATTR_CONFIG[attr[0][0]].name)}`);
	}

	private _setStr(node: cc.Node, str: string, str2: string) {
		node.getChildByName("attrName").getComponent(cc.Label).string = str;
		node.getChildByName("attrValue").getComponent(cc.Label).string = str2;
	}

	getColorBg(color: number) {
		switch (color) {
			case EColorType_Common_Enum.EColorTypeGreen:
				return ResPathUtils.getTexturePath('common/item_frame/common_img_newpinzhikuang_1')
			case EColorType_Common_Enum.EColorTypeBlue:
				return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_2")
			case EColorType_Common_Enum.EColorTypePurple:
				return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_3")
			case EColorType_Common_Enum.EColorTypeOrange:
				return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_4")
			case EColorType_Common_Enum.EColorTypeRed:
				return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_5")
			case EColorType_Common_Enum.EColorTypeLegend:
				return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_5")
			default:
				return "";
		}
	}

	private getCurTurret() {
		if (this._battleType == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
			let info = HangUpModule.Ins.challengeInfo;
			if (info) {
				return info.turretList;
			}
		} else {
			let info = TournamentModule.Ins.challengeInfo;
			if (info) {
				return info.turretList;
			}
		}
	}


	private updateDownCount() {

		this._endTime = 0;
		let code = 0
		let info = this.getCurTurret()
		let t = GameMgr.Ins.serverTime();
		if (info.endDt > t) {
			code = info.code;
			this._endTime = info.endDt;
		}

		if (code != 0) {
			this.bg_bottom.active = true;
			this.lb_cur_name.string = HangUpTurretLO.get(code).name;
		} else {
			this.bg_bottom.active = false;
		}

		if (this._downCount > 0) {
			clearInterval(this._downCount);
			this._downCount = 0;
		}

		let curTime = GameMgr.Ins.serverTime();
		if (this._endTime > curTime) {
			this._downCount = setInterval(() => {
				this.updateLeftTime();
			}, 1000);
		}
		this.updateLeftTime();
	}

	private updateLeftTime() {
		let curTime = GameMgr.Ins.serverTime();
		if (this._endTime > curTime) {
			this.lb_leftTime.string = TimerManager.Ins.getFormatBySecond1(this._endTime - curTime);
		} else {
			this.lb_leftTime.string = "";
			clearInterval(this._downCount);
			this._downCount = 0;
		}
	}




	private useTurret(code: number) {

		if (this._battleType == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
			let c2s = new UseTurret_HangUpSystem_C2S();
			c2s.code = code;
			c2s.num = 1;
			HangUpSystemProxy.Ins.UseTurretRequest(c2s, [c2s]);
		} else {
			let c2s = new UseTurret_HangUpCompetition_C2S();
			c2s.code = code;
			c2s.num = 1;
			HangUpCompetitionProxy.Ins.UseTurretRequest(c2s, [c2s]);
		}
	}


	private onClick() {
		// console.log("使用", code);
		let data = this._listCmp.dataProvider[this._curClickIndex]
		if (!data) {
			return
		}
		let code = data.id
		let config = HangUpTurretLO.get(code);
		let cost = config.cost.entites.get(0);
		if (cost.hasNum <= 0) {
			// cost.showBuyView();

			let costConfig = ItemLO.get(cost.code);
			if (costConfig.goodsId) {
				let shopCfg = ShopLO.get(costConfig.goodsId);

				ShopModule.Ins.getShopInfo(shopCfg.type, () => {
					let info = ShopModule.Ins.curShopInfo;
					for (let i = 0; i < info.buyRecords.length; i++) {
						let t = info.buyRecords[i];
						if (t.id == costConfig.goodsId) {
							let buyNum = Math.max(1, cost.num - cost.hasNum);
							UIMgr.Ins.open(ShopBuyNumView, UILayerType.View, {
								shopConfig: shopCfg,
								type: shopCfg.type,
								buyNum: buyNum,
								costs: shopCfg.costs.entites,
								id: costConfig.goodsId,
								grid: t.grid,
								add10: true		// 料理购买将 max 换成 +10
							});
							return;
						}

					}
				})
			}

		} else {
			let info = this.getCurTurret();
			let activeCode = 0;
			if (info) {
				let t = GameMgr.Ins.serverTime();
				if (info.endDt > t) {
					activeCode = info.code;
					this._endTime = info.endDt;
				}
			}

			if (activeCode == 0 || activeCode == code) {
				this.useTurret(code);
			} else {
				let c1 = HangUpTurretLO.get(activeCode);
				let params = {
					clickCB: (ret: { type: number }) => {
						if (ret && ret.type) {
							this.useTurret(code);
						}
					},
					commonTips: i18n`${c1.name}正在使用中，现在使用${config.name}将会覆盖原有的效果和时间。`,
				}
				UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
			}
		}
	}

	/**
 * 
 * @param args 
 * @param index 
 * @param data 
 * @returns 点击选中回调
 */
	touchItemCallback(args, index, data) {
		if (this._curClickIndex == index) return

		let dataList = this._listCmp.dataProvider;
		//前一关变回去
		let preData = dataList[this._curClickIndex];
		preData.isChoose = false;
		this._listCmp.updateItem(this._curClickIndex, preData);

		//这一个选中
		this._curClickIndex = index
		let curData = dataList[this._curClickIndex];
		curData.isChoose = true;
		this._curClickCode = curData.id;
		this._listCmp.updateItem(this._curClickIndex, curData);
		this.updateDescPart()
	}

	private onHelp() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.HangUpSystemTurret,
			worldPos: this._btnInfo.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

	private onAdsClick(): void {
		// UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.COMMON7 });
		ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.WholeLifeCard);
	}


	//添加监听 在这里添加的监听会在界面隐藏时候移除
	protected addEvents() {
		super.addEvents();

		let cfgs = HangUpTurretLO.store;
		for (let i = 0; i < cfgs.length; i++) {
			let config = cfgs.getValueByIndex(i);
			BagModule.Ins.addItemListen(config.cost.entites[0].code, this.updateList, this);
		}

		this._listCmp.addItemTouchEvent(this.touchItemCallback, this);
		this._btnUse.addListener(BtnEventType.OnTouchTap, this.onClick, this);
		this._btnInfo.addListener(BtnEventType.OnTouchTap, this.onHelp, this);
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this.clickCloseHandler, this);
		this.btn_ad.addListener(BtnEventType.OnTouchTap, this._onAdcClick, this);

		HangUpModule.Ins.addListener(HangUpModuleEventType.TurretInfoUpdate, this.updateDownCount, this);
		HangUpModule.Ins.addListener(HangUpModuleEventType.AdvCallBack, this._onAdvCallBack, this);
		this.lb_ads.node.on(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);

		TournamentModule.Ins.addListener(TournamentModuleEventType.TurretInfoUpdate, this.uppdateData, this);

		SDKMgr.Ins.addListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this);
	}

	//移除监听 界面隐藏时就会调用
	protected removeEvents() {
		super.removeEvents();
		let cfgs = HangUpTurretLO.store;
		for (let i = 0; i < cfgs.length; i++) {
			let config = cfgs.getValueByIndex(i);
			BagModule.Ins.removeItemListen(config.cost.entites[0].code, this.updateList, this);
		}

		this._listCmp.removeItemTouchEvent(this.touchItemCallback, this);
		this._btnUse.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
		this._btnInfo.removeListener(BtnEventType.OnTouchTap, this.onHelp, this);
		this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.clickCloseHandler, this);
		this.btn_ad.removeListener(BtnEventType.OnTouchTap, this._onAdcClick, this);
		this.lb_ads.node.off(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);

		HangUpModule.Ins.removeListener(HangUpModuleEventType.TurretInfoUpdate, this.updateDownCount, this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.AdvCallBack, this._onAdvCallBack, this);
		TournamentModule.Ins.removeListener(TournamentModuleEventType.TurretInfoUpdate, this.uppdateData, this);

		SDKMgr.Ins.removeListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this);

		if (this._downCount > 0) {
			clearInterval(this._downCount);
			this._downCount = 0;
		}

		this._clearAdvTimer();
	}

	private clickCloseHandler() {
		this.close();
	}

	private _updateAdv(): void {
		this._clearAdvTimer();
		if (this._battleType == EBattleType_Battle_Enum.EBattleTypeHangUpCompetition) {
			this.advNode.active = false;
			return
		}

		//广告
		let showAdvGp = false;
		if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1) {
			let maxCount = Number(ConstLO.get("ADTurretDailyCount").constValue);
			let info = HangUpModule.Ins.hangupInfo;
			let curTimes = info?.adTurretInfo?.adTurretTimes ?? 0;
			if (curTimes < maxCount) {
				showAdvGp = true;

				let cd = Number(ConstLO.get("ADTurretCD").constValue);
				let dt = info?.adTurretInfo?.lAdTurretDt ?? 0;
				this._adv_target_time = dt + cd;
				this.schel_adv = TimeMgr.Ins.callInterval(1, this._updateAdCd.bind(this));
				this._updateAdCd();

				this.btn_adv_label.string = `次数(${maxCount - curTimes}/${maxCount})`;

				let advReward: number[] = JSON.parse(ConstLO.get("ADTurretReward")?.constValue);
				if (advReward?.length) {
					this.lb_ad1.node.parent.opacity = 255;

					let id = advReward[0];
					let num = advReward[1];
					let cfg = HangUpTurretLO.get(id);
					let cost = cfg.cost.entites[0];
					let loader = EntityDataLoader.Ins.getDataLoader({ type: cost.type, code: cost.code, num: cost.num });
					this.lb_ad1.string = `立即获得并使用${cost.num * num}个${loader.name}`;
				} else {
					this.lb_ad1.node.parent.opacity = 0;
					this.lb_ad1.string = '';
				}

				let leftTime = this._adv_target_time - TimerManager.Ins.getServerTime();
				this.btn_ad.getComponent(GrayEffect).enabled = (leftTime > 0);
			}
		}
		this.advNode.active = showAdvGp;
		this.lb_ads.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.MonthCard);
	}
	private _updateAdCd(): void {
		let leftTime = this._adv_target_time - TimerManager.Ins.getServerTime();
		if (leftTime > 0) {
			this.lb_ad2.node.parent.opacity = 255;
			this.lb_ad2.string = `${TimerManager.Ins.getFormatBySecond3(leftTime)}后可继续观看`;
			this.spr_ad.node.y = -136;
		} else {
			this.spr_ad.node.y = -80;
			this.lb_ad2.node.parent.opacity = 0;
			this.lb_ad2.string = ``;
			this.btn_ad.getComponent(GrayEffect).enabled = false;
			this._clearAdvTimer();
		}
	}

	private _clearAdvTimer(): void {
		if (this.schel_adv > 0) {
			TimeMgr.Ins.remove(this.schel_adv);
			this.schel_adv = 0;
		}
	}

	private _onAdcClick(): void {
		let leftTime = this._adv_target_time - TimerManager.Ins.getServerTime();
		if (leftTime > 0) {
			PopMgr.Ins.show('正在冷却中，请稍后');
			return;
		}
		let maxCount = Number(ConstLO.get("ADTurretDailyCount").constValue);
		let hangUpInfo = HangUpModule.Ins.hangupInfo;
		let curTimes = hangUpInfo?.adTurretInfo?.adTurretTimes ?? 0;
		if (curTimes >= maxCount) {
			PopMgr.Ins.show('今日次数已用完');
			return;
		}

		let advReward: number[] = JSON.parse(ConstLO.get("ADTurretReward")?.constValue);
		if (!advReward?.length) {
			this.logWarning('找不到广告奖励信息');
			return;
		}

		let code = advReward[0];
		let info = HangUpModule.Ins.challengeInfo;
		let activeCode = 0;
		if (info.turretList) {
			let t = GameMgr.Ins.serverTime();
			if (info.turretList.endDt > t) {
				activeCode = info.turretList.code;
			}
		}

		if (activeCode == 0 || activeCode == code) {
			if (ActivityModule.Ins.haveMonthCard) {
				this._advPlayFinish(null, [{ ad_position: ADV_FUNTION_NAME.HangUpTorchReward }]);
				return;
			}
			SDKMgr.Ins.sdk.playAds({ ad_position: ADV_FUNTION_NAME.HangUpTorchReward });
		} else {
			let c1 = HangUpTurretLO.get(activeCode);
			let c2 = HangUpTurretLO.get(code);
			let params = {
				clickCB: (ret: { type: number }) => {
					if (ret && ret.type) {
						if (ActivityModule.Ins.haveMonthCard) {
							HangUpSystemProxy.Ins.GetAdTurretRewardRequest();
							return;
						}
						SDKMgr.Ins.sdk.playAds({ ad_position: ADV_FUNTION_NAME.HangUpTorchReward });
					}
				},
				clickLabAd: (ret) => {
					// UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.COMMON7 });
					ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.WholeLifeCard);
				},
				commonTips: i18n`${c1.name}正在使用中，现在使用${c2.name}将会覆盖原有的效果和时间。`,
			}
			UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
		}
	}

	private _advPlayFinish(target: any, args: any[]): void {
		let params = args[0];
		let key = params["ad_position"];
		if (key == ADV_FUNTION_NAME.HangUpTorchReward) {
			HangUpSystemProxy.Ins.GetAdTurretRewardRequest();
		}
	}

	private _onAdvCallBack(): void {
		this._updateAdv();
	}
}
