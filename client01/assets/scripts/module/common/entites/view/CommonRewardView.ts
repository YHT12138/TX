/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-12 18:06:08
 * @LastEditors: yf
 * @LastEditTime: 2022-01-05 16:16:54
 */
import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { CommonModule } from "../../CommonModule";
import { CommonModuleEventType } from "../../types/CommonModuleEventType";
import { ICommonRewardData } from "./ICommonRewardData";
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { IEntityDataLoader } from "../loader/IEntityDataLoader";
import { EEntityType_Common_Enum, GashaponType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { BaseView } from "../../../../core/view/compoment/BaseView";
import { List } from "../../../../extension/basecore/List";
import { GameButton } from "../../../../extension/game/GameButton";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { CommonRewardBaseItem, ICommonRewardBaseItemData } from "./components/CommonRewardBaseItem";
import UIAnimationScale from "../../../../extension/view/animations/UIAnimationScale";
import { ILateUpdate } from "../../../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../../../extension/update/UpdateMgr";
import { Mathf } from "../../../../extension/basecore/Mathf";
import { INewHeroGetViewData, NewHeroGetView } from "../../../hero/views/NewHeroGetView";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { UIEventType } from "../../../../extension/view/types/UIEventType";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { AudioMgr } from "../../../../extension/audio/AudioMgr";
import { ColorCostBtnComponent } from "../../component/ColorCostBtnComponent";
import { ResourceBarComponent } from "../../component/ResourceBarComponent";
import { INewToyGetViewData, toyGetView } from "../../../toyMaker/toyGetView";
import { HeroArtifactModule } from "../../../hero_artifact/HeroArtifactModule";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { UserCacheMgr } from "../../../../core/userCache/UserCacheMgr";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { AudioConfig } from "../../../../extension/audio/AudioConfig";
import { ItemDataLoader } from "../loader/ItemDataLoader";
import { GameSprite } from "../../../../extension/game/GameSprite";

// item特效数据
type ItemAnimationType = {
	// 延迟播放时间(单位/秒)
	delayDt: number;
	// item索引
	index: number;
};

@RefClass
export class CommonRewardView extends BaseView implements ILateUpdate {
	// 视口最多显示多少个
	private readonly maxShow = 9;
	// 速度
	private readonly moveSpeed = 1000;

	protected _listView!: ScrollerListComponent<ICommonRewardBaseItemData>;
	// 倒计时描述
	private _countdownLb: cc.Label;
	// 打开界面时的数据
	protected _data: ICommonRewardData;
	// 默认自动关闭倒计时时间
	private static DEFAULT_COUNTDOWN_TIME = 3;
	// 最大倒计时时间
	private _maxCountdownTiem: number;
	// 关闭倒计时handle ID
	private _countdownHandle: any;

	protected main: cc.Node;
	private view: cc.Node;
	private bg: GameButton;
	private background: cc.Widget;
	private titleEffect: GameSpine;
	private titleEffect2: cc.Node;
	protected bottom_btn_gp: cc.Node;
	protected sure_btn: ColorCostBtnComponent;
	protected open_crystal_btn: ColorCostBtnComponent;
	protected block_node: cc.Node;
	private _resourceBar: ResourceBarComponent;
	private _toggle_skip: cc.Toggle;
	private sweep_tip_lb: cc.Label;
	private _togg_btn_node: cc.Node;

	//奖励预览
	private gp_reward_tip: cc.Node;
	private lb_tips_2: cc.Label;
	private content2: ScrollerListComponent<IEntityDataLoader>;

	//强制不展示风物志界面
	private _noShowToyGetView: boolean = false

	// 是否正在播放
	private _playing: boolean = false;
	// item动画播放数据
	private _itemPlayQueue: List<ItemAnimationType> = new List<ItemAnimationType>();
	// 滑动延迟时长(单位/秒)
	private _scrollDelay: number = 0;
	// 滑动总时长(单位/秒)
	private _scrollDt: number = 0;
	// 当前播放时间时长
	private _curPlayTime: number = 0;
	// 已经弹出的新英雄
	private _popHero: List<number> = new List<number>();
	// 初始最大移动偏移
	private _maxOffset = 0;
	// 初始移动编译
	private _defaultMoveOffset = 0;
	// 连开时点太快会触发界面关闭，因此限制连点速度
	private _clickTimeGap: number = 0;
	// 避免重复调用 onClose
	private _isClose: boolean = false;

	public constructor() {
		super();
		this.ignoreWidgetTopAdjust = true;
		this.ignoreWidgetBottomAdjust = true;
		this.skinName = ResPathUtils.getPrefabPath(`view/entites/common_reward_view`);
	}

	/**检查是否是转换为碎片的英雄 */
	checkChipNeedShowGetView(rewardLoader: IEntityDataLoader) {
		if (rewardLoader.type == EEntityType_Common_Enum.EEntityTypeItem) {
			let itemLoader = rewardLoader as ItemDataLoader;
			let isAct = true;
			// if (this?._data?.isGashaponView) {
			// 	//招募是否跳过动画(跳过就不展示了)
			// 	let loaclData = (UserCacheMgr.Ins.getData("GashponToggleText") as List<boolean>) || new List();
			// 	isAct = !loaclData[0];
			// }
			if (this?._data?.mulConfig?.toggleTag == "GashponToggleText") {
				//招募是否跳过动画(跳过就不展示了)
				let loaclData = (UserCacheMgr.Ins.getData("GashponToggleText") as List<boolean>) || new List();
				isAct = !loaclData[0];
			}
			return itemLoader.isChange && isAct;
		}
		return false;
	}

	onLateUpdate(deltaTime: number): void {
		this._curPlayTime += deltaTime;

		// scrollView滑动
		if (this._curPlayTime >= this._scrollDelay) {
			let moveRate = Mathf.clamp((this._curPlayTime - this._scrollDelay) / this._scrollDt, 0, 1);
			let contetnY = this._defaultMoveOffset + this._maxOffset * moveRate;
			if (Number.isNaN(contetnY)) {
				this.log("contetnY为NaN");
				contetnY = 0;
			} else {
				contetnY = contetnY;
			}
			this._listView.content.y = contetnY;
		}

		// 播放item动画
		let aniData: ItemAnimationType = this._itemPlayQueue.get(0);
		if (aniData) {
			if (this._curPlayTime >= aniData.delayDt) {
				let itemNode = this._listView.getItemByIndex(aniData.index);

				if (!itemNode) {
					this.log("this._listView.getItemByIndex undefiend ", aniData);
					return;
				}

				let rewardBaseItem = itemNode.getComponent(CommonRewardBaseItem);
				let entityLoader = rewardBaseItem.data.entityLoader;

				if (entityLoader.type == EEntityType_Common_Enum.EEntityTypeHero && this._popHero.indexOf(entityLoader.code) == -1) {
					UpdateMgr.Ins.removeLateUpdateHandler(this);

					// 得到英雄则暂停，并弹出得到英雄界面
					this._popHero.add(entityLoader.code);

					let param: INewHeroGetViewData = {
						code: entityLoader.code,
					};
					UIMgr.Ins.open(NewHeroGetView, UILayerType.View, param);
				} else if (!this._noShowToyGetView && entityLoader.type == EEntityType_Common_Enum.EEntityTypeHeroArtifact && this._popHero.indexOf(entityLoader.code) == -1 && !HeroArtifactModule.Ins.checkOneToyHasGetByLoader(entityLoader)) {
					UpdateMgr.Ins.removeLateUpdateHandler(this);

					this._popHero.add(entityLoader.code);

					let param: INewToyGetViewData = {
						code: entityLoader.code,
					};
					UIMgr.Ins.open(toyGetView, UILayerType.View, param);
				} else if (this.checkChipNeedShowGetView(entityLoader) && this._popHero.indexOf(entityLoader.code) == -1) {
					UpdateMgr.Ins.removeLateUpdateHandler(this);
					//转碎片的英雄也要展示英雄获得界面
					let itemLoader = entityLoader as ItemDataLoader;
					let heroCode = itemLoader.effectData.pool[0][1];
					// 得到英雄则暂停，并弹出得到英雄界面
					this._popHero.add(entityLoader.code);
					let param: INewHeroGetViewData = {
						code: heroCode,
					};
					UIMgr.Ins.open(NewHeroGetView, UILayerType.View, param);
				} else {
					// 非英雄则正常播放

					itemNode.opacity = 255;

					// 缩放动画
					let uiAnimation = itemNode.getComponent(UIAnimationScale);
					uiAnimation.doOpen(null);

					// 特效
					rewardBaseItem.effDelayDuration = uiAnimation.openDelay;
					rewardBaseItem.playAni();

					this._itemPlayQueue.shift();
				}
			}
		} else {
			UpdateMgr.Ins.removeLateUpdateHandler(this);

			let scrollView = this._listView.node.getComponent(cc.ScrollView);
			scrollView.scrollToBottom(this._scrollDt - (this._curPlayTime - this._scrollDelay), false);

			let delayDt = this._listView.animationInterval + this._listView.item.getComponent(UIAnimationScale).openDuration;
			TimeMgr.Ins.callLater(delayDt, () => {
				this._onListViewScrollToBottomHandler();
			});
		}
	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {
		super.init(root);
		this._listView = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
		this._listView.setItemComponent(CommonRewardBaseItem);
		this._countdownLb = this.ResBase.getComponent("countdownLb", cc.Label);
		this._countdownLb.string = i18n("点击空白区域关闭");
		this.main = this.ResBase.getNode("main");
		this.view = this.ResBase.getNode("view");
		this.bg = this.ResBase.getComponent("bg", GameButton);
		this.background = this.ResBase.getComponent("background", cc.Widget);
		this.ResBase.getComponent("base_item_plus", BaseItem).touchEnable = true;
		this.titleEffect = this.ResBase.getComponent("titleEffect", GameSpine);
		this.titleEffect2 = this.ResBase.getNode("titleEffect2");
		this.bottom_btn_gp = this.ResBase.getNode("bottom_btn_gp");
		this.bottom_btn_gp.active = false;
		this.sweep_tip_lb = this.ResBase.getComponent("sweep_tip_lb", cc.Label);

		this.sure_btn = this.ResBase.getComponent("sure_btn", ColorCostBtnComponent);
		this.open_crystal_btn = this.ResBase.getComponent("open_crystal_btn", ColorCostBtnComponent);
		this.block_node = this.ResBase.getNode("block_node");
		this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
		this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
		this._togg_btn_node = this.ResBase.getNode("togg_btn_node");

		let baseItem2 = this.ResBase.getComponent("base_item_plus2", BaseItem);
		baseItem2.isShowNameLabel = true;
		baseItem2.touchEnable = true;

		this.content2 = this.ResBase.getComponent("content2", ScrollerListComponent);
		this.lb_tips_2 = this.ResBase.getComponent("lb_tips_2", cc.Label);
		this.gp_reward_tip = this.ResBase.getNode("gp_reward_tip");


		//this._toggle_skip.isChecked = true
		this.block_node.active = false;
	}

	public initRunData(args: ICommonRewardData): void {
		super.initRunData();

		this._isClose = false;

		// 连开时点太快会触发界面关闭，因此限制连点速度
		this._clickTimeGap = new Date().getTime();

		this._curItemAddNum = 0;

		AudioMgr.Ins.playSound(AudioConfig.UI_Reward_Get);
		if (args.noShowToyGetView) {
			this._noShowToyGetView = args.noShowToyGetView
		}
		else {
			this._noShowToyGetView = false
		}

		// 界面未关闭时再来奖励需要将上一份奖励先结算
		if (this._data?.serverReward) {
			this._data.serverReward.handleClientReward();
		}
		this._data = args;
		// this._resourceBar.node.active = this?._data?.isGashaponView ? true : false;
		this._listView.hasPlayAnimation = false;
		this.bottom_btn_gp.active = false;

		let critTimes: number[] = args.critTimes ?? [];
		let cloneData = args.entityList.entites.cloneJsList();
		let scrData: ICommonRewardBaseItemData[] = [];

		cloneData.forEach((loader, index) => {
			let originalReward = this._data?.serverReward?.parsers?.get(index)?.originalReward;
			let dataTmp: ICommonRewardBaseItemData = {
				entityLoader: loader,
				rate: critTimes[index] ?? 0,
				originalReward: originalReward,
			};
			scrData.push(dataTmp);
		});

		let itemHeight = this._listView.item.height;
		let srcLayout = this._listView.content.getComponent(cc.Layout);
		let paddingTop = srcLayout.paddingTop;
		if (scrData.length <= 3) {
			this.main.height = itemHeight + paddingTop + 260;
			this._listView.node.height = itemHeight + paddingTop;
		} else {
			let col = 1;
			if (scrData.length > this.maxShow) {
				col = 3;
			} else {
				col = Math.ceil(scrData.length / 3);
			}

			this._listView.node.height = itemHeight * col + (col - 1) * srcLayout.spacingY + paddingTop;
			this.main.height = this._listView.node.height + 280;
		}

		if (this._data.rewardTip && this._data.entityListShow) {
			this.main.height += 300;
		}

		this.lb_tips_2.string = "";
		this.gp_reward_tip.active = false;

		// TimeMgr.Ins.callFew(() => {
		if (this._listView) {
			this._listView.node?.getComponent(cc.Widget)?.updateAlignment();
			this._listView.updateLayout();
		}

		if (this.background) {
			this.background.updateAlignment();
		}

		if (this.block_node) {
			this.block_node.getComponent(cc.Widget).updateAlignment();
		}
		// });

		this._listView.dataProvider = scrData;

		if (args.autoCloseConfig?.autoClose) {
			this._maxCountdownTiem = args.autoCloseConfig.countdownTime ? args.autoCloseConfig.countdownTime : CommonRewardView.DEFAULT_COUNTDOWN_TIME;
			this._countdownLb.string = i18n`${this._maxCountdownTiem}秒后自动关闭`;
			this._countdownHandle = setInterval(() => {
				if (this._maxCountdownTiem < 1) {
					this.close();
					this._countdownLb.string = ``;
					clearInterval(this._countdownHandle);
				}
				this._countdownLb.string = i18n`${this._maxCountdownTiem}秒后自动关闭`;
				this._maxCountdownTiem--;
			}, 1000);
		}

		this._playOpenEffect();

		// 扫荡提示
		this.sweep_tip_lb.node.opacity = 0;
		if (args?.sweepTip) {
			this.sweep_tip_lb.string = args.sweepTip;

			let self = this;
			TimeMgr.Ins.callLater(0.5, () => {
				self.sweep_tip_lb.node.y = self._listView.scrollerView.node.height / 2 + self._listView.scrollerView.node.y - 10;
				cc.tween(self.sweep_tip_lb.node).to(0.2, { opacity: 255 }).start();
			});
		}
	}

	private _playOpenEffect(): void {
		this.titleEffect.play("ui_gongxihuode_1_01", false, true);
		this.titleEffect.getComponent(cc.Widget).updateAlignment();
		this.titleEffect2.getComponent(cc.Widget).updateAlignment();
	}

	private initItemAnimationData() {
		this._itemPlayQueue.clear();
		this._popHero.clear();
		this._scrollDelay = 0;
		this._scrollDt = 0;
		this._curPlayTime = 0;
		this._curItemAddNum = 0;
		this._defaultMoveOffset = 0;

		// 下一个事件循环再去初始化item特效数据，并且将所有item节点设置为透明
		let itemLen = this._listView.dataProvider?.length || 0;
		// 滑动延迟时长(单位/秒)
		this._scrollDelay = itemLen > this.maxShow ? this._listView.animationInterval * this.maxShow : itemLen * this._listView.animationInterval;
		// 滑动总时长(单位/秒)
		let scrollView = this._listView.node.getComponent(cc.ScrollView);

		this._maxOffset = scrollView.getMaxScrollOffset().y;
		let scrDt = this._maxOffset / this.moveSpeed;
		this._scrollDt = scrDt;
		// 计算item动画延迟播放时间
		this._listView.content.children.forEach((node: cc.Node, index: number) => {
			node.opacity = 0;
		});
		// 每一个之间动画播放间隔(单位毫秒)
		let animationInterval = this._listView.animationInterval;
		let openDelay = this._listView.content.children[0]?.getComponent(UIAnimationScale)?.openDelay ?? 0;
		for (let i = 0; i < this._listView.dataProvider.length; ++i) {
			let aniData: ItemAnimationType = {
				delayDt: i * animationInterval + openDelay,
				index: i,
			};
			this._itemPlayQueue.add(aniData);
		}

		UpdateMgr.Ins.addLateUpdateHandler(this);
		this.playing = true;
	}

	/**
	 * 滑动底部时
	 */
	private _onListViewScrollToBottomHandler() {
		this.playing = false;
		this._clickTimeGap = new Date().getTime();

		// if (this?._data?.isUseCrystal) {
		// 	//this._resourceBar.node.active = false;
		// 	this._toggle_skip.node.active = false;
		// 	this.bottom_btn_gp.active = true;
		// 	// let cfg = CrystalTowerLO.store.getValue(CrystalTowerModule.Ins.curIndex + 1);
		// 	let cfg: CrystalTowerLO = null;
		// 	for (let i = 0, len = CrystalTowerLO.store.length; i < len; i++) {
		// 		let cfgTmp = CrystalTowerLO.store.getValueByIndex(i);
		// 		if (cfgTmp.costs.entites.get(0).code == this?._data?.crystalCode) {
		// 			cfg = cfgTmp;
		// 			break;
		// 		}
		// 	}

		// 	if (!cfg) {
		// 		this._toggle_skip.node.active = false;
		// 		this.bottom_btn_gp.active = false;
		// 		return;
		// 	}

		// 	let itemLoader = cfg.costs.entites.get(0);
		// 	this.sure_btn.string = "确定";
		// 	this.sure_btn.cost = null;
		// 	this.open_crystal_btn.cost = null;
		// 	if (itemLoader.hasNum > 0) {
		// 		this.open_crystal_btn.node.active = true;
		// 		this.open_crystal_btn.label.string = itemLoader.hasNum > 10 ? `再开10次` : `再开${itemLoader.hasNum}次`;
		// 	} else {
		// 		this.open_crystal_btn.node.active = false;
		// 	}
		// } else
		// if (this?._data?.isGashaponView) {
		// 	this.bottom_btn_gp.active = true;
		// 	this._toggle_skip.node.active = true;
		// 	//拿本地的数据
		// 	let loaclData = (UserCacheMgr.Ins.getData("GashponToggleText") as List<boolean>) || new List();
		// 	this._toggle_skip.isChecked = loaclData[0];
		// 	this.sure_btn.string = "再来一次";
		// 	this.sure_btn.node.active = true;
		// 	this.open_crystal_btn.label.string = "再来十次";
		// 	this.open_crystal_btn.node.active = true;
		// 	//道具
		// 	let _curType = GashaponType_Common_Enum.High;
		// 	let gashaConfig = undefined;
		// 	for (let index in GashaponConfig) {
		// 		let item = GashaponConfig[index];
		// 		if (item.Type == _curType) {
		// 			gashaConfig = item;
		// 			break;
		// 		}
		// 	}
		// 	let config = GashaponEntryLO.get(gashaConfig.Once);
		// 	let costInfo = config.itemCosts && config.itemCosts.entites.get(0);
		// 	this.sure_btn.cost = costInfo;
		// 	//this._resourceBar.node.active = true;
		// 	this._resourceBar.setData({
		// 		data: [
		// 			[costInfo.type, costInfo.code, true],
		// 			[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, true],
		// 		],
		// 	});

		// 	let config10 = GashaponEntryLO.get(gashaConfig.Ten);
		// 	let data10 = undefined;
		// 	if (config10.itemCosts) {
		// 		data10 = config10.itemCosts.entites.get(0);
		// 		this.open_crystal_btn.cost = data10;
		// 	}
		// } else
		// if (this?._data?.isToyMakerView) {
		// 	this.bottom_btn_gp.active = true;
		// 	this._toggle_skip.node.active = true;
		// 	//拿本地的数据
		// 	let loaclData = (UserCacheMgr.Ins.getData("toyMakerToggleText") as List<boolean>) || new List();

		// 	this._toggle_skip.isChecked = loaclData[0];
		// 	this.sure_btn.string = "再来一次";
		// 	this.sure_btn.node.active = true;
		// 	this.open_crystal_btn.label.string = "再来十次";
		// 	this.open_crystal_btn.node.active = true;
		// 	//this._resourceBar.node.active = false;
		// 	//道具
		// 	let config = ToyMakerEntryLO.get(this._data.ToyMakerType);
		// 	let costInfo = config.itemCosts.entites[0];
		// 	this.sure_btn.cost = { type: costInfo.type, code: costInfo.code, num: 1 };
		// 	this.open_crystal_btn.cost = { type: costInfo.type, code: costInfo.code, num: 10 };
		// }
		// else if (this?._data?.mulConfig) {
		// 	let mulConfig = this?._data?.mulConfig;
		// 	this.bottom_btn_gp.active = true;

		// 	if (mulConfig.toggleTag != "") {
		// 		this._toggle_skip.node.active = true;
		// 		//拿本地的数据
		// 		let loaclData = (UserCacheMgr.Ins.getData(mulConfig.toggleTag) as List<boolean>) || new List();
		// 		this._toggle_skip.isChecked = loaclData[0];
		// 	} else {
		// 		this._toggle_skip.node.active = false;
		// 	}
		// 	this.sure_btn.string = mulConfig.tip1 || "再来一次";
		// 	this.sure_btn.node.active = true;
		// 	this.open_crystal_btn.label.string = mulConfig.tip2 || "再来十次";
		// 	this.open_crystal_btn.node.active = true;
		// 	//this._resourceBar.node.active = false;
		// 	//道具
		// 	let costInfo = mulConfig.getCost();
		// 	this.sure_btn.cost = { type: costInfo.type, code: costInfo.code, num: 1 };
		// 	this.open_crystal_btn.cost = { type: costInfo.type, code: costInfo.code, num: 10 };
		// }

		let mulConfig = this?._data?.mulConfig;
		if (mulConfig?.toggleTag) {
			this._toggle_skip.node.active = true;
			//拿本地的数据
			let loaclData = (UserCacheMgr.Ins.getData(mulConfig.toggleTag) as List<boolean>) || new List();
			this._toggle_skip.isChecked = loaclData[0];
		} else {
			this._toggle_skip.node.active = false;
		}

		this.bottom_btn_gp.active = true;
		// 按钮文字
		let tip1 = mulConfig?.getTip1();
		if (tip1) {
			this.sure_btn.node.active = true;
			this.sure_btn.string = tip1;
		} else {
			this.sure_btn.node.active = false;
		}

		let tip2 = mulConfig?.getTip2();
		if (tip2) {
			this.open_crystal_btn.label.string = tip2;
			this.open_crystal_btn.node.active = true;
		} else {
			this.open_crystal_btn.node.active = false;
		}

		//道具
		let costInfo1 = mulConfig?.getCost1();
		if (costInfo1) {
			this.sure_btn.cost = { type: costInfo1.type, code: costInfo1.code, num: costInfo1.num };
		} else {
			this.sure_btn.cost = null;
		}

		let costInfo2 = mulConfig?.getCost2();
		if (costInfo2) {
			this.open_crystal_btn.cost = { type: costInfo2.type, code: costInfo2.code, num: costInfo2.num };
		} else {
			this.open_crystal_btn.cost = null;
		}

		// 资源条
		let resourceData = mulConfig?.getResourceBarData?.();
		if (resourceData) {
			this._resourceBar.node.active = true;
			this._resourceBar.setData({
				data: resourceData,
			});
		} else {
			this._resourceBar.node.active = false;
		}


		//奖励显示
		if (this._data?.rewardTip && this._data.rewardTip != "") {
			this.gp_reward_tip.active = true;
			this.lb_tips_2.string = this._data.rewardTip;
			if (this.content2._cloneObj) {
				let x = this.content2._cloneObj.getComponent(BaseItem);
				x.isShowNameLabel = true;
				x.touchEnable = true;
			}

			for (let i = 0; i < this.content2._useItems.length; i++) {
				let d = this.content2._useItems[i];
				let x = d.node.getComponent(BaseItem);
				x.isShowNameLabel = true;
				x.touchEnable = true;
			}

			for (let i = 0; i < this.content2._unuseItems.length; i++) {
				let d = this.content2._unuseItems[i];
				let x = d.node.getComponent(BaseItem);
				x.isShowNameLabel = true;
				x.touchEnable = true;
			}
			this.content2.dataProvider = this._data.entityListShow.entites.cloneJsList();
		} else {
			this.lb_tips_2.string = "";
			this.gp_reward_tip.active = false;
		}
	}

	protected addEvents(): void {
		this.bg.addListener(BtnEventType.OnTouchEnd, this.closeView, this);
		this.sure_btn.addListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandler, this);
		this.open_crystal_btn.addListener(BtnEventType.OnTouchEnd, this._onOpenCrystalBtnTouchEndHandler, this);
		this.block_node.on(cc.Node.EventType.TOUCH_START, this._onRootClickHandler, this);

		//this._toggle_skip.node.on("toggle", this.toggleCallBack, this);

		CommonModule.Ins.addListener(CommonModuleEventType.OndCommonRewardItemAdd, this._onOndCommonRewardItemAddHandler, this);
		UIMgr.Ins.addListener(UIEventType.Close, this._onViewCloseHandler, this);

		this._togg_btn_node.on(cc.Node.EventType.TOUCH_END, this.toggleCallBack, this)

	}

	protected removeEvents(): void {
		this.bg.removeListener(BtnEventType.OnTouchEnd, this.closeView, this);
		this.sure_btn.removeListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandler, this);
		this.open_crystal_btn.removeListener(BtnEventType.OnTouchEnd, this._onOpenCrystalBtnTouchEndHandler, this);
		this.block_node.off(cc.Node.EventType.TOUCH_START, this._onRootClickHandler, this);
		//this._toggle_skip.node.off("toggle", this.toggleCallBack, this);

		CommonModule.Ins.removeListener(CommonModuleEventType.OndCommonRewardItemAdd, this._onOndCommonRewardItemAddHandler, this);
		UIMgr.Ins.removeListener(UIEventType.Close, this._onViewCloseHandler, this);

		this._togg_btn_node.off(cc.Node.EventType.TOUCH_END, this.toggleCallBack, this)

	}

	toggleCallBack() {
		// if (this?._data?.isToyMakerView) {
		// 	let loaclData = (UserCacheMgr.Ins.getData("toyMakerToggleText") as List<boolean>) || new List();
		// 	//将数据存入
		// 	loaclData.clear();
		// 	loaclData.push(this._toggle_skip.isChecked);
		// 	UserCacheMgr.Ins.saveData("toyMakerToggleText", loaclData);
		// 	//并且发事件去更新主页面的toggle

		// 	ToyMakerModule.Ins.dispatchEvent(ToyMakerEventType.toggleEvent);
		// }
		// else if (this?._data?.isGashaponView) {
		// 	let loaclData = (UserCacheMgr.Ins.getData("GashponToggleText") as List<boolean>) || new List();
		// 	//将数据存入
		// 	loaclData.clear();
		// 	loaclData.push(this._toggle_skip.isChecked);
		// 	UserCacheMgr.Ins.saveData("GashponToggleText", loaclData);
		// 	//并且发事件去更新主页面的toggle
		// GashaponModule.Ins.dispatchEvent(EGashaEventType.toggleEvent);
		// }
		// else if (this?._data?.mulConfig) {
		// 	let mulConfig = this?._data?.mulConfig;
		// 	if (mulConfig.toggleTag != "") {
		// 		let loaclData = (UserCacheMgr.Ins.getData(mulConfig.toggleTag) as List<boolean>) || new List();
		// 		//将数据存入
		// 		loaclData.clear();
		// 		loaclData.push(this._toggle_skip.isChecked);
		// 		UserCacheMgr.Ins.saveData(mulConfig.toggleTag, loaclData);
		// 		//并且发事件去更新主页面的toggle
		// 		mulConfig.toggleChangedCallBakc(this._toggle_skip.isChecked);
		// 	}
		// }

		let mulConfig = this?._data?.mulConfig;
		if (!mulConfig?.toggleTag) {
			return;
		}
		this._toggle_skip.isChecked = !this._toggle_skip.isChecked
		let loaclData = (UserCacheMgr.Ins.getData(mulConfig.toggleTag) as List<boolean>) || new List();
		//将数据存入
		loaclData.clear();
		loaclData.push(this._toggle_skip.isChecked);
		UserCacheMgr.Ins.saveData(mulConfig.toggleTag, loaclData);
		//并且发事件去更新主页面的toggle
		mulConfig.toggleChangedCallBakc(this._toggle_skip.isChecked);
	}

	public closeView() {
		this._clickTimeGap = new Date().getTime() - this._clickTimeGap;
		if (this._clickTimeGap < 10000 && this._playing) {
			return;
		}

		UIMgr.Ins.close(CommonRewardView);
	}

	protected _onConfirmBtnTouchEndHandler() {
		// if (this?._data?.isGashaponView) {
		// 	GashaponModule.Ins.dispatchEvent(EGashaEventType.GashaponOnce, this._toggle_skip.isChecked);
		// } else
		// if (this?._data?.isToyMakerView) {
		// 	ToyMakerModule.Ins.dispatchEvent(ToyMakerEventType.toyMaker_once, { toggle: this._toggle_skip.isChecked, code: this._data.ToyMakerType, times: 1 });
		// } else 
		if (this?._data?.mulConfig) {
			let mulConfig = this?._data?.mulConfig;
			mulConfig.confirmHandle(1);
		}
		// this.close();
	}

	/**
	 * 用于魂火开启
	 */
	protected _onOpenCrystalBtnTouchEndHandler() {
		if (this._clickTimeGap < 100) {
			return;
		}

		this._clickTimeGap = new Date().getTime() - this._clickTimeGap;

		// if (this?._data?.isUseCrystal) {
		// 	// let cfg = CrystalTowerLO.store.getValue(CrystalTowerModule.Ins.curIndex + 1);
		// 	let cfg: CrystalTowerLO = null;
		// 	for (let i = 0, len = CrystalTowerLO.store.length; i < len; i++) {
		// 		let cfgTmp = CrystalTowerLO.store.getValueByIndex(i);
		// 		if (cfgTmp.costs.entites.get(0).code == this?._data?.crystalCode) {
		// 			cfg = cfgTmp;
		// 			break;
		// 		}
		// 	}

		// 	if (!cfg) {
		// 		this._toggle_skip.node.active = false;
		// 		this.bottom_btn_gp.active = false;
		// 		return;
		// 	}

		// 	let itemLoader = cfg.costs.entites.get(0);
		// 	if (itemLoader.hasNum <= 0) {
		// 		return;
		// 	}
		// 	let s2c = new UsePropBySort_Bag_C2S();
		// 	s2c.code = itemLoader.code;
		// 	s2c.num = itemLoader.hasNum > 10 ? 10 : itemLoader.hasNum;
		// 	let extPramas: ICrystalUseParams = {
		// 		isUseCrystal: true,
		// 		rewardCallback: this._data.crystalOpenAgainCallback,
		// 		useCount: s2c.num,
		// 		useItemCode: itemLoader.code,
		// 	};
		// 	BagProxy.Ins.UsePropBySortRequest(s2c, [extPramas]);
		// } else
		// if (this?._data?.isGashaponView) {
		// 	GashaponModule.Ins.dispatchEvent(EGashaEventType.GashaponTen, this._toggle_skip.isChecked);
		// 	this.close();
		// } else
		// if (this?._data?.isToyMakerView) {
		// 	ToyMakerModule.Ins.dispatchEvent(ToyMakerEventType.toyMaker_Ten, { toggle: this._toggle_skip.isChecked, code: this._data.ToyMakerType, times: 10 });
		// 	this.close();
		// } else 
		if (this?._data?.mulConfig) {
			let mulConfig = this?._data?.mulConfig;
			mulConfig.confirmHandle(10);
			// this.close();
		}
	}

	/**
	 * 点击打断动画
	 */
	private _onRootClickHandler() {
		if (!this._playing) {
			return;
		}
		this.playing = false;

		this.stopAni();
	}

	/**
	 * 立即结束动画
	 * @returns
	 */
	private stopAni() {
		if (!this._listView) {
			return;
		}

		UpdateMgr.Ins.removeLateUpdateHandler(this);

		// 需要立即出现的item数量
		let showNum = 0;
		let entityLoader = null;
		for (let len = this._listView.dataProvider.length, i = len - this._itemPlayQueue.length; i < len; i++) {
			let itemNode: cc.Node = this._listView.getItemByIndex(i);
			if (!itemNode) {
				continue;
			}

			let rewardBaseItem = itemNode.getComponent(CommonRewardBaseItem);
			let entityLoaderTmp = rewardBaseItem.data.entityLoader;

			if (this._popHero.indexOf(entityLoaderTmp.code) == -1) {
				if (entityLoaderTmp.type == EEntityType_Common_Enum.EEntityTypeHero || entityLoaderTmp.type == EEntityType_Common_Enum.EEntityTypeHeroArtifact || this.checkChipNeedShowGetView(entityLoaderTmp)) {
					entityLoader = entityLoaderTmp;
					break;
				}
			}

			itemNode.opacity = 255;

			// 缩放动画
			let uiAnimation = itemNode.getComponent(UIAnimationScale);
			uiAnimation.doOpen(null);

			// 特效
			rewardBaseItem.effDelayDuration = uiAnimation.openDelay;
			rewardBaseItem.playAni();

			this._itemPlayQueue.shift();
			showNum++;
		}

		// 更新剩下滑动时间已经滚动位置
		let playedNum = this._listView.dataProvider.length - this._itemPlayQueue.length;

		if (playedNum >= this.maxShow + 3) {
			let listLayout = this._listView.content.getComponent(cc.Layout);
			let scrollView = this._listView.node.getComponent(cc.ScrollView);

			// 每一行高度
			let rowHeight = listLayout.spacingY + this._listView.item.height;
			// 瞬移了N行
			let nRow = Math.ceil(playedNum / 3);
			// 重新计算容器位置、移动偏移值、最大移动偏移值、移动时间
			this._listView.content.y = this._itemPlayQueue.length == 0 ? scrollView.getMaxScrollOffset().y : (nRow - 4) * rowHeight;
			this._defaultMoveOffset = this._listView.content.y;
			this._maxOffset = scrollView.getMaxScrollOffset().y - this._listView.content.y;
			this._scrollDt = this._maxOffset / this.moveSpeed;
			// 最后重置相关数据
			this._curPlayTime = 0;
			this._scrollDelay = 0;
		}

		// 更新item动画事件
		let animationInterval = this._listView.animationInterval;
		let uiAnimation = this._listView.item.getComponent(UIAnimationScale);
		this._itemPlayQueue.forEach((aniData: ItemAnimationType, index: number) => {
			aniData.delayDt = animationInterval * index + uiAnimation.openDelay;
		});

		// 展示英雄获得界面
		if (entityLoader) {
			this._popHero.add(entityLoader.code);

			if (entityLoader.type == EEntityType_Common_Enum.EEntityTypeHero) {
				let param: INewHeroGetViewData = {
					code: entityLoader.code,
				};
				UIMgr.Ins.open(NewHeroGetView, UILayerType.View, param);
			} else if (entityLoader.type == EEntityType_Common_Enum.EEntityTypeHeroArtifact) {
				let param: INewToyGetViewData = {
					code: entityLoader.code,
				};
				UIMgr.Ins.open(toyGetView, UILayerType.View, param);
			} else if (entityLoader.type == EEntityType_Common_Enum.EEntityTypeItem) {
				//转碎片的英雄也要展示英雄获得界面
				let itemLoader = entityLoader as ItemDataLoader;
				let heroCode = itemLoader.effectData.pool[0][1];
				// 得到英雄则暂停，并弹出得到英雄界面
				let param: INewHeroGetViewData = {
					code: heroCode,
				};
				UIMgr.Ins.open(NewHeroGetView, UILayerType.View, param);
			}
		}

		// 全部展示完则显示按钮，否则继续动画播放
		if (this._itemPlayQueue.length == 0) {
			this._onListViewScrollToBottomHandler();
		}
	}

	private _curItemAddNum: number = 0;

	/**
	 * CommonRewardItem添加到scrollview回调
	 * @returns
	 */
	private _onOndCommonRewardItemAddHandler() {
		this._curItemAddNum++;
		if (this._curItemAddNum != this._listView.dataProvider.length) {
			return;
		}

		// 全部item添加完成
		this.initItemAnimationData();
	}

	/**
	 * 界面关闭回调
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onViewCloseHandler(target: UIMgr, args: [string]) {
		let className = args[0];
		if (!className || (className != ClassUtils.getClassName(NewHeroGetView) && className != ClassUtils.getClassName(toyGetView)) || !this.visible) {
			return;
		}

		UpdateMgr.Ins.addLateUpdateHandler(this);
		this.playing = true;
	}

	public onClose() {
		if (this._isClose) {
			return;
		}

		if (this._data) {
			if (this._data.serverReward) {
				this._data.serverReward.handleClientReward();
			}
			this._data = undefined;
		}
		UpdateMgr.Ins.removeLateUpdateHandler(this);

		this._isClose = true;
		this.playing = false;
		this._itemPlayQueue.clear();
		this._scrollDelay = 0;
		this._scrollDt = 0;
		this._curPlayTime = 0;
		this._popHero.clear();
		this._maxOffset = 0;
		this._defaultMoveOffset = 0;
		this._clickTimeGap = 0;

		CommonModule.Ins.dispatchEvent(CommonModuleEventType.CloseCommonRewardView);
		clearInterval(this._countdownHandle);

		if (this.sweep_tip_lb?.node?.opacity) {
			this.sweep_tip_lb.node.opacity = 0;
		}

		super.onClose();
	}

	private set playing(playing: boolean) {
		this._playing = playing;
		this.block_node && (this.block_node.active = playing);
	}
}
