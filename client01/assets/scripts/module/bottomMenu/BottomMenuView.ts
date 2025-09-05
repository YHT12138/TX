/**
 * @description: 底部菜单
 * @author: Zeros
 */

import { RefClass } from "../../extension/basecore/RefDecorator";
import { BottomMenuAdventureBtn } from "./BottomMenuAdventureBtn";
import { BottomMenuBaseSubBtn } from "./BottomMenuBaseSubBtn";
import { BottomMenuHeroBtn } from "./BottomMenuHeroBtn";
import { BottomMenuViewEventType } from "./types/BottomMenuViewEventType";
import { SubView } from "../../core/view/compoment/SubView";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { CommonModule } from "../common/CommonModule";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { BottomMenuEquipmentBtn } from "./BottomMenuEquipmentBtn";
import { BottomMenuCrystalBtn } from "./BottomMenuCrystalBtn";
import { BottomMenuCampaignBtn } from "./BottomMenuCampaignBtn";
import { BottomMenuBagBtn } from "./BottomMenuBagBtn";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { PerformType } from "../../core/constant/ClientEnum";

@RefClass
export class BottomMenuView extends SubView {
	private _heroBtn: BottomMenuHeroBtn;
	private _equipmentBtn: BottomMenuEquipmentBtn;
	private _crystalBtn: BottomMenuCrystalBtn;
	private _adventureBtn: BottomMenuAdventureBtn;
	private _bagBtn: BottomMenuBagBtn;
	private _campaignBtn: BottomMenuCampaignBtn;

	private _adventure_lb_name: cc.Node;
	private _hero_lb_name: cc.Node;
	private _bag_lb_name: cc.Node;

	// private _selectBg: cc.Node;

	private _curSelectBtn: BottomMenuBaseSubBtn;

	// private _tween: cc.Tween<cc.Node>;
	private _layout: cc.Layout;
	// private _moving: boolean;

	private _btnStore: Dictionary<MODULE_Common_Enum, BottomMenuBaseSubBtn> = new Dictionary<MODULE_Common_Enum, BottomMenuBaseSubBtn>();

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {
		super.init(root);

		this._layout = this.ResBase.getComponent("iconLayout", cc.Layout);

		this._adventureBtn = new BottomMenuAdventureBtn(MODULE_Common_Enum.Risk);
		this._adventureBtn.init(this.ResBase.getNode("adventureBtn"));
		this._adventureBtn.setNameLabel(this.ResBase.getComponent("adventure_lb_name", cc.Label), this.ResBase.getComponent("adventure_red_lb", cc.Label));

		this._heroBtn = new BottomMenuHeroBtn(MODULE_Common_Enum.Hero);
		this._heroBtn.init(this.ResBase.getNode("heroBtn"));
		this._heroBtn.setNameLabel(this.ResBase.getComponent("hero_lb_name", cc.Label), this.ResBase.getComponent("hero_red_lb", cc.Label));

		this._equipmentBtn = new BottomMenuEquipmentBtn(MODULE_Common_Enum.Equip);
		this._equipmentBtn.init(this.ResBase.getNode("equipmentBtn"));
		this._equipmentBtn.setNameLabel(this.ResBase.getComponent("equipment_lb_name", cc.Label), this.ResBase.getComponent("equipment_red_lb", cc.Label));

		this._crystalBtn = new BottomMenuCrystalBtn(MODULE_Common_Enum.CrystalTower);
		this._crystalBtn.init(this.ResBase.getNode("crystalBtn"));
		this._crystalBtn.setNameLabel(this.ResBase.getComponent("crystal_lb_name", cc.Label), this.ResBase.getComponent("crystal_red_lb", cc.Label));

		this._bagBtn = new BottomMenuBagBtn(MODULE_Common_Enum.Bag);
		this._bagBtn.init(this.ResBase.getNode("bagBtn"));
		this._bagBtn.setNameLabel(this.ResBase.getComponent("bag_lb_name", cc.Label), this.ResBase.getComponent("bag_red_lb", cc.Label));
	
		this._campaignBtn = new BottomMenuCampaignBtn(MODULE_Common_Enum.Campaign);
		this._campaignBtn.init(this.ResBase.getNode("campaignBtn"));
		this._campaignBtn.setNameLabel(this.ResBase.getComponent("campaign_lb_name", cc.Label), this.ResBase.getComponent("campaign_red_lb", cc.Label));

		this._adventure_lb_name = this.ResBase.getNode("adventure_lb_name");
	    this._hero_lb_name = this.ResBase.getNode("hero_lb_name");
	    this._bag_lb_name = this.ResBase.getNode("bag_lb_name");


		//审核服配置 主界面底部
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
		    this._btnStore.add(MODULE_Common_Enum.Risk, this._adventureBtn);
			this._btnStore.add(MODULE_Common_Enum.Hero, this._heroBtn);
			this._btnStore.add(MODULE_Common_Enum.Bag, this._bagBtn);
		}else {
			this._btnStore.add(MODULE_Common_Enum.Risk, this._adventureBtn);
		    this._btnStore.add(MODULE_Common_Enum.Hero, this._heroBtn);
		    // this._btnStore.add(MODULE_Common_Enum.Equip, this._equipmentBtn);
		    this._btnStore.add(MODULE_Common_Enum.CrystalTower, this._crystalBtn);
		    this._btnStore.add(MODULE_Common_Enum.Bag, this._bagBtn);
		    this._btnStore.add(MODULE_Common_Enum.Campaign, this._campaignBtn);
		}

