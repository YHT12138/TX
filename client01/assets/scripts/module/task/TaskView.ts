import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { NoticeType } from "../notice/NoticeType";
import { ViewStackComponent } from "../../core/view/compoment/ViewStackComponent";
import { DailyTaskView } from "./DailyTaskView";
import { AchievementTaskView } from "./AchievementTaskView";
import { WeeklyTaskView } from "./WeeklyTaskView";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { TaskViewType } from "./types/TaskViewType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { PerformType } from "../../core/constant/ClientEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";

@RefClass
export class TaskView extends BasePanel {
	private static readonly BREATHING_LIGHT_TINE: number = 0.8;

	public bottomTabbar: TabBarComponent;
	public titleLb: cc.Label;
	public titleLb2: cc.Label;
	public backBtn: CommonButtonComponent;
	private gp_content: ViewStackComponent;

	// 当前选中
	private curSelectIndex: TaskViewType = TaskViewType.None;

	constructor() {
		super();
		this.skinName = "task/prefabs/view/taskView";
	}

	public init(root: cc.Node) {
		super.init(root);

		this.bottomTabbar = this.ResBase.getComponent("bottomTabbar", TabBarComponent);
		this.gp_content = this.ResBase.getComponent("gp_content", ViewStackComponent);
		this.titleLb = this.ResBase.getComponent("titleLb", cc.Label);
		this.titleLb2 = this.ResBase.getComponent("titleLb2", cc.Label);
		this.backBtn = this.ResBase.getComponent("backBtn", CommonButtonComponent);
	}

	public initRunData(args?: { task_view: TaskViewType }): void {
		super.initRunData(args);

		this.curSelectIndex = TaskViewType.None;
		this.initTabbar(args?.task_view);
	}

	protected addEvents() {
		super.addEvents();

		this.backBtn.addListener(BtnEventType.OnTouchTap, this._onBackBtnTouchEndHadler, this);

		// NoticeMgr.Ins.addNoticeListener(NoticeType.Task_Daily, this.root, { scale: 0.8, x: -288, y: 414 });
		// NoticeMgr.Ins.addNoticeListener(NoticeType.Task_Weekly, this.root, { scale: 0.8, x: -288, y: 247 });
		// NoticeMgr.Ins.addNoticeListener(NoticeType.Task_SecondAchievemen, this.root, { scale: 0.8, x: -288, y: 80 });
	}

	protected removeEvents() {
		super.removeEvents();

		this.backBtn.removeListener(BtnEventType.OnTouchTap, this._onBackBtnTouchEndHadler, this);

		// NoticeMgr.Ins.removeNoticeListener(NoticeType.Task_Daily);
		// NoticeMgr.Ins.removeNoticeListener(NoticeType.Task_Weekly);
		// NoticeMgr.Ins.removeNoticeListener(NoticeType.Task_SecondAchievemen);
	}

	private _onBackBtnTouchEndHadler() {
		this.close();
	}

	public updateView(param: any) {
		super.updateView(param);
	}

	public onTabbarTap(index: TaskViewType) {
		if (index == this.curSelectIndex) {
			return;
		}

		this.curSelectIndex = index;
		switch (index) {
			case TaskViewType.DailyTask:
				this.titleLb.string = i18n("每");
				this.titleLb2.string = i18n("日任务");
				this.titleLb.node.x = -51.132;
				this.gp_content.open(DailyTaskView);
				break;
			case TaskViewType.Achievement:
				this.titleLb.string = i18n("成");
				this.titleLb2.string = i18n("就");
				this.titleLb.node.x = -2;
				this.gp_content.open(AchievementTaskView);
				break;
			case TaskViewType.WeeklyTask:
				this.titleLb.string = i18n("每");
				this.titleLb2.string = i18n("周任务");
				this.titleLb.node.x = -51.132;
				this.gp_content.open(WeeklyTaskView);
				break;
		}
	}

	private initTabbar(defaultType?: TaskViewType) {
		let data: ITabBarItemData[] = [
			{
				text: "每日任务",
				background: "friend/ui/renwu_btn1.png",
				backgroundSelected: "friend/ui/renwu_btn1_se.png",
				notice: NoticeType.Task_Daily,
				index: TaskViewType.DailyTask,
				noticeParams: { scale: 1, x: 70, y: 28 },
			},

			{
				text: "每周任务",
				background: "friend/ui/renwu_btn1.png",
				backgroundSelected: "friend/ui/renwu_btn1_se.png",
				notice: NoticeType.Task_Weekly,
				index: TaskViewType.WeeklyTask,
				noticeParams: { scale: 1, x: 70, y: 28 },
			},
			{
				text: "成就",
				background: "friend/ui/renwu_btn1.png",
				backgroundSelected: "friend/ui/renwu_btn1_se.png",
				notice: NoticeType.Task_SecondAchievemen,
				index: TaskViewType.Achievement,
				noticeParams: { scale: 1, x: 70, y: 28 },
			},
		];

		//成就里有充值任务 提审不能出来
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
			data.splice(2, 1)
		}

		this.bottomTabbar.onItemSelectCallback = this.onTabbarTap.bind(this);
		this.bottomTabbar.setData(data);
		this.bottomTabbar.setIndex(defaultType ?? TaskViewType.DailyTask, this.onTabbarTap.bind(this));
	}

	public destroy(): void {
		if (this.gp_content != null) {
			this.gp_content.dispose();
			this.gp_content = null;
		}

		super.destroy();
	}
}
