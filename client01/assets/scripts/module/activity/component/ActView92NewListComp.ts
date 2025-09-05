import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR, PerformType } from "../../../core/constant/ClientEnum";
import { GameMgr } from "../../../core/manager/GameMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonIconWithNumComponent, ICommonIconWithNumData } from "../../common/component/CommonIconWithNumComponent";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";

export interface ActView92NewListCompData {
	actCode: number;
	index: number;
}

const ActCodeMap2Info: { [actCode: number]: { name: string; cardIcon: string; bg: string } } = {
	[EActivityType_Activity_Enum.WholeLifeCard]: { name: "尊享终生卡", cardIcon: "activity/ui/92/92Small/huodong_icon_zsk", bg: "activity/ui/92/huodong_img_dizsk" }, // 终生卡
	[EActivityType_Activity_Enum.MonthCard]: { name: "尊享月卡", cardIcon: "activity/ui/92/92Small/huodong_icon_yk", bg: "activity/ui/92/huodong_img_diyk" }, // 月卡
	[EActivityType_Activity_Enum.MonthCard1009]: { name: "尊享周卡", cardIcon: "activity/ui/92/92Small/huodong_icon_zk", bg: "activity/ui/92/huodong_img_dizk" }, // 周卡
	// [EActivityType_Activity_Enum.WholeLifeCard1092]: { name: "免费卡", cardIcon: "activity/ui/92/92Small/huodong_icon_zk" }, // 免费卡
};

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView92NewListComp extends BaseComponent {
	@property(cc.Node)
	desc_01_gp: cc.Node = undefined;

	@property(cc.Node)
	desc_02_gp: cc.Node = undefined;

	@property(GameSprite)
	bg_img: GameSprite = undefined;

	@property(GameSprite)
	card_img: GameSprite = undefined;

	@property(cc.Label)
	desc_01_lb: cc.Label = undefined;

	@property(cc.Label)
	desc_02_lb: cc.Label = undefined;

	@property(cc.Label)
	desc_03_lb: cc.Label = undefined;

	@property(cc.Node)
	count_down_gp: cc.Node = undefined;

	@property(cc.Label)
	count_down_lb: cc.Label = undefined;

	@property(ListView)
	reward_list: ListView = undefined;

	@property(GameSprite)
	resource_bg: GameSprite = undefined;

	@property(ListView)
	resource_list: ListView = undefined;

	@property(cc.Label)
	reward_tip_lb: cc.Label = undefined;

	@property(CommonButtonComponent)
	get_btn: CommonButtonComponent = undefined;

	@property(cc.Label)
	name_lb: cc.Label = undefined;

	@property(cc.Node)
	red_point_img: cc.Node = undefined;

	private _data: ActView92NewListCompData;
	private _dirty = false;
	public index = 0;
	set data(data: ActView92NewListCompData) {
		this._data = data;
		this._dirty = true;
	}
	get data() {
		return this._data;
	}

	protected onLoad() {
		this.reward_list.setItemComponent(BaseItem);
		this.reward_list.item.getComponent(BaseItem).touchEnable = true;
		this.reward_list.item.getComponent(BaseItem).actionType = EntityActionType.Detial;

		this.resource_list.setItemComponent(CommonIconWithNumComponent);
	}

	protected onEnable(): void {
		this.get_btn.addListener(BtnEventType.OnTouchEnd, this._onGetBtnTouchEndHandler, this);
	}

	protected onDisable(): void {
		this.get_btn.removeListener(BtnEventType.OnTouchEnd, this._onGetBtnTouchEndHandler, this);
	}

	private _onGetBtnTouchEndHandler() {
		if (this._data.actCode == EActivityType_Activity_Enum.MonthCard || this._data.actCode == EActivityType_Activity_Enum.MonthCard1009) {
			this.btnFunc9();
		} else if (this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard || this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard1092) {
			this.btnFunc92();
		}
	}

	//终生卡
	btnFunc92() {
		let code = this._data.actCode;
		let info = ActivityModule.Ins.getInfo(code);
		let data = ActivityModule.Ins.getData(code);
		let buyDt = data.isBuy;

		if (this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard1092) {
			if (!data.isGift) {
				ActivityModule.Ins.getCommonReward({ code: this._data.actCode });
			}
			return;
		}

		if (buyDt) {
			if (data.isGift) {
				PopMgr.Ins.show(i18n("已领取"));
			} else {
				ActivityModule.Ins.getCommonReward({ code: this._data.actCode });
			}
		} else {
			this.purchaseMonthCard(this._data.actCode, info.config[0]);
		}
	}

	//月卡
	btnFunc9() {
		let code = this._data.actCode;
		let info = ActivityModule.Ins.getInfo(code);
		let infoContent = JSON.parse(info.content);
		let data = ActivityModule.Ins.getData(code);

		if (!info || !data) {
			console.error("没有活动数据，code:", code);
		}
		let buyDt = data.buyDt;

		if (data.buyDt && this.checkCardHasPass(infoContent[1], buyDt)) {
			//买了
			if (data.giftDt) {
				PopMgr.Ins.show(i18n("已领取"));
				return;
			}

			ActivityModule.Ins.getCommonReward({ code: this._data.actCode });
		} else {
			this.purchaseMonthCard(this._data.actCode, info.config[0]);
		}
	}

	public purchaseMonthCard(code: number, goodId: number) {
		let info = ActivityModule.Ins.getInfo(code);
		let monthCard = RechargeModule.Ins.getGoodInfo(goodId);
		if (monthCard) {
			let infoContent = info.content;
			let Reward = {
				[EActivityType_Activity_Enum.WholeLifeCard]: 1,
				[EActivityType_Activity_Enum.MonthCard]: 2,
				[EActivityType_Activity_Enum.MonthCard1009]: 2,
				[EActivityType_Activity_Enum.WholeLifeCard1092]: 4,
			};
			let arr = JSON.parse(infoContent)[Reward[code]];

			let ext = {
				activityType: String(code),
				code: code,
				productName: info.productName,
				reward: arr,
			};
			//{ activityType: String(code), code: code }

			RechargeMgr.Ins.purchase(monthCard, 2, String(code), JSON.stringify(ext), ext);
		} else {
			PopMgr.Ins.show(i18n("尚未获取信息，请稍后再试"));
		}
	}

	protected update(dt: number): void {
		if (this._dirty) {
			this._dirty = false;

			let info = ActivityModule.Ins.getInfo(this._data.actCode);
			let data = ActivityModule.Ins.getData(this._data.actCode);

			this.updateBaseInfo();
			this.updateDesc(info.config);
			this.updateReward(info.config, data);
			this.updateResourceAndCountDown(info.config, data);
			this.updateBtn(info.config, data);
			this.updateRedPoint(info.config, data);
		}
	}

	private updateBaseInfo() {
		let curActInfo = ActCodeMap2Info[this._data.actCode];
		this.name_lb.string = i18n(curActInfo.name);
		this.card_img.source = curActInfo.cardIcon;
		this.bg_img.source = curActInfo.bg;
	}

	private updateDesc(infoContent: any) {
		//就两种，  1.挂机时间上限增加xx小时
		//2.挂机铜钱收益增加xx%
		let buff1 = "";
		let buff2 = "";
		if (this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard || this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard1092) {
			buff1 = infoContent[2] > 0 ? i18n`挂机时间上限增加${infoContent[2] / 3600}小时` : "";
			buff2 = infoContent[3] > 0 ? i18n`挂机铜钱收益增加${(infoContent[3] / 1000) * 100}%` : "";
		} else if (this._data.actCode == EActivityType_Activity_Enum.MonthCard || this._data.actCode == EActivityType_Activity_Enum.MonthCard1009) {
			buff1 = infoContent[4] > 0 ? i18n`挂机时间上限增加${infoContent[4] / 3600}小时` : "";
			let haveAd = SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1;
			let str: string = haveAd ? "无需观看视频即可获得奖励" : ``;
			buff2 = infoContent[5] > 0 ? i18n`挂机铜钱收益增加${(infoContent[5] / 1000) * 100}%` : str;
		}

		if (!buff1) {
			this.desc_01_gp.active = false;
		} else {
			this.desc_01_gp.active = true;
			this.desc_01_lb.string = buff1;
		}

		if (!buff2) {
			this.desc_02_gp.active = false;
		} else {
			this.desc_02_gp.active = true;
			this.desc_02_lb.string = buff2;
		}

		if (!buff1 && !buff2) {
			this.desc_03_lb.string = "";
		} else {
			if (this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard) {
				this.desc_03_lb.node.color = ColorUtils.hexToCCColor(0xCB71DE);
				this.desc_03_lb.string = i18n("激活享永久权益:");
			} else if (EActivityType_Activity_Enum.MonthCard) {
				this.desc_03_lb.node.color = ColorUtils.hexToCCColor(0xE2A658);
				this.desc_03_lb.string = i18n("激活享权益:");
			} else if (EActivityType_Activity_Enum.MonthCard1009){
				this.desc_03_lb.node.color = ColorUtils.hexToCCColor(0x58A5E1);
				this.desc_03_lb.string = i18n("激活享权益:");
			}
		}
	}

	/**
	 * 更新奖励
	 * @param infoContent
	 * @param actData
	 */
	private updateReward(infoContent: any, actData: any) {
		let num = infoContent[1];
		let isBuy = 0;

		if (this._data.actCode == EActivityType_Activity_Enum.MonthCard || this._data.actCode == EActivityType_Activity_Enum.MonthCard1009) {
			isBuy = this.checkCardHasPass(num, actData.buyDt);
		} else {
			isBuy = actData.isBuy;
		}

		let Reward = null;
		if (isBuy) {
			//买过，将下面更新为每日领取的东西
			Reward = {
				[EActivityType_Activity_Enum.WholeLifeCard]: infoContent[4],
				[EActivityType_Activity_Enum.MonthCard]: infoContent[3],
				[EActivityType_Activity_Enum.MonthCard1009]: infoContent[3],
				[EActivityType_Activity_Enum.WholeLifeCard1092]: infoContent[4],
			};
		} else {
			//显示立即获得的东西
			Reward = {
				[EActivityType_Activity_Enum.WholeLifeCard]: infoContent[1],
				[EActivityType_Activity_Enum.MonthCard]: infoContent[2],
				[EActivityType_Activity_Enum.MonthCard1009]: infoContent[2],
				[EActivityType_Activity_Enum.WholeLifeCard1092]: infoContent[4],
			};
		}

		let rewardList = [];
		Reward[this._data.actCode]?.forEach((value) => {
			let data = {
				type: value[0],
				code: value[1],
				num: value[2],
			};
			rewardList.push(data);
		});
		this.reward_list.dataProvider = rewardList;
	}

	private updateResourceAndCountDown(infoContent: any, actData: any) {
		let isBuy = 0;

		if (this._data.actCode == EActivityType_Activity_Enum.MonthCard || this._data.actCode == EActivityType_Activity_Enum.MonthCard1009) {
			let num = infoContent[1];
			isBuy = this.checkCardHasPass(num, actData.buyDt);
		} else {
			isBuy = actData.isBuy;
		}

		this.count_down_gp.active = false;
		this.resource_list.node.active = false;
		this.reward_tip_lb.node.active = false;

		if (isBuy) {
			if (this._data.actCode == EActivityType_Activity_Enum.MonthCard || this._data.actCode == EActivityType_Activity_Enum.MonthCard1009) {
				this.count_down_gp.active = true;

				let time = infoContent[1];
				let serverTime = TimerManager.Ins.getServerTime();
				let buyTime = this.getReallyTime(GameMgr.Ins.changeLocalTime(actData.buyDt));
				let passDay = Math.floor((serverTime - buyTime) / (24 * 60 * 60));
				this.count_down_lb.string = i18n`${time - passDay}天`;
			} else {
				this.reward_tip_lb.node.active = true;
				this.reward_tip_lb.string = i18n("每日可领");
				this.reward_tip_lb.node.x = 50;
			}
		} else {
			this.resource_list.node.active = true;
			this.reward_tip_lb.node.active = true;

			let costList = [];
			let everyReward = {
				[EActivityType_Activity_Enum.WholeLifeCard]: infoContent[4],
				[EActivityType_Activity_Enum.MonthCard]: infoContent[3],
				[EActivityType_Activity_Enum.MonthCard1009]: infoContent[3],
				[EActivityType_Activity_Enum.WholeLifeCard1092]: infoContent[4],
			};
			everyReward[this._data.actCode]?.forEach((value, index) => {
				let data: ICommonIconWithNumData = {
					typeCodeNum: value,
					showBackground: true,
				};
				costList.push(data);
			});
			this.resource_list.dataProvider = costList;

			this.reward_tip_lb.string = i18n("每日可领：");
			this.reward_tip_lb.node.x = -40;
		}

		// 底图
		if (this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard) {
			this.resource_bg.source = "activity/ui/92/92Small/huodong_img_ziditiao";
		} else {
			this.resource_bg.source = "activity/ui/92/92Small/huodong_img_hongditiao";
		}
	}

	/**
	 * 更新按钮
	 * @param infoContent
	 * @param actData
	 */
	updateBtn(infoContent: any, actData: any) {
		if (this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard || this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard1092) {
			if (this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard) {
				if (actData.isBuy) {
					this.get_btn.string = actData.isGift ? i18n("已领取") : i18n("领取");
				} else {
					let shopConfig = RechargeModule.Ins.getGoodInfo(infoContent[0]);
					this.get_btn.string = LanguageUtils.getInstance().getPriceTextByLan(shopConfig.price);
				}
			} else {
				this.get_btn.string = actData.isGift ? i18n("已领取") : i18n("领取");
			}
		} else if (this._data.actCode == EActivityType_Activity_Enum.MonthCard || this._data.actCode == EActivityType_Activity_Enum.MonthCard1009) {
			let dayNum = infoContent[1];
			if (actData?.buyDt && this.checkCardHasPass(dayNum, actData.buyDt)) {
				this.get_btn.string = actData.giftDt ? i18n("已领取") : i18n("领取");
			} else {
				let cardInfo = RechargeModule.Ins.getGoodInfo(infoContent[0]);
				this.get_btn.string = LanguageUtils.getInstance().getPriceTextByLan(cardInfo.price);
			}
		}

		if (this.get_btn.string == i18n("已领取")) {
			this.get_btn.color = BTN_COLOR.GRAY;
		} else if (this.get_btn.string == i18n("领取")) {
			this.get_btn.color = BTN_COLOR.BLUE;
		} else {
			this.get_btn.color = BTN_COLOR.YELLOW;
		}
	}

	/**
	 * 红点检测
	 */
	private updateRedPoint(infoContent: any, actData: any) {
		this.red_point_img.active = false;

		return;
		if (this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard) {
			if (actData.isBuy && !actData.isGift) {
				let pos = new cc.Vec3(75, 19);
				this.red_point_img.active = true;
			} else {
				this.red_point_img.active = false;
			}
		} else if (this._data.actCode == EActivityType_Activity_Enum.MonthCard || this._data.actCode == EActivityType_Activity_Enum.MonthCard1009) {
			let dayNum = infoContent[1];

			if (actData.buyDt && !actData.giftDt && this.checkCardHasPass(dayNum, actData.buyDt)) {
				this.red_point_img.active = true;
			} else {
				this.red_point_img.active = false;
			}
		} else {
			this.red_point_img.active = false;
		}
	}

	/**检查活动是否过期(过期返回false) */ //dayNum;卡的总时间  buyDt:购买成功的时间戳
	checkCardHasPass(dayNum: number, buyDt: number) {
		if (this._data.actCode == EActivityType_Activity_Enum.WholeLifeCard) {
			let data = ActivityModule.Ins.getData(this._data.actCode);
			return data.isBuy;
		}

		let time = dayNum;
		//当前时间
		let serverTime = TimerManager.Ins.getServerTime(false);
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