		this._layout.updateLayout();
	}

	public addRedEvent() {
		let state = CommonModule.Ins.state;

		//审核服配置 对应按钮配置
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
		    this._adventureBtn.open(state == this._adventureBtn.module);
			this._heroBtn.open(state == this._heroBtn.module);
			this._bagBtn.open(state == this._bagBtn.module);

			this._adventure_lb_name.color = new cc.Color(255, 255, 255, 255);
			this._hero_lb_name.color = new cc.Color(255, 255, 255, 255);
			this._bag_lb_name.color = new cc.Color(255, 255, 255, 255);

		}else {
			this._adventureBtn.open(state == this._adventureBtn.module);
			this._heroBtn.open(state == this._heroBtn.module);
			// this._equipmentBtn.open(state == this._equipmentBtn.module);
			this._crystalBtn.open(state == this._crystalBtn.module);
			this._bagBtn.open(state == this._bagBtn.module);
			this._campaignBtn.open(state == this._campaignBtn.module);
		}
	}

	public updateView(...args: any) {
		super.updateView(args);

		this.onSelectHandler(CommonModule.Ins.state);
	}

	/**
	 * @description: 选择列表
	 * @param {type}
	 * @return:
	 */
	// private onSelectHandler(target: BottomMenuBaseSubBtn) {
	private onSelectHandler(module: MODULE_Common_Enum) {
		if (this._curSelectBtn != null) {
			if (this._curSelectBtn.module == module) {
				return;
			}

			this._curSelectBtn.isSelect = false;
		}

		let newBtn = this._btnStore[module];
		if (newBtn != null) {
			this._curSelectBtn = newBtn;
			this._curSelectBtn.isSelect = true;

			// this._doMoveTween(this._curSelectBtn.root.position);
		}
	}

	private _btnClick(target: BottomMenuBaseSubBtn, args: [boolean]) {
		// if (this._curSelectBtn == target) return;
		let isForce = args[0] ?? false;

		CommonModule.Ins.switchMainState(target.module, isForce);

		AudioMgr.Ins.vibrateShort()
	}

	protected addEvents() {
		this._heroBtn.addListener(BottomMenuViewEventType.Click, this._btnClick, this);
		// this._equipmentBtn.addListener(BottomMenuViewEventType.Click, this._btnClick, this);
		this._crystalBtn.addListener(BottomMenuViewEventType.Click, this._btnClick, this);
		this._adventureBtn.addListener(BottomMenuViewEventType.Click, this._btnClick, this);
		this._bagBtn.addListener(BottomMenuViewEventType.Click, this._btnClick, this);
		this._campaignBtn.addListener(BottomMenuViewEventType.Click, this._btnClick, this);

		CommonModule.Ins.addListener(CommonModuleEventType.SwitchMainViewSubView, this.switchSubViewHandler, this);
		CommonModule.Ins.addListener(CommonModuleEventType.BeforeRestart, this._beforeRestart, this)
	}

	protected removeEvents() {

		this._heroBtn.removeListener(BottomMenuViewEventType.Click, this._btnClick, this);
		// this._equipmentBtn.removeListener(BottomMenuViewEventType.Click, this._btnClick, this);
		this._crystalBtn.removeListener(BottomMenuViewEventType.Click, this._btnClick, this);
		this._adventureBtn.removeListener(BottomMenuViewEventType.Click, this._btnClick, this);
		this._bagBtn.removeListener(BottomMenuViewEventType.Click, this._btnClick, this);
		this._campaignBtn.removeListener(BottomMenuViewEventType.Click, this._btnClick, this);

		CommonModule.Ins.removeListener(CommonModuleEventType.BeforeRestart, this._beforeRestart, this)
		CommonModule.Ins.removeListener(CommonModuleEventType.SwitchMainViewSubView, this.switchSubViewHandler, this);
	}

	/**切换子界面 */
	private switchSubViewHandler(target: CommonModule, args: any[]): void {
		this.onSelectHandler(CommonModule.Ins.state);
	}

	public removeRedEvent() {
		this._heroBtn.removeEvents();
		// this._equipmentBtn.removeEvents();
		this._crystalBtn.removeEvents();
		this._bagBtn.removeEvents();
		this._campaignBtn.removeEvents();
	}

	private _beforeRestart() {
		this._adventureBtn.removeEvents();
		this._heroBtn.removeEvents();
		// this._equipmentBtn.removeEvents();
		this._crystalBtn.removeEvents();
		this._bagBtn.removeEvents();
		this._campaignBtn.removeEvents();
		this.removeEvents();
	}

}
