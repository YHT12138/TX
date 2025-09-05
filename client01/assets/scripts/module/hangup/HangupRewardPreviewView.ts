/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-27 14:31:55
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-08 14:02:42
 */
import { BaseItem } from "../../component/ui/item/BaseItem";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ICommonRewardData } from "../common/entites/view/ICommonRewardData";
import { GameSpine } from "../../extension/game/GameSpine";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { CommonRewardBaseItem, ICommonRewardBaseItemData } from "../common/entites/view/components/CommonRewardBaseItem";
import { HangUpLO } from "../../config/HangUpLO";
import { HangUpCompetitionLO } from "../../config/HangUpCompetitionLO";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";

@RefClass
export class HangupRewardPreviewView extends BasePanel {
	private _ScrollListView: cc.Node;
	private _ScrollListView2: cc.Node;
	private _main: cc.Node;
	private _listView: ScrollerListComponent<ICommonRewardBaseItemData>;
	private _lb_tip: cc.Label;
	private sp_title: GameSpine;
	private _listView2: ScrollerListComponent<ICommonRewardBaseItemData>;
	private _lb_tip2: cc.Label;

	private lb_tipsxx: cc.Label;
	// private _titleBgEffect: GameSpine;
	// private _titleEffect: GameSpine;

	private _handle: number;

	public constructor() {
		super();
		this.skinName =`hangup/prefabs/view/hangupRewardPreviewView`;
		this.useDefaultAnimation = false;
	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {
		super.init(root);
		this._ScrollListView = this.ResBase.getNode("ScrollListView");
		this._ScrollListView2 = this.ResBase.getNode("ScrollListView2");
		this._main = this.ResBase.getNode("main");
		this._listView = this.ResBase.getComponent("content", ScrollerListComponent);
		this._listView.setItemComponent(CommonRewardBaseItem);

		this._listView2 = this.ResBase.getComponent("content2", ScrollerListComponent);
		this._listView2.setItemComponent(CommonRewardBaseItem);

		this._lb_tip = this.ResBase.getComponent("lb_tips", cc.Label);
		this._lb_tip2 = this.ResBase.getComponent("lb_tips_2", cc.Label);

		this.sp_title = this.ResBase.getComponent("sp_title", GameSpine);
		let baseItem = this.ResBase.getComponent("base_item_plus", BaseItem);
		baseItem.touchEnable = true;

		let baseItem2 = this.ResBase.getComponent("base_item_plus2", BaseItem);
		baseItem2.touchEnable = true;
		
		this.lb_tipsxx = this.ResBase.getComponent("lb_tipsxx", cc.Label);


		this._initEffect();
	}

	private _initEffect(): void {
		this._setEffectTimeScale(1);
	}

	private _setEffectTimeScale(scale: number): void {
	}

	public initRunData(args : any): void {
		super.initRunData();
		this._playOpenEffect();
		AudioMgr.Ins.playSound(AudioConfig.UI_Reward_Preview);
	}

	private _playOpenEffect(): void {
		this._playBgEffect();
	}

	private _playBgEffect(): void {
		this.sp_title.play("ui_jiangliyulan_1_01", false, true);
	
	}

	public updateView(args: any): void {
		super.updateView(args);


		let nextRewardSectionID = args.sectionID;
		let hangupConfig =undefined

		if(args.moduleId && args.moduleId == MODULE_Common_Enum.HangUpCompetition){
			hangupConfig = HangUpCompetitionLO.get(nextRewardSectionID)
		}
		else{
			hangupConfig = HangUpLO.get(nextRewardSectionID);
		} 

		let datas = hangupConfig.rewards;
		// { entityList: rewardList, tip:  }
		let height = 173;

		this._lb_tip.string = i18n`通关第${nextRewardSectionID}关卡时，可领取以下奖励`;
		height += 30;

		// 每个item的大小
		let itemWidth = 175;
		let itemHeigh = 225;
		// 多少列
		let col = 4;
		// 多少行
		let row = 2;
		if (datas.length <= col) {
			// 一行
			this._ScrollListView.width = itemWidth * datas.length;
			this._ScrollListView.height = itemHeigh;
		} else {
			// 多行
			this._ScrollListView.width = itemWidth * col;
			this._ScrollListView.height = itemHeigh * row;
		}
		height += this._ScrollListView.height;

		let listData: ICommonRewardBaseItemData[] = [];
		datas.entites.cloneJsList().forEach((loader) => {
			listData.push({
				entityLoader: loader,
				rate: 0
			})
		})
		this._listView.dataProvider = listData;


		if(hangupConfig.rewardsShow > 0){
			height += 30
			this._ScrollListView2.active = true;
			let next2 = hangupConfig.rewardsShow;
			let hangupConfig2;
			if(args.moduleId && args.moduleId == MODULE_Common_Enum.HangUpCompetition){
				hangupConfig2 = HangUpCompetitionLO.get(next2);
			}
			else{
				hangupConfig2 = HangUpLO.get(next2);
			}
			let datas2 = hangupConfig2.rewards;
			this._lb_tip2.string = i18n`通关第${next2}关卡时，可领取以下奖励`;
			this._lb_tip2.node.y = -70
			height += 30;
	
			// 多少列
			let col = 4;
			// 多少行
			let row = 2;
			if (datas2.length <= col) {
				// 一行
				this._ScrollListView2.width = itemWidth * datas2.length;
				this._ScrollListView2.height = itemHeigh;
			} else {
				// 多行
				this._ScrollListView2.width = itemWidth * col;
				this._ScrollListView2.height = itemHeigh * row;
			}
			height += this._ScrollListView2.height;
	
			let listData2: ICommonRewardBaseItemData[] = [];
			datas2.entites.cloneJsList().forEach((loader) => {
				listData2.push({
					entityLoader: loader,
					rate: 0
				})
			})
			this._listView2.dataProvider = listData2;
		}else{
			this._lb_tip2.string = ""
			this._ScrollListView2.active = false;
		}

		this._main.height = height;
		

		this.lb_tipsxx.node.y = -height * 0.5 - 100

		if(this._handle){
			TimeMgr.Ins.remove(this._handle)
			this._handle = undefined;
		}
		this._handle = TimeMgr.Ins.callFew(() => {
			if (this._listView) {
				this._listView.node?.getComponent(cc.Widget)?.updateAlignment();
				this._listView.updateLayout();
			}

			if (this._listView2) {
				this._listView2.node?.getComponent(cc.Widget)?.updateAlignment();
				this._listView2.updateLayout();
			}
		});
	}

	onClose(){
		if(this._handle){
			TimeMgr.Ins.remove(this._handle)
			this._handle = undefined;
		}
		super.onClose();
	}
}
