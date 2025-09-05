import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { CommonRankAndRewardPanelData, IRankCommonConfig, ViewTypeToTabbar, viewTypeToView } from "../types/RankEnumType";
import { ViewStackComponent } from "../../../core/view/compoment/ViewStackComponent";
import { RankConfig } from "../RankConfig";
import { LogMgr } from "../../../extension/log/LogMgr";
import { ObjectUtils } from "../../../extension/utils/ObjectUtils";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";

@RefClass
export class CommonRankAndRewardPanel extends BasePanel {
	private _gp_content: ViewStackComponent;
	private _tabbar: TabBarComponent;
	private _closeBtn: CommonButtonComponent;

	private configs: Array<IRankCommonConfig>;
	private _curSelectIndex: number = -1;

	public constructor() {
		super();
		this.skinName = "rank/prefabs/view/commonRankAndRewardPanel";
	}

	public init(root: cc.Node): void {
		super.init(root);
		this._gp_content = this.ResBase.getComponent("gp_content", ViewStackComponent);
		this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
		this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
	}

	public initRunData(): void {
		super.initRunData();
		this.configs = undefined;
		this._curSelectIndex = -1;
	}

	protected addEvents(): void {
		super.addEvents();
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
	}

	private _initTabbar() {
		let data: ITabBarItemData[] = [];
		console.log("this.configs", this.configs);
		for (let i = 0; i < this.configs.length; i++) {
			let config = this.configs[i];
			let tabbarData = config.tabbarData;
			if (!tabbarData) {
				tabbarData = ObjectUtils.deepClone(ViewTypeToTabbar[config.viewType]);
				config.tabTxt && (tabbarData.text = config.tabTxt);
			}
			tabbarData.background = "friend/ui/renwu_btn1.png";
			tabbarData.backgroundSelected = "friend/ui/renwu_btn1_se.png";
			data.push(tabbarData);
		}
		data.forEach((e, index) => {
			e.index = index;
		});
		this._tabbar.setData(data);
		this._tabbar.onItemSelectCallback = this._updateTab.bind(this);
	}

	private _updateTab(index: number, data?: ITabBarItemData): void {
		if (index == this._curSelectIndex) {
			return;
		}

		this.updateView();
	}

	public updateView(params?: CommonRankAndRewardPanelData): void {
		if (!this.configs && params) {
			this.configs = params.viewConfig ?? RankConfig[params.configName];
			if (!this.configs) return;
			if (this.configs.length > 1) {
				this._tabbar.node.active = true;
				let index = params.selectIndex != undefined ? params.selectIndex : 0;
				this._initTabbar();
				this._tabbar.setIndex(index);
				//setIndex 会再刷新一次 可以直接返回
				return;
			} else {
				this._tabbar.node.active = false;
				this._tabbar.currentIndex = 0;
				this._gp_content.node.x = -25;
				this._closeBtn.node.x = 285;
			}
		}

		if (!this.configs) return;

		let index = (this._curSelectIndex = this._tabbar.currentIndex);
		let viewClass = this.configs[index].viewClass;
		if (!viewClass) viewClass = viewTypeToView[this.configs[index].viewType];
		if (!viewClass) {
			LogMgr.logError("未找到界面");
			return;
		}

		// if (!this._gp_content.isOpen(viewClass)) {
		//     this._gp_content.open(viewClass, this.configs[index])
		// }

		this._gp_content.open(viewClass, this.configs[index]);
	}
}
