/*
 * @Author: yg
 * @Date: 2022/04/26
 * @Description: 主公主界面
 */

import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { ViewStackComponent } from "../../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { BagModuleEventType } from "../../bag/types/BagModuleEventType";
import { SummonerDestinySubView } from "../subViews/SummonerDestinySubView";
import { SummonerUpLevelSubView } from "../subViews/SummonerUpLevelSubView";
import { SummonerModule } from "../SummonerModule";
import { SummonerModuleEventType } from "../types/SummonerModuleEventType";

export interface ISummonerMainPanelData {
	viewType?: SummonerSubViewType;
}

export enum SummonerSubViewType {
	/**培养 */
	UpLevel,
	/**天命 */
	Destiny,
}

@RefClass
export class SummonerMainPanel extends BasePanel {
	private _title_l: cc.Label;
	private _title_r: cc.Label;
	private _tabBar: TabBarComponent;
	private _subViewContent: ViewStackComponent;

	private _param: ISummonerMainPanelData;

	private _curViewType: SummonerSubViewType;

	public constructor() {
		super();
		this.skinName = "summoner/prefabs/summonerMainPanel";
	}

	public init(root: cc.Node): void {
		super.init(root);
		this._title_l = this.ResBase.getComponent("title_l", cc.Label);
		this._title_r = this.ResBase.getComponent("title_r", cc.Label);
		this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent);
		this._tabBar.onItemSelectCallback = this._openSubView.bind(this);
		this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
	}

	private _initTabbar(): void {
		let icon = ResPathUtils.getCommonTexturePath('tab/common_yq_0');
		let listDatas: ITabBarItemData[] = [
			{ index: SummonerSubViewType.UpLevel, text: '培养', icon: icon },
		];
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SummonerDestiny, false).allow) {
			listDatas.push({ index: SummonerSubViewType.Destiny, text: '兵法', icon: icon });
		}
		this._tabBar.setData(listDatas);
	}

	protected addEvents(): void {
		super.addEvents();

		BagModule.Ins.addListener(BagModuleEventType.Update, this._updateRed, this);
		SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerInfoUpdate, this._updateRed, this);
	}

	protected removeEvents(): void {
		super.removeEvents();

		BagModule.Ins.removeListener(BagModuleEventType.Update, this._updateRed, this);
		SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerInfoUpdate, this._updateRed, this);
	}

	public updateView(arg?: ISummonerMainPanelData): void {
		super.updateView(arg);
		this._param = arg;

		this._initTabbar();
		let trueType = this._getValidType(arg?.viewType ?? SummonerSubViewType.UpLevel);
		this._tabBar.setIndex(trueType);
		this._updateRed();
	}

	private _updateRed(): void {
		let upLevelRed = SummonerModule.Ins.checkCanUpLevelOrUpSection();
		this._updateNodeRed(this._tabBar.node.children[0], upLevelRed);

		let destinyRed = SummonerModule.Ins.checkDestinyActive();
		this._updateNodeRed(this._tabBar.node.children[1], destinyRed);
	}

	private _updateNodeRed(node: cc.Node, red: boolean): void {
		if (!node) return;

		node.getChildByName('noticeNode').active = red;
	}

	private _getValidType(type: SummonerSubViewType): SummonerSubViewType {
		let index = this._tabBar.data.findIndex((value) => value.index == type);
		return index == -1 ? SummonerSubViewType.UpLevel : type;
	}

	private _openSubView(index: number, data?: ITabBarItemData): void {
		if (index == this._curViewType) return;
		this._curViewType = index;

		// 打开相应界面
		switch (this._curViewType) {
			case SummonerSubViewType.UpLevel: {
				this._title_l.string = i18n('培');
				this._title_r.string = i18n('养');
				this._subViewContent.open(SummonerUpLevelSubView);
				break;
			}
			case SummonerSubViewType.Destiny: {
				this._title_l.string = i18n('兵');
				this._title_r.string = i18n('法');
				this._subViewContent.open(SummonerDestinySubView);
				break;
			}
		}
	}

	protected onClose(): void {
		super.onClose();
		this._curViewType = undefined;
	}

	public destroy(): void {
		if (this._subViewContent != null) {
			this._subViewContent.dispose();
			this._subViewContent = null;
		}

		super.destroy();
	}
}
