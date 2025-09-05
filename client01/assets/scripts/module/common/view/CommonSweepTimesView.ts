import { BaseItem } from "../../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../../component/ui/item/MultOptGroup";
import { MultOptGroupTypes } from "../../../component/ui/item/MultOptGroupTypes";
import { ListView } from "../../../component/ui/list/ListView";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../component/CommonButtonComponent";
import { IEntityData } from "../entites/base/IEntityData";
import { RewardList } from "../entites/base/RewardList";
import { IEntityDataLoader } from "../entites/loader/IEntityDataLoader";

export interface CommonSweepTimesData {
	maxNum: number; // 次数上限
	tips?: string; // 富文本提示语
	rewardList: RewardList; // 单次扫荡的奖励
	SweepCB: (num: number) => void; // 确定回调
}

@RefClass
export class CommonSweepTimesView extends BasePanel {
	private rtxt_tip: cc.RichText;
	private _lb_num: cc.EditBox;
	private _gp_num_choose: MultOptGroup;
	private _btn_cancle: CommonButtonComponent;
	private _btn_confirm: CommonButtonComponent;
	private gp_reward: ListView;

	private _data: CommonSweepTimesData;
	private curTime: number;
	private oneTimeReward: IEntityData[] = [];

	constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath("view/common_sweep_times_view");
	}

	public init(root: cc.Node) {
		super.init(root);
		this.rtxt_tip = this.ResBase.getComponent("rtxt_tip", cc.RichText);
		this._lb_num = this.ResBase.getComponent("lb_num", cc.EditBox);
		this._gp_num_choose = this.ResBase.getComponent("gp_num_choose", MultOptGroup);
		this._btn_cancle = this.ResBase.getComponent("btn_cancle", CommonButtonComponent);
		this._btn_confirm = this.ResBase.getComponent("btn_confirm", CommonButtonComponent);
		this.gp_reward = this.ResBase.getComponent("gp_reward", ListView);
		this.gp_reward.setItemComponent(BaseItem);
	}

	public initRunData(params: CommonSweepTimesData) {
		super.initRunData(params);
		if (params.maxNum <= 0) {
			this.close();
			return;
		}
		this._data = params;

		this.oneTimeReward.length = 0;
		params.rewardList.entites.forEach((loader: IEntityDataLoader) => {
			let tempData: IEntityData = {
				type: loader.type,
				code: loader.code,
				num: loader.num,
			};
			this.oneTimeReward.push(tempData);
		});

		this._gp_num_choose.min = 1;
		this._gp_num_choose.max = this._data.maxNum;
		//要先设定最大最小之后才能正确赋值
		this._gp_num_choose.num = 1;
		this.setValueTo(1);

		this.rtxt_tip.string = params.tips ?? "";
	}

	protected addEvents() {
		super.addEvents();
		this._gp_num_choose.addListener(MultOptGroupTypes.NumberChanged, this.onNumberChanged, this);
		this._btn_confirm.addListener(BtnEventType.OnTouchTap, this.onBtnComfirmTap, this);
		this._btn_cancle.addListener(BtnEventType.OnTouchTap, this.close.bind(this), this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._gp_num_choose.removeListener(MultOptGroupTypes.NumberChanged, this.onNumberChanged, this);
		this._btn_confirm.removeListener(BtnEventType.OnTouchTap, this.onBtnComfirmTap, this);
		this._btn_cancle.clearListeners();
	}

	public onNumberChanged(source: any, args: any[]) {
		this.setValueTo(args[0]);
	}

	public updateView(params: CommonSweepTimesData) {
		super.updateView(params);
	}

	private setValueTo(value: number) {
		if (value > this._data.maxNum) {
			value = this._data.maxNum;
		}
		if (value < 1) {
			value = 1;
		}
		this._lb_num.string = value.toString();

		this.curTime = value;
		this.updateReward();
	}

	/**
	 * 更新奖励，根据当前次数计算奖励数量
	 */
	private updateReward() {
		let dataProvider: IEntityData[] = this.gp_reward.dataProvider;
		if (!this.gp_reward?.dataProvider) {
			return;
		}
		dataProvider.length = 0;

		this.oneTimeReward.forEach((data: IEntityData) => {
			let tempData: IEntityData = {
				type: data.type,
				code: data.code,
				num: data.num * this.curTime,
			};
			dataProvider.push(tempData);
		});

		this.gp_reward.dataProvider = dataProvider;
	}

	private onBtnComfirmTap() {
		if (this._data && this._data.SweepCB) {
			this._data.SweepCB(this.curTime);
			this.close();
		}
	}
}
