/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-27 14:31:55
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-08 14:02:42
 */
import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { ICommonRewardData } from "./ICommonRewardData";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { AudioMgr } from "../../../../extension/audio/AudioMgr";
import { AudioConfig } from "../../../../extension/audio/AudioConfig";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { CommonRewardBaseItem, ICommonRewardBaseItemData } from "./components/CommonRewardBaseItem";

@RefClass
export class CommonRewardPreviewView extends BasePanel {
	private _ScrollListView: cc.Node;
	private _main: cc.Node;
	private _listView: ScrollerListComponent<ICommonRewardBaseItemData>;
	private _lb_tip: cc.Label;
	private sp_title: GameSpine;
	// private _titleBgEffect: GameSpine;
	// private _titleEffect: GameSpine;

	private _handle: number;

	public constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath(`view/entites/commonRewardPreviewView`);
		this.useDefaultAnimation = false;
	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {
		super.init(root);
		this._ScrollListView = this.ResBase.getNode("ScrollListView");
		this._main = this.ResBase.getNode("main");
		this._listView = this.ResBase.getComponent("content", ScrollerListComponent);
		this._listView.setItemComponent(CommonRewardBaseItem);
		this._lb_tip = this.ResBase.getComponent("lb_tips", cc.Label);
		this.sp_title = this.ResBase.getComponent("sp_title", GameSpine);
		// this._titleBgEffect = this.ResBase.getComponent("titleBgEffect", GameSpine);
		// this._titleEffect = this.ResBase.getComponent("titleEffect", GameSpine);

		let baseItem = this.ResBase.getComponent("base_item_plus", BaseItem);
		baseItem.touchEnable = true;

		this._initEffect();
	}

	private _initEffect(): void {
		// this.sp_title.play("ui_jiangliyulan_1_01", false, true);
		// this._titleBgEffect.source = ResPathUtils.getUIEffectPath("common_jiangliyulan_02");
		// this._titleEffect.source = ResPathUtils.getUIEffectPath("common_jiangliyulan_03");
		this._setEffectTimeScale(1);
	}

	private _setEffectTimeScale(scale: number): void {
		// this._bgEffect.timeScale = scale;
		// this._titleBgEffect.timeScale = scale;
		// this._titleEffect.timeScale = scale;
	}

	public initRunData(): void {
		super.initRunData();
		this._playOpenEffect();
		AudioMgr.Ins.playSound(AudioConfig.UI_Reward_Preview);
	}

	private _playOpenEffect(): void {
		// this._listView.node.active = false;
		// this._bgEffect.node.active = false;
		// this._titleBgEffect.node.active = false;
		// this._titleEffect.node.active = false;
		this._playBgEffect();
	}

	private _playBgEffect(): void {
		this.sp_title.play("ui_jiangliyulan_1_01", false, true);
		// this._bgEffect.node.active = true;
		// this._bgEffect.play("common_jiangliyulan_01", false, true);
		// this._bgEffect.setCompleteListener(() => {
		// 	// 背景动画播完展示奖励
		// 	this._listView.node.active = true;
		// 	this._playTitleBgEffect();
		// 	setTimeout(() => { this._playTitleEffect() }, 300);
		// 	this._bgEffect.setCompleteListener(null);
		// });
	}

	private _playTitleBgEffect(): void {
		// this._titleBgEffect.node.active = true;
		// this._titleBgEffect.play("common_jiangliyulan_02", false, true);
	}

	private _playTitleEffect(): void {
		// this._titleEffect.node.active = true;
		// this._titleEffect.play("common_jiangliyulan_03", true, true);
	}

	public updateView(args: ICommonRewardData): void {
		super.updateView(args);

		let datas = args.entityList;
		let height = 173;

		if (args.tip) {
			this._lb_tip.string = args.tip;
			height += 30;
		} else {
			this._lb_tip.string = "";
		}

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
		this._main.height = height;

		if(this._handle){
			TimeMgr.Ins.remove(this._handle)
			this._handle = undefined;
		}
		this._handle = TimeMgr.Ins.callFew(() => {
			if (this._listView) {
				this._listView.node?.getComponent(cc.Widget)?.updateAlignment();
				this._listView.updateLayout();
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
