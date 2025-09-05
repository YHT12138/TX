import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GameMgr } from "../../../core/manager/GameMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { RechargeModuleEventType } from "../../recharge/types/RechargeModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActView92NewListComp, ActView92NewListCompData } from "../component/ActView92NewListComp";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

@RefClass
export class ActView92_new extends ActivityBaseView {
	private free_reward_list: ListView;
	private free_get_btn: CommonButtonComponent;
	private free_red_point_img: cc.Node;

	private card_list: ScrollerListComponent<ActView92NewListCompData> = undefined;
	private actCodeArr = [EActivityType_Activity_Enum.WholeLifeCard, EActivityType_Activity_Enum.MonthCard, EActivityType_Activity_Enum.MonthCard1009];

	constructor() {
		super();
		this.skinName = `activity/prefabs/views/ActView92_new`;
	}

	init(root: cc.Node) {
		super.init(root);
		this.card_list = this.ResBase.getComponent("card_list", ScrollerListComponent);
		this.card_list.setItemComponent(ActView92NewListComp);
		this.free_reward_list = this.ResBase.getComponent("free_reward_list", ListView);
		this.free_reward_list.setItemComponent(BaseItem);
		this.free_reward_list.item.getComponent(BaseItem).touchEnable = true;
		this.free_reward_list.item.getComponent(BaseItem).actionType = EntityActionType.Detial;
		this.free_get_btn = this.ResBase.getComponent("free_get_btn", CommonButtonComponent);
		this.free_red_point_img = this.ResBase.getNode("free_red_point_img");
	}

	initRunData(args?: any) {
		super.initRunData(args);
	}

	protected addEvents() {
		super.addEvents();
		this.free_get_btn.addListener(BtnEventType.OnTouchEnd, this._onFreeGetBtnTouchEndHandler, this);

		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
		ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.onOpeDoneHandle, this);
		RechargeModule.Ins.addListener(RechargeModuleEventType.GoodListUpdated, this.updateView, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.free_get_btn.removeListener(BtnEventType.OnTouchEnd, this._onFreeGetBtnTouchEndHandler, this);

		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
		ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.onOpeDoneHandle, this);
		RechargeModule.Ins.removeListener(RechargeModuleEventType.GoodListUpdated, this.updateView, this);
	}

	private onOpeDoneHandle(args1, args2) {
		EntityDataParser.Ins.handleClientRewardAndCost(args2[1].clientReward, null, true);

		// //只要更新按钮
		// let code = this._curCode
		// let info = ActivityModule.Ins.getInfo(code)
		// let data = ActivityModule.Ins.getData(code)
		// let infoContent = JSON.parse(info.content)
		// this.updateRedPoint()
		// this.updateBtnPart(info, data, infoContent)

		this.updateView();
	}

	public updateView(params?: any) {
		super.updateView(params);
		this._updateList();
		this._updateFree();

		this._scrollToArriveItem();
	}

	private _onFreeGetBtnTouchEndHandler() {
		let actData = ActivityModule.Ins.getData(EActivityType_Activity_Enum.WholeLifeCard1092);
		if (!actData.isGift) {
			ActivityModule.Ins.getCommonReward({ code: EActivityType_Activity_Enum.WholeLifeCard1092 });
		} else {
			PopMgr.Ins.show(i18n("已领取"));
		}
	}

	private _updateList() {
		let data: ActView92NewListCompData[] = [];

		this.actCodeArr.forEach((actCode: number, index: number) => {
			data.push({
				actCode: actCode,
				index: index,
			});
		});
		this.card_list.dataProvider = data;
	}

	private _updateFree() {
		let infoContent = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.WholeLifeCard1092);
		let actData = ActivityModule.Ins.getData(EActivityType_Activity_Enum.WholeLifeCard1092);
		let rewards = infoContent.config[4];

		let rewardList = [];
		rewards?.forEach((value) => {
			let data = {
				type: value[0],
				code: value[1],
				num: value[2],
			};
			rewardList.push(data);
		});
		this.free_reward_list.dataProvider = rewardList;

		// 按钮
		let btnLb = "";
		let btnColor = BTN_COLOR.NONE;
		if (actData.isGift) {
			btnLb = i18n("已领取");
			btnColor = BTN_COLOR.GRAY;
		} else {
			btnLb = i18n("领取");
			btnColor = BTN_COLOR.GREEN;
		}
		this.free_get_btn.string = btnLb;
		this.free_get_btn.color = btnColor;

		// 红点
		// this.free_red_point_img.active = !actData.isGift;
		this.free_red_point_img.active = false;
	}

	/**
	 * 滑动到指定item
	 */
	private _scrollToArriveItem() {
		for (let i = 0, len = this.actCodeArr.length; i < len; i++) {
			let actCode = this.actCodeArr[i];
			let actData = ActivityModule.Ins.getData(actCode);
			let infoContent = ActivityModule.Ins.getInfo(actCode);

			if (actCode == EActivityType_Activity_Enum.MonthCard || actCode == EActivityType_Activity_Enum.MonthCard1009) {
				let dayNum = infoContent.config[1];

				if (actData.buyDt && !actData.giftDt && this.checkCardHasPass(dayNum, actData.buyDt)) {
					this.card_list.scrollToIndex(i, 0.3);
					break;
				}
			} else if (actCode == EActivityType_Activity_Enum.WholeLifeCard) {
				if (actData.isBuy && !actData.isGift) {
					this.card_list.scrollToIndex(i, 0.3);
					break;
				}
			}
		}
	}

	/**检查活动是否过期(过期返回false) */ //dayNum;卡的总时间  buyDt:购买成功的时间戳
	checkCardHasPass(dayNum: number, buyDt: number) {
		let time = dayNum;
		//当前时间
		let serverTime = TimerManager.Ins.getServerTime();
		//买的时间
		let reallyTime = this.getReallyTime(GameMgr.Ins.changeLocalTime(buyDt));

		//已经过去的时间
		let passDay = Math.floor((serverTime - reallyTime) / (24 * 60 * 60));

		return time > passDay;
	}

	/**获取购买的时间（取整数天） */
	getReallyTime(buyDt: number) {
		let date = new Date(buyDt * 1000);
		date.setHours(0, 0, 0);
		return Math.floor(date.getTime() / 1000);
	}
}
