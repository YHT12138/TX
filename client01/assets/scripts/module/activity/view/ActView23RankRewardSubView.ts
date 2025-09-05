import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { RankRewardDataInfo } from "../../rank/components/RankRewardDataComponent";
import { ActivityModule } from "../ActivityModule";

@RefClass
export class ActView23RankRewardSubView extends BasePanel {
	private _content: ScrollerListComponent<{}>;
	private _tabbar: TabBarComponent;
	private _curSelectIndex = 0
	private _top_title_lb: cc.Label;
	private _act23Lb: cc.Label;

	private _close_btn: CommonButtonComponent;

	private _code: number = undefined
	private _first: boolean = false
	public constructor() {
		super();
		this.skinName = 'activity/prefabs/views/ActView23RankRewardSubView'
	}

	public init(root: cc.Node) {
		super.init(root);
		this._content = this.ResBase.getComponent("content", ScrollerListComponent);
		this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
		this._top_title_lb = this.ResBase.getComponent("top_title_lb", cc.Label);
		this._act23Lb = this.ResBase.getComponent("act23Lb", cc.Label);
		this._close_btn = this.ResBase.getComponent("close_btn", CommonButtonComponent);
	}

	initRunData() {
		this._curSelectIndex = 0
		this._first = true
	}

	protected addEvents(): void {
		super.addEvents();
		this._close_btn.addListener(BtnEventType.OnTouchTap, this.close, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._close_btn.removeListener(BtnEventType.OnTouchTap, this.close, this);
	}

	private _initTabbar() {
		let data: ITabBarItemData[] = [];
		let config = this._code == 23 ? [i18n('里程榜'), i18n('荣耀榜')] : [i18n('烤鸡榜'), i18n('荣耀榜')]
		for (let i = 0; i < config.length; i++) {
			let info: ITabBarItemData = {
				text: config[i],
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			}
			data.push(info);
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
		this._curSelectIndex = index
		this.updateView(this._code);
	}

	public updateView(args?) {
		this.onCommonRankDataGet(args)
	}

	public onCommonRankDataGet(args?) {
		let dataList: RankRewardDataInfo[] = [];
		let code = args ?? 23
		this._code = code
		let info = ActivityModule.Ins.getInfo(code)

		let a = JSON.parse(info.content)
		let index = this._curSelectIndex + 1
		if (index == 1) {
			index = 2
		}
		else if (index == 2) {
			index = 1
		}
		let rewards = a[index][1]

		rewards.forEach((item) => {
			let rewards = [];
			let configRewards = item[2]
			configRewards.forEach((e) => {
				rewards.push({
					type: e[0],
					code: e[1],
					num: e[2],
				});
			});
			let data = {
				rank: item[1],
				rankUpper: item[0],
				rankLower: item[1],
				rewards: rewards,
			};
			dataList.push({
				rewardInfo: data,
			});
		});

		dataList.sort((itemA, itemB) => {
			return itemA.rewardInfo.rank - itemB.rewardInfo.rank;
		});
		dataList.forEach((e, index) => {
			e.index = index;
		});
		this._content.dataProvider = dataList;

		if (this._curSelectIndex == 0) {
			this._top_title_lb.string = this._code == 23 ? i18n('里程榜') : i18n('烤鸡榜')
			this._act23Lb.string = i18n('每日根据排名获得奖励（邮件发送）')
		}
		else if (this._curSelectIndex == 1) {
			this._top_title_lb.string = i18n('荣耀榜')
			this._act23Lb.string = i18n('活动结束根据排名获得奖励（邮件发送）')
		}
		if (this._first) {
			this._initTabbar()
			this._first = false
		}
	}
}