import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { RankShowRewardDataComponent, RankShowRewardDataInfo } from "../components/RankShowRewardDataComponent";
import { RankShowRewardConfig } from "../types/RankEnumType";

@RefClass
export class CommonRankShowRewardView extends BaseView {
	private _content: ScrollerListComponent<RankShowRewardDataInfo>;
	private _title_01: cc.Label;
	private _title_02: cc.Label;
	private top_title_lb: cc.Label;

	private config: RankShowRewardConfig;
	public constructor() {
		super();
		this.skinName = `rank/prefabs/view/commonRankShowRewardView`;
	}

	public init(root: cc.Node) {
		super.init(root, false);
		root.x = 20;
		this._title_01 = this.ResBase.getComponent("title_01", cc.Label);
		this._title_02 = this.ResBase.getComponent("title_02", cc.Label);
		this._content = this.ResBase.getComponent("content", ScrollerListComponent);
		this.top_title_lb = this.ResBase.getComponent("top_title_lb", cc.Label);
		this._content.setItemComponent(RankShowRewardDataComponent);
	}

	public initRunData(args?: any): void {
		super.initRunData();
		this.config = undefined;
	}

	public updateView(params: RankShowRewardConfig) {
		if (!this.config) this.config = params;
		let list = this.config.getRewardList();
		list.forEach((e, index) => {
			e.index = index;
		});
		this._content.dataProvider = list;

		this.top_title_lb.string = i18n(params.titleStr) ?? "---";

		
		this._title_01.string = i18n("成就");
		this._title_02.string = i18n("奖励");
		if (this.config.titleBar) {
			if (this.config.titleBar.title_01) {
				this._title_01.string = this.config.titleBar.title_01;
			}
			if (this.config.titleBar.title_02) {
				this._title_02.string = this.config.titleBar.title_02;
			}
		}
	}
}
