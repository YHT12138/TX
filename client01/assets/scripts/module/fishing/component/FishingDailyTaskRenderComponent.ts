import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TaskProxy } from "../../../proxy/proxy/TaskProxy";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityGetWayType } from "../../common/entites/types/EntityGetWayType";
import { ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { TaskModule } from "../../task/TaskModule";
import { TaskVO } from "../../task/Vos/TaskVO";

const { ccclass, property, executeInEditMode, requireComponent } = cc._decorator;

@ccclass
export class FishingDailyTaskRenderComponent extends BaseComponent implements IListItem {
	index: number;

	@property(GameLabel)
	public lb_desc: GameLabel = undefined;
	@property(GameLabel)
	public lb_title: GameLabel = undefined;
	@property(GameLabel)
	public lb_progress: GameLabel = undefined;
	@property(CommonButtonComponent)
	public btn_getReward: CommonButtonComponent = undefined;
	@property(GameButton)
	public btn_refresh: GameButton = undefined;
	@property(cc.Node)
	public node_star: cc.Node = undefined;
	@property(ListView)
	public rewardList: ListView = undefined;

	private _taskVO: TaskVO;

	protected onEnable(): void {
		this.btn_getReward.addListener(BtnEventType.OnTouchTap, this._onGetReward, this)
		this.btn_refresh.addListener(BtnEventType.OnTouchTap, this._onRefreshTask, this)
	}

	protected onDisable(): void {
		this.btn_getReward.removeListener(BtnEventType.OnTouchTap, this._onGetReward, this)
		this.btn_refresh.removeListener(BtnEventType.OnTouchTap, this._onRefreshTask, this)
	}

	private _onGetReward() {
		if (this._taskVO.isTarget) {
			PopMgr.Ins.addMidMsg(i18n('已领取'))
		} else if (this._taskVO.isDone) {
			TaskModule.Ins.GetTaskReward(this._taskVO.type, this._taskVO.code, true)
		} else {
			PopMgr.Ins.addMidMsg(i18n('任务尚未完成'))
		}
	}

	private _onRefreshTask() {
		if (this._taskVO.isDone) {
			PopMgr.Ins.addMidMsg(i18n('任务已完成无法刷新'))
			return
		}
		let taskRefreshCost: number[][] = JSON.parse(ConstLO.get('FishingRefreshDailyTaskCost').constValue);
		if (!EntityDataLoader.Ins.checkEnough(taskRefreshCost, true, EntityGetWayType.Panel)) {
			return
		}

		let fun1 = ()=>{
			if ( this._taskVO.config.star && this._taskVO.config.star >= 5) {
				let tipsDlgData: ICommonTipsDialogData = {
					clickCB: (ret) => {
						if (ret.type == 1) {
							TaskProxy.Ins.ReplaceFishTaskRequest({ code: this._taskVO.code })
						}
					},
					cb: true,
					commonTips: i18n("当前为5星订单任务，确定要进行替换吗？"),
					source: "FishingDailyTaskRenderComponent2",
				}
				CommonModule.Ins.showCommonTip(tipsDlgData);
			}else{
				TaskProxy.Ins.ReplaceFishTaskRequest({ code: this._taskVO.code })
			}
		}
		
		let tipsDlgData: ICommonTipsDialogData = {
			clickCB: (ret) => {
				if (ret.type == 1) {
					fun1();
				}
			},
			cb: true,
			cost: [[taskRefreshCost[0][0], taskRefreshCost[0][1], taskRefreshCost[0][2]]],
			customTips: i18n("是否确定消耗"),
			costTips: i18n("来进行订单刷新？"),
			source: "FishingDailyTaskRenderComponent",
		}
		CommonModule.Ins.showCommonTip(tipsDlgData);

	}

	set data(value: TaskVO) {
		this._taskVO = value
		this.lb_title.string = value.config.name
		this.lb_desc.string = value.config.desc
		this.lb_progress.string = `${value.key}/${value.target}`
		this.rewardList.setItemComponent(BaseItem)
		this.rewardList.dataProvider = value.config.rewards.entites.cloneJsList()
		let star = this._taskVO.config.star ?? 1;
		for (let i = 0; i < this.node_star.children.length; ++i) {
			if (star >= i + 1) {
				this.node_star.children[i].getComponent(GameSprite).source = 'resources/ui/common/star/common_img_xingxing';
			} else {
				this.node_star.children[i].getComponent(GameSprite).source = 'resources/ui/common/star/common_img_xingxing2';
			}
		}
		if (value.isTarget) {
			this.btn_getReward.color = BTN_COLOR.GRAY;
			this.btn_getReward.string = i18n('已领取');
		} else if (value.isDone) {
			this.btn_getReward.color = BTN_COLOR.YELLOW;
			this.btn_getReward.string = i18n('领 取');
		} else {
			this.btn_getReward.color = BTN_COLOR.GRAY;
			this.btn_getReward.string = i18n('领 取');
		}
		this.btn_getReward.node.getChildByName('red_dot').active = this._taskVO.isDone && !this._taskVO.isTarget
	}
}
