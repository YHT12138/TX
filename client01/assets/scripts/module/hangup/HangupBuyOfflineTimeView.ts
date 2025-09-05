import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { GameMgr } from "../../core/manager/GameMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../core/utils/LanguageUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { HangUpSystemProxy } from "../../proxy/proxy/HangUpSystemProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { BattleBossDescViewVo } from "../battle/vos/BattleBossDescViewVo";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { RechargeMgr } from "../recharge/RechargeMgr";
import { RechargeModule } from "../recharge/RechargeMoudle";
import { HangUpModule } from "./HangUpModule";
import { HangUpModuleEventType } from "./HangUpModuleEventType";

@RefClass
export class HangupBuyOfflineTimeView extends BasePanel {

	private countdownLb!: cc.Label;
	private lb_curTime!: cc.Label;
	private lb_toTime!: cc.Label;
	private btn_buyTime: CommonButtonComponent;
	private scrolllist : ScrollerListComponent<IEntityData>;

	constructor() {
		super();
		this.skinName = "hangup/prefabs/view/hangupBuyOfflineTimeView";
	}

	
	public init(root: cc.Node) {
		super.init(root);


		this.countdownLb = this.ResBase.getComponent("countdownLb", cc.Label);
		this.lb_curTime = this.ResBase.getComponent("lb_curTime", cc.Label);
		this.lb_toTime = this.ResBase.getComponent("lb_toTime", cc.Label);

		this.btn_buyTime = this.ResBase.getComponent("btn_buyTime", CommonButtonComponent);
	}
	
	private _downCount = 0;
	private _endTime: number;

	//在此处初始化界面数据
	public initRunData(args: BattleBossDescViewVo) {
		super.initRunData();
		
		HangUpSystemProxy.Ins.GetHangUpInfoRequest([]);
	}

	private updateInfo(){
		let info = HangUpModule.Ins.hangupInfo;
		this._endTime = info.hangUpLGDt+info.hangUpLimit;

		if(this._downCount > 0){
			clearInterval(this._downCount);
			this._downCount = 0;
		}

		this.updateLeftTime();
		this.updateTimeAdd();
	}

	private _buyInfo = undefined

	private updateTimeAdd(){
		this._buyInfo = undefined;
		let info = HangUpModule.Ins.hangupInfo;
		let actInfo = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.HangUpGain);
		let actData = ActivityModule.Ins.getData(EActivityType_Activity_Enum.HangUpGain);
		let curTime = TimerManager.Ins.getServerTime();
		if(curTime < actInfo.endDt){
			this._buyInfo = undefined
			this.lb_curTime.node.active = true;
			this.btn_buyTime.node.active = true;
			this.lb_curTime.string = i18n`${Math.floor(info.hangUpLimit/360)/10}小时`
			//当前档位
			let plevel = JSON.parse(actInfo.content);
			for (let i = 0; i < plevel.length; i++) {
				this._buyInfo = plevel[i];
				let canBuy = true;
				if(actData.targeted){
					for (let j = 0; j < actData.targeted.length; j++) {
						let t = actData.targeted[j];
						if(t[0] == this._buyInfo[0]){
							canBuy = false;
							break;
						}
					}
				}
				if(canBuy){
					this._buyInfo = plevel[i];
					this.lb_toTime.string = i18n`${Math.floor((info.hangUpLimit+plevel[i][3])/360)/10}小时`
					let goodId = this._buyInfo[1]
					let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
					if (goodInfo) {
						this.btn_buyTime.label.string = i18n`${LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price_show)}兑换`
					}
					break;
				}
			}

			if(!this._buyInfo){
				//没得买
				this.btn_buyTime.string = i18n("已售空")
			}

		}else{
			this.lb_curTime.node.active = false;
			this.btn_buyTime.node.active = false;
		}
		// console.log("挂机活动", actInfo, actData);
	}

	private updateLeftTime(){
		let curTime = GameMgr.Ins.serverTime();
		if(this._endTime > curTime){
			this.countdownLb.string = TimerManager.Ins.getFormatBySecond1(this._endTime - curTime);
			if(this._downCount <= 0){
				this._downCount = setInterval(this.updateLeftTime.bind(this), 1000);
			}
		}else{
			this.countdownLb.string = "00:00:00";
			if(this._downCount > 0){
				clearInterval(this._downCount);
				this._downCount = 0;
			}
		}
		
	}

	private onBuyTime(){
		if(this._buyInfo){
			let goodId = this._buyInfo[1]
			let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
			if (goodInfo) {
				let code = this._buyInfo[0];
				RechargeMgr.Ins.purchase(goodInfo, 2,code + "", JSON.stringify({ activityType:EActivityType_Activity_Enum.HangUpGain, code:code }),
					{ activityType: EActivityType_Activity_Enum.HangUpGain, code: code })
				this.close()
			}
			else PopMgr.Ins.show(i18n`找不到商品信息`);
		}
	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	protected addEvents() {
		super.addEvents();
		
		HangUpModule.Ins.addListener(HangUpModuleEventType.InfoUpdate, this.updateInfo, this);
		this.btn_buyTime.addListener(BtnEventType.OnTouchTap, this.onBuyTime, this);
	}

	//移除监听 界面隐藏时就会调用
	protected removeEvents() {
		super.removeEvents();
		HangUpModule.Ins.removeListener(HangUpModuleEventType.InfoUpdate, this.updateInfo, this);
		this.btn_buyTime.removeListener(BtnEventType.OnTouchTap, this.onBuyTime, this);
		if(this._downCount > 0){
			clearInterval(this._downCount);
			this._downCount = 0;
		}
	}

	protected onClose() {
		super.onClose();
	}
}
