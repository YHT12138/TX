import { BlockView } from "../../component/ui/blockView/BlockView";
import { ListView } from "../../component/ui/list/ListView";
import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { CrystalTowerLO } from "../../config/CrystalTowerLO";
import { CrystalTowerTargetLO } from "../../config/CrystalTowerTargetLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ReportType } from "../../core/utils/enum/ReportTypeEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GrayEffect } from "../../extension/components/GrayEffect";
import { GameSpine } from "../../extension/game/GameSpine";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { RandomUtils } from "../../extension/utils/RandomUtils";
import { EaseType } from "../../extension/view/types/EaseType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EaseUtils } from "../../extension/view/utils/EaseUtils";
import { UsePropBySort_Bag_C2S } from "../../proxy/proto/BagProto";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { ReceiveTargetReward_CrystalTower_C2S } from "../../proxy/proto/CrystalTowerProto";
import { EExpType_Exp_Enum } from "../../proxy/proto/ExpProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { BagProxy } from "../../proxy/proxy/BagProxy";
import { CrystalTowerProxy } from "../../proxy/proxy/CrystalTowerProxy";
import { BagModule } from "../bag/BagModule";
import { ItemChangeListener } from "../bag/ItemListener";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { RewardList } from "../common/entites/base/RewardList";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { CommonRewardView } from "../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../common/entites/view/ICommonRewardData";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { GashaponModule } from "../gasha/GashaponModule";
import { EGashaEventType } from "../gasha/type/EGashaEventType";
import { GuideModule } from "../guide/GuideModule";
import { GuideLockTypes } from "../guide/types/GuideLockTypes";
import { GuideModuleEventType } from "../guide/types/GuideModuleEventType";
import { WalletModule } from "../wallet/WalletModule";
import { CrystalTowerListItem } from "./components/CrystalTowerListItem";
import { CrystalTowerModule } from "./CrystalTowerModule";
import { CrystalTowerEventType } from "./types/CrystalTowerEventType";
import { ICrystalRewardCache, ICrystalUseParams } from "./types/CrystalTowerType";
import { CrystalTowerListItemVo } from "./vos/CrystalTowerListItemVo";

@RefClass
// export class CrystalTowerMainView extends BaseView implements ILateUpdate {
export class CrystalTowerMainView extends BaseView {
	// 飘动对象数量上限
	// private static readonly DRIFT_MAX: number = 10;
	// 飘动对象位置
	private static readonly DRIFT_START_POS: cc.Vec2 = cc.v2(0, 55);
	private static readonly DRIFT_CENTRE_POS: cc.Vec2 = cc.v2(-245, 55);
	private static DRIFT_TARGET_POS: cc.Vec2 = cc.v2(-245, 486);

	private bonus_points_pro_bar: commonProgressBar;
	// private box_list: List<CrystalTowerSmallItem> = new List<CrystalTowerSmallItem>();
	// private center_list: ScrollerListComponent<CrystalTowerBigItemVo>;
	private help_btn: CommonButtonComponent;
	private block_node: cc.Node;
	private bouns_red_point: cc.Node;
	private exchange_btn: CommonButtonComponent;
	private difference_count_lb: cc.RichText;
	private dirft_obj: cc.Node;
	private drift_parent: cc.Node;
	// private miner_model: GameSpine;
	// private cur_progress_lb: cc.Label;
	private block_panel: cc.Node;
	private collectEffect: GameSpine;
	private beat_crystal_panel: cc.Node;
	private beat_crystal_model: GameSpine;
	private _toggle_skip: cc.Toggle;
	// private beat_miner_model: GameSpine;

	// 新版
	private crystal_list: ListView;

	private _module: CrystalTowerModule = CrystalTowerModule.Ins;
	// 箱子缓动动画
	private _boxShakeTw: cc.Tween = undefined;

	private readonly ExcludeItem = {
		[EEntityType_Common_Enum.EEntityTypeMoney]: [EPropertyType_Property_Enum.EPropertyTypeCrystalTower],
		[EEntityType_Common_Enum.EEntityTypeExp]: [EExpType_Exp_Enum.EExpTypeSecondAchievement],
	};
	// private _cancelBlockTimer: number = -1;
	private _curScore: number = 0;
	private _subNum: number = 0;
	private readonly OffsetAngle: number = 90;
	private readonly PreAngle: number = 30;
	private readonly Radius: number = 250;
	private readonly Offset: cc.Vec3 = cc.v3(0, 60, 0);
	private _tweens: List<cc.Tween<cc.Node>> = new List<cc.Tween<cc.Node>>();
	private _scoreList: List<cc.Node> = new List<cc.Node>();
	private _left: number = 0;
	private _scaleTween: cc.Tween<cc.Node>;
	private _cacheRewards: List<ICrystalRewardCache> = new List<ICrystalRewardCache>();

	constructor() {
		super();
		this.skinName = "crystal_tower/prefabs/view/crystal_tower_main_view";
		// this.alwaysCache = true;
		this.isPlayDefaultCloseSound = false;
	}

	// onLateUpdate(deltaTime: number): void {
	// 	if (!this.center_list?.scrollerView["_autoScrolling"]) {
	// 		this.block_node.active = false;
	// 		UpdateMgr.Ins.removeLateUpdateHandler(this);
	// 	}
	// }

	public init(root: cc.Node) {
		super.init(root);
		// this.center_list = this.ResBase.getComponent("center_list", ScrollerListComponent);
		// this.center_list.setItemComponent(CrystalTowerBigItem);

		// this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
		this.block_node = this.ResBase.getNode("block_node");
		this.block_node.active = false;
		this.block_panel = this.ResBase.getNode("block_panel");
		this.bonus_points_pro_bar = this.ResBase.getComponent("bonus_points_pro_bar", commonProgressBar);
		this.bouns_red_point = this.ResBase.getNode("bouns_red_point");
		this.exchange_btn = this.ResBase.getComponent("exchange_btn", CommonButtonComponent);
		this.difference_count_lb = this.ResBase.getComponent("difference_count_lb", cc.RichText);
		this.dirft_obj = this.ResBase.getNode("dirft_obj");
		this.drift_parent = this.ResBase.getNode("drift_parent");
		// this.miner_model = this.ResBase.getComponent("miner_model", GameSpine);
		// this.miner_model.timeScale = 1.5;
		// this.cur_progress_lb = this.ResBase.getComponent("cur_progress_lb", cc.Label);
		this.collectEffect = this.ResBase.getComponent("collectEffect", GameSpine);
		this.crystal_list = this.ResBase.getComponent("crystal_list", ListView);
		this.crystal_list.setItemComponent(CrystalTowerListItem);
		this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
		// let box_container = this.ResBase.getNode("box_list");
		// for (let i = 0; i < box_container.childrenCount; i++) {
		// 	let item = box_container.children[i].getComponent(CrystalTowerSmallItem);
		// 	if (item != null) {
		// 		this.box_list.add(item);
		// 	}
		// }
		this.beat_crystal_panel = this.ResBase.getNode("beat_crystal_panel");
		this.beat_crystal_model = this.ResBase.getComponent("beat_crystal_model", GameSpine);
		this.beat_crystal_model.node.opacity = 0;
		// this.beat_miner_model = this.ResBase.getComponent("beat_miner_model", GameSpine);
		// this.beat_miner_model.timeScale = 1.5;

		this._boxShakeTw = cc.tween(this.exchange_btn.node).repeatForever(
			cc
				.tween(this.exchange_btn.node)
				.repeat(3, cc.tween(this.exchange_btn.node).to(0.1, { angle: -5 }).to(0.1, { angle: 5 }))
				.delay(0.4)
		);

		// 设置目标位置
		TimeMgr.Ins.callLater(0.3, () => {
			CrystalTowerMainView.DRIFT_TARGET_POS.y = this.drift_parent.convertToNodeSpaceAR(this.dirft_obj.convertToWorldSpaceAR(cc.v2(0, 0))).y;
		});

		//默认不勾选
        this._toggle_skip.isChecked = false
        let loaclData = (UserCacheMgr.Ins.getData("CrystalToggleText") as List<boolean>) || new List();
        if (loaclData.length == 0) {
            //将数据存入
            loaclData.clear();
            loaclData.push(this._toggle_skip.isChecked);
            UserCacheMgr.Ins.saveData('CrystalToggleText', loaclData)
        }
        else {
            let localToggleState = loaclData[0];
            this._toggle_skip.isChecked = localToggleState
        }
	}

	public initRunData() {
		super.initRunData();

		this._isClose = false;
		// this.miner_model.node.active = false;
		this.block_panel.active = false;
		this.openBlockInputEvents(false);
		this.collectEffect.node.active = false;

		this.beat_crystal_panel.active = false;

		this._updateCentreList();
		// this._updateList();
		this._updateProBar();

		// CrystalTowerLO.store.foreach((code: number, cfg: CrystalTowerLO) => {
		// 	let costEntity = cfg.costs.entites.get(0);
		// 	this._boxNum.add(costEntity.code, costEntity.hasNum);
		// });

		// 从左往右找到用数量的魂火并选中
		// this._module.curIndex = 0;
		// for (let i = 0, len = CrystalTowerLO.store.length; i < len; i++) {
		// 	let cfg = CrystalTowerLO.store.getValueByIndex(i);
		// 	let costEntity = cfg.costs.entites.get(0);
		// 	if (costEntity.hasNum > 0) {
		// 		this._module.curIndex = i;
		// 		break;
		// 	}
		// }
		// this._onSorterItemTap(this._module, [this._module.curIndex]);
		// this.guideLockUpdateHandler();

		this._curScore = WalletModule.Ins.getCurrency(EPropertyType_Property_Enum.EPropertyTypeCrystalTower);

		this._updatecrystalList();
		this.scrollHandler();
	}

	protected addEvents() {
		super.addEvents();
		// this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.exchange_btn.addListener(BtnEventType.OnTouchEnd, this._onExchangeBtnTouchEndHandler, this);
		// this.center_list.addItemTouchEvent(this._onScrollListViewItemTap, this);
		// this.center_list.addListener(ListEvent.ScrollEnd, this.scrollHandler, this);
		this.crystal_list.scrollView.node.on("scroll-ended", this.scrollHandler, this);

		CrystalTowerModule.Ins.addListener(CrystalTowerEventType.InfoUpdate, this._onInfoUpdateHandler, this);
		// CrystalTowerModule.Ins.addListener(CrystalTowerEventType.ClickSmallBox, this._onSorterItemTap, this);
		CrystalTowerLO.store.foreach((code: number, cfg: CrystalTowerLO) => {
			BagModule.Ins.addItemListen(cfg.costs.entites.get(0).code, this._boxUpdateHandler, this);
		});
		CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onCloseCommonRewardHadle, this);
		GuideModule.Ins.addListener(GuideModuleEventType.LockUpdate, this.guideLockUpdateHandler, this);
		GashaponModule.Ins.addListener(EGashaEventType.toggleEvent, this.setToggleState, this)
		this._toggle_skip.node.on('toggle', this.toggleCallBack, this)
		// WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeCrystalTower, this.onMoneyUp, this);

		// this._cancelBlockTimer = TimeMgr.Ins.callInterval(5, () => {
		// 	this.block_panel.active = false;
		// });
	}

	protected removeEvents() {
		super.removeEvents();
		// this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.exchange_btn.removeListener(BtnEventType.OnTouchEnd, this._onExchangeBtnTouchEndHandler, this);
		// this.center_list.removeItemTouchEvent(this._onScrollListViewItemTap, this);
		// this.center_list.removeListener(ListEvent.ScrollEnd, this.scrollHandler, this);
		this.crystal_list.scrollView.node.off("scroll-ended", this.scrollHandler, this);

		CrystalTowerModule.Ins.removeListener(CrystalTowerEventType.InfoUpdate, this._onInfoUpdateHandler, this);
		// CrystalTowerModule.Ins.removeListener(CrystalTowerEventType.ClickSmallBox, this._onSorterItemTap, this);
		CrystalTowerLO.store.foreach((code: number, cfg: CrystalTowerLO) => {
			BagModule.Ins.removeItemListen(cfg.costs.entites.get(0).code, this._boxUpdateHandler, this);
		});
		CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this._onCloseCommonRewardHadle, this);
		GuideModule.Ins.removeListener(GuideModuleEventType.LockUpdate, this.guideLockUpdateHandler, this);
		this._toggle_skip.node.off('toggle', this.toggleCallBack, this)
		// WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeCrystalTower, this.onMoneyUp, this);

		// TimeMgr.Ins.remove(this._cancelBlockTimer);
	}

	setToggleState() {
        let loaclData = (UserCacheMgr.Ins.getData("CrystalToggleText") as List<boolean>) || new List();
        let localToggleState = loaclData[0];
        this._toggle_skip.isChecked = localToggleState

    }

	toggleCallBack() {
        let loaclData = (UserCacheMgr.Ins.getData("CrystalToggleText") as List<boolean>) || new List();
        //将数据存入
        loaclData.clear();

        loaclData.push(this._toggle_skip.isChecked);
        UserCacheMgr.Ins.saveData('CrystalToggleText', loaclData)
    }

	private scrollHandler() {
		GuideModule.Ins.tiggerCheck();
		this.guideLockUpdateHandler();
	}

	private guideLockUpdateHandler() {
		// if (this.center_list.scrollerView != null) {
		// 	this.center_list.scrollerView.enabled = !GuideModule.Ins.isLock(GuideLockTypes.CrystalViewRoll);
		// }
		if (this.crystal_list.scrollView != null) {
			this.crystal_list.scrollView.enabled = !GuideModule.Ins.isLock(GuideLockTypes.CrystalViewRoll);
		}
	}

	private stopTweens(isRemove: boolean = true) {
		while (this._tweens.length > 0) {
			this._tweens.removeAt(0).stop();
		}

		if (isRemove) {
			for (let i = 0; i < this._scoreList.length; i++) {
				let node = this._scoreList[i];
				if (node.parent != null) {
					node.removeFromParent();
				}
			}
		}
	}

	/**
	 * @description: 播放获得奖励动画
	 * @param {number} num
	 */
	private playRewardAnimation(num: number) {
		this._left = num;
		this._subNum = num;
		this.stopTweens();
		// this._updateProBar();

		var useAngle = Math.floor(this.PreAngle * (num - 1));
		var startOffsetAngle = this.OffsetAngle + Math.floor(useAngle * 0.5);

		for (let i = 0; i < num; i++) {
			//角度
			let angle = startOffsetAngle - i * this.PreAngle;
			this.scoreIconRoundCircle(i, angle, this.Radius);
		}
	}

	/**
	 * @description: 分数图标飞到圆周围
	 * @param {number} angle
	 * @param {number} len
	 */
	private scoreIconRoundCircle(index: number, angle: number, len: number) {
		// this.logWarning(`index: ${index}  angle:${angle}`);
		while (this._scoreList.length <= index) {
			this._scoreList.add(cc.instantiate(this.dirft_obj));
		}
		let node = this._scoreList[index];
		node.scale = 1;
		node.setParent(this.drift_parent);
		node.position = cc.Vec3.ZERO.add(this.Offset);
		node.active = false;

		let radian = (angle * Math.PI) / 180;
		let dx = Math.cos(radian) * len + this.Offset.x;
		let dy = Math.sin(radian) * len + this.Offset.y;
		let toPos = cc.v3(dx, dy);


		// 先隐藏敲石头面板
		cc.tween(this.beat_crystal_panel)
			.to(0.2, { opacity: 0 })
			.call(() => {
				this.beat_crystal_panel.active = false;
				this.beat_crystal_model.node.opacity = 0;
				this.beat_crystal_model.source = "";
			})
			.start();

		this.showRewards();

		// let tween = cc.tween(node);
		// tween.delay(RandomUtils.getRandomNumber(0, 0.15));
		// tween.set({ active: true });
		// tween.to(0.3, { position: toPos, scale: 1 }, EaseUtils.GetEaseData(EaseType.OutBack));
		// tween.delay(0.2);
		// tween.call(
		// 	this.playTweensDone.bind(
		// 		this,
		// 		() => {
		// 			// 先隐藏敲石头面板
		// 			cc.tween(this.beat_crystal_panel)
		// 				.to(0.2, { opacity: 0 })
		// 				.call(() => {
		// 					this.beat_crystal_panel.active = false;
		// 					this.beat_crystal_model.node.opacity = 0;
		// 					this.beat_crystal_model.source = "";
		// 				})
		// 				.start();

		// 			this.showRewards();
		// 		},
		// 		node
		// 	)
		// );
		// this._tweens.add(tween);
		// tween.start();
	}

	/**
	 * @description: 显示奖励
	 */
	private showRewards() {
		if (this._cacheRewards.length <= 0) {
			this.stopTweens();
			return;
		}
		let rewardsCache = this._cacheRewards[0];
		this.processRewardData(rewardsCache.rewardList);

		// let viewData: ICommonRewardData = {
		// 	entityList: rewardsCache.rewardList,
		// 	isUseCrystal: true,
		// 	crystalOpenAgainCallback: this.openRewardCallback.bind(this),
		// 	crystalCode: rewardsCache.crystalCode,
		// };
		// UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);

		let crystalCode = rewardsCache.crystalCode;
		let cfg: CrystalTowerLO = null;
		for (let i = 0, len = CrystalTowerLO.store.length; i < len; i++) {
			let cfgTmp = CrystalTowerLO.store.getValueByIndex(i);
			if (cfgTmp.costs.entites.get(0).code == crystalCode) {
				cfg = cfgTmp;
				break;
			}
		}

		let viewData: ICommonRewardData = {
			entityList: rewardsCache.rewardList,
			// crystalOpenAgainCallback: this.openRewardCallback.bind(this),
			// crystalCode: rewardsCache.crystalCode,
			mulConfig: {
				toggleTag: "",
				getCost1: () => {
					return undefined;
				},
				getCost2: () => {
					return undefined;
				},
				getTip1: () => {
					return i18n("确 定");
				},
				getTip2: () => {
					if (!cfg) {
						return;
					}

					let itemLoader = cfg.costs.entites.get(0);
					if (itemLoader.hasNum > 0) {
						return itemLoader.hasNum > 10 ? i18n`再开10次` : i18n`再开${itemLoader.hasNum}次`;
					} else {
						return;
					}
				},
				confirmHandle: (num: number) => {
					if (!cfg) {
						return;
					}

					let itemLoader = cfg.costs.entites.get(0);
					if (num > 1) {
						let s2c = new UsePropBySort_Bag_C2S();
						s2c.code = itemLoader.code;
						s2c.num = itemLoader.hasNum > 10 ? 10 : itemLoader.hasNum;
						let extPramas: ICrystalUseParams = {
							isUseCrystal: true,
							rewardCallback: this.openRewardCallback.bind(this),
							useCount: s2c.num,
							useItemCode: itemLoader.code,
						};
						BagProxy.Ins.UsePropBySortRequest(s2c, [extPramas]);
					} else {
						UIMgr.Ins.close(CommonRewardView);
					}
				},
			},
		};
		UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
	}

	/**处理奖励信息 */
	processRewardData(list: RewardList) {
		list.entites.forEach((value) => {
			GashaponModule.Ins.checkChipIsChangeHero(value);
		});
	}

	/**
	 * @description: 动画列表播放完毕
	 * @param {Function} callback
	 */
	private playTweensDone(callback: Function, node: cc.Node) {
		//循环漂浮
		let offset = 15;
		let dur = 0.4;
		let tween = cc
			.tween(node)
			.to(dur, { y: node.y + offset }, EaseUtils.GetEaseData(EaseType.OutQuad))
			.to(dur, { y: node.y }, EaseUtils.GetEaseData(EaseType.InQuad))
			.to(dur, { y: node.y - offset }, EaseUtils.GetEaseData(EaseType.OutQuad))
			.to(dur, { y: node.y }, EaseUtils.GetEaseData(EaseType.InQuad))
			.union()
			.repeatForever()
			.start();
		this._tweens.add(tween);

		this._left--;
		if (this._left > 0) return;

		// this.logWarning("播放完毕");
		if (callback != null) {
			callback();
		}
	}

	private flyToTopDone(scorePerCrystal: number) {
		AudioMgr.Ins.playSound(AudioConfig.UI_Leve_Up);
		this.bonus_points_pro_bar.curValue += scorePerCrystal;
		if (this._scaleTween == null) {
			this._scaleTween = cc.tween(this.dirft_obj);
			this._scaleTween.to(0.05, { scale: 1.2 }, EaseUtils.GetEaseData(EaseType.OutCirc));
			this._scaleTween.to(0.06, { scale: 1 }, EaseUtils.GetEaseData(EaseType.InCirc));
		}
		this._scaleTween.stop();
		this._scaleTween.start();

		this.collectEffect.node.active = true;
		this.collectEffect.play("ui_tujian_01", false, true);

		this._left--;
		if (this._left > 0) return;

		this.collectEffect.setCompleteListener(() => {
			this.collectEffect.setCompleteListener(null);
			this.collectEffect.node.active = false;
		});

		this.stopTweens();
		this._updateProBar();

		// if (this._cacheRewards.length > 0) {
		// 	this._cacheRewards.shift();
		// }

		this._subNum = 0;

		if (this._cacheRewards.length > 0) {
			//还有缓存，再播放一次
			this.playRewardAnimation(this._cacheRewards.get(0).useCount);
		} else {
			this.block_panel.active = false;
			this.openBlockInputEvents(false);
		}
	}

	private flyToTop() {
		this._left = this._subNum;
		let scorePerCrystal = Math.floor((WalletModule.Ins.getCurrency(EPropertyType_Property_Enum.EPropertyTypeCrystalTower) - this._curScore) / this._left);
		this._curScore = WalletModule.Ins.getCurrency(EPropertyType_Property_Enum.EPropertyTypeCrystalTower);
		// this.stopTweens(false);
		// this._tweens.clear();

		for (let i = 0; i < this._left; i++) {
			let node = this._scoreList[i];
			if (node == null) continue;
			node.active = true;
			let tween = cc
				.tween(node)
				.delay(i * 0.12)
				.call(() => {
					node.stopAllActions();
					this._tweens.remove(tween);

					let flyTween = cc
						.tween(node)
						.parallel(cc.tween(node).bezierTo(0.26, CrystalTowerMainView.DRIFT_START_POS, CrystalTowerMainView.DRIFT_CENTRE_POS, CrystalTowerMainView.DRIFT_TARGET_POS), cc.tween(node).to(0.26, { scale: 0.75 }))
						.call(this.flyToTopDone.bind(this, scorePerCrystal));
					this._tweens.add(flyTween);
					flyTween.start();
				})
				.start();
		}
	}

	/**打开玩法说明 */
	// private _onHelpBtnTouchEndHandler() {
	// 	let vo: CommonRulerHelperViewVo = {
	// 		moduleId: MODULE_Common_Enum.CrystalTower,
	// 		worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
	// 	};
	// 	UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	// }

	/**
	 * 领取箱子
	 */
	private _onExchangeBtnTouchEndHandler() {
		let target: List<number> = this._module.info.targeted;
		let targetCfg: CrystalTowerTargetLO = CrystalTowerTargetLO.get(1);

		if (target?.length) {
			let curTargetCode = target.sort().get(target.length - 1);
			if (CrystalTowerTargetLO.get(curTargetCode + 1)) {
				targetCfg = CrystalTowerTargetLO.get(curTargetCode + 1);
			} else {
				targetCfg = CrystalTowerTargetLO.get(1);
			}
		}

		let costEntity = targetCfg.costs.entites.get(0);
		if (costEntity.hasNum < costEntity.num) {
			PopMgr.Ins.show(i18n("暂未激活"));
			return;
		}

		let c2s: ReceiveTargetReward_CrystalTower_C2S = new ReceiveTargetReward_CrystalTower_C2S();
		// c2s.code = targetCfg.code;
		c2s.code = 0; // 领全部
		CrystalTowerProxy.Ins.ReceiveTargetRewardRequest(c2s, [this.exchangeCrystalCallback.bind(this)]);
	}

	private exchangeCrystalCallback() {
		this._curScore = WalletModule.Ins.getCurrency(EPropertyType_Property_Enum.EPropertyTypeCrystalTower);
		this._updateProBar();
	}

	// /**
	//  * 监听滑动scrollView
	//  * @param args
	//  * @param index
	//  */
	// private _onScrollListViewItemTap(args: any[], index: number) {
	// 	if (this._module.curIndex == index) {
	// 		return;
	// 	}
	// 	this.block_node.active = true;
	// 	UpdateMgr.Ins.addLateUpdateHandler(this);

	// 	this.box_list[this._module.curIndex].isSelect = false;
	// 	this._module.curIndex = index;
	// 	this.box_list[this._module.curIndex].isSelect = true;
	// }

	// /**
	//  * 选中底部箱子回调
	//  * @param target
	//  * @param args
	//  */
	// private _onSorterItemTap(target: CrystalTowerModule, args: [number]) {
	// 	let index = args[0];
	// 	this.box_list[this._module.curIndex].isSelect = false;
	// 	this.box_list[index].isSelect = true;
	// 	this._module.curIndex = index;
	// 	this.center_list.scrollToIndex(index, 0.3);
	// }

	// public getCurActiveOpenBtn(): cc.Node {
	// 	if (this.center_list == null) return null;

	// 	let node = this.center_list.getItemByIndex(this._module.curIndex);
	// 	return ResBase.getNode(node, "open_btn");
	// }

	/**
	 * 通过 CrystalTowerLO -> code 获取魂火item
	 * @param id
	 * @returns
	 */
	public getItemByCfgCode(id: number): cc.Node {
		// for (let i = 0; i < this.box_list.length; i++) {
		// 	let item = this.box_list[i];
		// 	if (item.data != null && item.data.cfg.code == id) {
		// 		return item;
		// 	}
		// }

		// return null;

		for (let i = 0; i < this.crystal_list.dataProvider.length; i++) {
			let item: CrystalTowerListItem = this.crystal_list.getItemCompByIndex(i);
			if (item?.data?.cfg?.code == id) {
				return item.open_btn.node;
			}
		}

		return null;
	}

	/**
	 * 数据更新回调
	 */
	private _onInfoUpdateHandler() {
		// this._updateList();
	}

	/**
	 * 箱子道具更新
	 */
	private _boxUpdateHandler(target: ItemChangeListener, args: [number]) {
		// this._updateList();
	}

	private _onCloseCommonRewardHadle(target: CommonModule, args: any[]) {
		if (this._cacheRewards.length > 0) {
			this._cacheRewards.removeAt(0);
		}

		if (this._cacheRewards.length > 0) {
			let rewardsCache = this._cacheRewards[0];

			// let viewData: ICommonRewardData = {
			// 	entityList: rewardsCache.rewardList,
			// 	// isUseCrystal: true,
			// 	crystalOpenAgainCallback: this.openRewardCallback.bind(this),
			// 	crystalCode: rewardsCache.crystalCode,
			// };

			// UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);

			let crystalCode = rewardsCache.crystalCode;
			let cfg: CrystalTowerLO = null;
			for (let i = 0, len = CrystalTowerLO.store.length; i < len; i++) {
				let cfgTmp = CrystalTowerLO.store.getValueByIndex(i);
				if (cfgTmp.costs.entites.get(0).code == crystalCode) {
					cfg = cfgTmp;
					break;
				}
			}

			let viewData: ICommonRewardData = {
				entityList: rewardsCache.rewardList,
				// crystalOpenAgainCallback: this.openRewardCallback.bind(this),
				// crystalCode: rewardsCache.crystalCode,
				mulConfig: {
					toggleTag: "",
					getCost1: () => {
						return undefined;
					},
					getCost2: () => {
						return undefined;
					},
					getTip1: () => {
						return i18n("确 定");
					},
					getTip2: () => {
						if (!cfg) {
							return;
						}

						let itemLoader = cfg.costs.entites.get(0);
						if (itemLoader.hasNum > 0) {
							return itemLoader.hasNum > 10 ? i18n`再开10次` : i18n`再开${itemLoader.hasNum}次`;
						} else {
							return;
						}
					},
					confirmHandle: (num: number) => {
						if (!cfg) {
							return;
						}

						let itemLoader = cfg.costs.entites.get(0);
						if (num > 1) {
							let s2c = new UsePropBySort_Bag_C2S();
							s2c.code = itemLoader.code;
							s2c.num = itemLoader.hasNum > 10 ? 10 : itemLoader.hasNum;
							let extPramas: ICrystalUseParams = {
								isUseCrystal: true,
								rewardCallback: this.openRewardCallback.bind(this),
								useCount: s2c.num,
								useItemCode: itemLoader.code,
							};
							BagProxy.Ins.UsePropBySortRequest(s2c, [extPramas]);
						} else {
							UIMgr.Ins.close(CommonRewardView);
						}
					},
				},
			};
			UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);

			return;
		}
		this._left = this._subNum;
		if (this._subNum <= 0) {
			return;
		}

		let scorePerCrystal = Math.floor((WalletModule.Ins.getCurrency(EPropertyType_Property_Enum.EPropertyTypeCrystalTower) - this._curScore) / this._left);
		if (scorePerCrystal == 0) {
			this.block_panel.active = false;
			this.openBlockInputEvents(false);
			return
		}

		this.block_panel.active = true;
		this.openBlockInputEvents(true);

		this.flyToTop();
	}

	// private _beatCrystal(completeCallback: () => void) {
	// 	// 屏幕不能点击
	// 	this.block_panel.active = true;

	// 	this.miner_model.node.active = true;
	// 	this.miner_model.paused = false;

	// 	let playTime = 0;
	// 	this.miner_model.setCompleteListener(() => {
	// 		if (playTime < 1) {
	// 			playTime++;
	// 			return;
	// 		}

	// 		this.miner_model.setCompleteListener(() => {
	// 			this.miner_model.node.active = false;
	// 			this.miner_model.setCompleteListener(null);

	// 			completeCallback && completeCallback();
	// 		});
	// 		this.miner_model.play("qiao", false, true);
	// 	});
	// 	this.miner_model.play("qiao", true, true);
	// }

	private _newBeatCrystal(crystalCode: number, completeCallback: () => void) {

		// 屏幕不能点击
		this.block_panel.active = true;
		this.openBlockInputEvents(true);

		cc.tween(this.beat_crystal_panel)
			.set({ active: true, opacity: 0 })
			.to(0.2, { opacity: 255 })
			.call(() => {
				// this.beat_miner_model.node.active = true;
				// this.beat_miner_model.paused = false;

				let cfg: CrystalTowerLO = null;
				for (let i = 0, len = CrystalTowerLO.store.length; i < len; i++) {
					let cfgTmp = CrystalTowerLO.store.getValueByIndex(i);
					if (cfgTmp.costs.entites.get(0).code == crystalCode) {
						cfg = cfgTmp;
						break;
					}
				}

				TimeMgr.Ins.callLater(0.1, () => {
					AudioMgr.Ins.playSound(AudioConfig.UI_DigCrystal);
				});

				// 播放获取动画
				this.beat_crystal_model.source = `crystal_tower/spine/commom_shuijing_0${cfg.code}/commom_shuijing_0${cfg.code}`;
				this.beat_crystal_model.node.opacity = 255;
				this.beat_crystal_model.timeScale = 1;
				this.beat_crystal_model.setCompleteListener(() => {
					this.beat_crystal_model.setCompleteListener(null);
					completeCallback && completeCallback();
				});
				this.beat_crystal_model.play(`commom_shuijing_0${cfg.code}`, false, true);

				// // 播放魂火
				// this.beat_crystal_model.source = `crystal_tower/spine/commom_shuijing_0${cfg.code}/commom_shuijing_0${cfg.code}`;
				// this.beat_crystal_model.setLoadCompletedHandle(() => {
				// 	this.beat_crystal_model.node.opacity = 255;
				// 	let crystalPlayTime = 0;
				// 	this.beat_crystal_model.timeScale = 1.5;
				// 	this.beat_crystal_model.setCompleteListener(() => {
				// 		if (crystalPlayTime < 1) {
				// 			crystalPlayTime++;
				// 			return;
				// 		}

				// 		this.beat_crystal_model.setCompleteListener(() => {
				// 			this.beat_crystal_model.setCompleteListener(null);
				// 			this.beat_crystal_model.timeScale = 1;
				// 			this.beat_crystal_model.play("daiji", true, true);
				// 		});
				// 		this.beat_crystal_model.play("bao2", false, true);
				// 	});
				// 	this.beat_crystal_model.play("bao1", true, true);
				// });

				// // 播放人物敲打
				// let beatMinerPlayTime = 0;
				// this.beat_miner_model.setCompleteListener(() => {
				// 	if (beatMinerPlayTime < 1) {
				// 		beatMinerPlayTime++;
				// 		return;
				// 	}

				// 	this.beat_miner_model.setCompleteListener(() => {
				// 		this.beat_miner_model.node.active = false;
				// 		this.beat_miner_model.setCompleteListener(null);

				// 		completeCallback && completeCallback();
				// 	});
				// 	this.beat_miner_model.play("qiao", false, true);
				// });
				// this.beat_miner_model.play("qiao", true, true);
			})
			.start();
	}

	/**
	 * 货币更新
	 */
	// private onMoneyUp(target: WalletModule, args: [number]) {
	// this._curScore = WalletModule.Ins.getCurrency(EPropertyType_Property_Enum.EPropertyTypeCrystalTower);
	// }

	/**
	 * 更新进度条
	 */
	private _updateProBar(aniDuration: number = 0.3) {
		let target: List<number> = this._module.info.targeted;
		let targetCfg: CrystalTowerTargetLO = null;

		if (target?.length) {
			let curTargetCode = target.sort().get(target.length - 1);
			if (CrystalTowerTargetLO.get(curTargetCode + 1)) {
				targetCfg = CrystalTowerTargetLO.get(curTargetCode + 1);
			} else {
				targetCfg = CrystalTowerTargetLO.get(1);
			}
		} else {
			targetCfg = CrystalTowerTargetLO.get(1);
		}

		let costEntity = targetCfg.costs.entites.get(0);
		let rewardEntity = targetCfg.reward.entites.get(0);
		// this.bonus_points_pro_bar.aniDuration = aniDuration;
		this.bonus_points_pro_bar.maxValue = costEntity.num;
		this.bonus_points_pro_bar.curValue = costEntity.hasNum;
		if (costEntity.hasNum < costEntity.num) {
			this.difference_count_lb.string = i18n`<color=#f4e9cb>还差<color=#41ee34>${costEntity.num - costEntity.hasNum > 0 ? costEntity.num - costEntity.hasNum : 0}积分<color=#d7c997>领取${rewardEntity.name}</color>`;
			this.difference_count_lb.node.active = true;
		} else {
			this.difference_count_lb.node.active = false;
		}

		// this.cur_progress_lb.string = `${costEntity.hasNum}/${costEntity.num}`;

		// 箱子
		this.bouns_red_point.active = true;
		this._boxShakeTw.start();
		// 按钮
		this.exchange_btn.getComponent(GrayEffect).enabled = false;
		this.exchange_btn.enabled = true;
		this.exchange_btn.icon.source = `${rewardEntity.icon}`;
		// 积分是否可达兑换
		if (costEntity.hasNum < costEntity.num) {
			this.bouns_red_point.active = false;
			this._boxShakeTw.stop();
			this.exchange_btn.getComponent(GrayEffect).enabled = true;
			this.exchange_btn.enabled = false;
		}
	}

	private openRewardCallback(rewards: RewardList, useCount: number, useItemCode: number) {
		if (rewards == null) return;

		if (useItemCode == 34200001) {
			//绿魂火
			SDKMgr.Ins.nodeRecord(ReportType.FirstOpenGreenCrystal);
		} else if (useItemCode == 34200002) {
			//蓝魂火
			SDKMgr.Ins.nodeRecord(ReportType.FirstOpenBlueCrystal);
		}

		rewards = rewards.clone();
		for (let i = rewards.entites.length - 1; i >= 0; i--) {
			let loader: IEntityDataLoader = rewards.entites[i];
			if (this.ExcludeItem[loader.type]?.indexOf(loader.code) > -1) {
				rewards.entites.removeAt(i);
			}
		}

		if (UIMgr.Ins.isOpen(CommonRewardView)) {
			this.processRewardData(rewards);
			// let viewData: ICommonRewardData = {
			// 	entityList: rewards,
			// 	// isUseCrystal: true,
			// 	crystalOpenAgainCallback: this.openRewardCallback.bind(this),
			// 	crystalCode: useItemCode,
			// };
			// UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);

			let crystalCode = useItemCode;
			let cfg: CrystalTowerLO = null;
			for (let i = 0, len = CrystalTowerLO.store.length; i < len; i++) {
				let cfgTmp = CrystalTowerLO.store.getValueByIndex(i);
				if (cfgTmp.costs.entites.get(0).code == crystalCode) {
					cfg = cfgTmp;
					break;
				}
			}

			let viewData: ICommonRewardData = {
				entityList: rewards,
				// crystalOpenAgainCallback: this.openRewardCallback.bind(this),
				// crystalCode: useItemCode,
				mulConfig: {
					toggleTag: "",
					getCost1: () => {
						return undefined;
					},
					getCost2: () => {
						return undefined;
					},
					getTip1: () => {
						return i18n("确 定");
					},
					getTip2: () => {
						if (!cfg) {
							return;
						}

						let itemLoader = cfg.costs.entites.get(0);
						if (itemLoader.hasNum > 0) {
							return itemLoader.hasNum > 10 ? i18n`再开10次` : i18n`再开${itemLoader.hasNum}次`;
						} else {
							return;
						}
					},
					confirmHandle: (num: number) => {
						if (!cfg) {
							return;
						}

						let itemLoader = cfg.costs.entites.get(0);
						if (num > 1) {
							let s2c = new UsePropBySort_Bag_C2S();
							s2c.code = itemLoader.code;
							s2c.num = itemLoader.hasNum > 10 ? 10 : itemLoader.hasNum;
							let extPramas: ICrystalUseParams = {
								isUseCrystal: true,
								rewardCallback: this.openRewardCallback.bind(this),
								useCount: s2c.num,
								useItemCode: itemLoader.code,
							};
							BagProxy.Ins.UsePropBySortRequest(s2c, [extPramas]);
						} else {
							UIMgr.Ins.close(CommonRewardView);
						}
					},
				},
			};
			UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);

			return;
		} else {
			this._cacheRewards.add({ rewardList: rewards, useCount: useCount, crystalCode: useItemCode });
		}

		// if (this._cacheRewards.length > 0 && this._tweens.length <= 0) {
		// 	this._beatCrystal(() => {
		// 		this.playRewardAnimation(useCount);
		// 	});
		// }

        if (this._toggle_skip.isChecked) {
			this.playRewardAnimation(useCount);
			return;
		}

		if (this._cacheRewards.length > 0 && this._tweens.length <= 0) {
			this._newBeatCrystal(this._cacheRewards.get(0).crystalCode, () => {
				this.playRewardAnimation(useCount);
			});
		}
	}

	// /**
	//  * 刷新底部箱子列表
	//  */
	// private _updateList() {
	// 	CrystalTowerLO.store.foreach((code: number, cfg: CrystalTowerLO) => {
	// 		let index = code - 1;
	// 		let comp = this.box_list[index];
	// 		if (comp) {
	// 			let vo = comp.data ?? new CrystalTowerSmallItemVo();
	// 			vo.cfg = cfg;
	// 			vo.isSelect = this._module.curIndex == index;
	// 			vo.index = index;
	// 			comp.data = vo;
	// 		}
	// 	});
	// }

	/**
	 * 刷新中间箱子列表
	 */
	private _updateCentreList() {
		// let centerListData: CrystalTowerBigItemVo[] = this.center_list.dataProvider ?? [];
		// if (centerListData.length == 0) {
		// 	CrystalTowerLO.store.foreach((code: number, cfg: CrystalTowerLO) => {
		// 		let vo = new CrystalTowerBigItemVo();
		// 		vo.cfg = cfg;
		// 		vo.rewardCallback = this.openRewardCallback.bind(this);
		// 		centerListData.push(vo);
		// 	});
		// }
		// this.center_list.dataProvider = centerListData;
	}

	public isPlayingAnimation(): boolean {
		return this._tweens.length > 0;
	}

	private _isClose: boolean = false;

	protected onClose(): void {
		if (this._isClose) {
			return;
		}
		this._isClose = true;

		this.stopTweens();
		// this._module.curIndex = -1;
		AudioMgr.Ins.playSound(AudioConfig.UI_Switch);
		if (this._cacheRewards.length > 0) {
			//动画播放中关闭界面时，补一个奖励获取展示
			let rewards = this._cacheRewards[0];
			this._cacheRewards.clear();

			let viewData: ICommonRewardData = {
				entityList: rewards.rewardList,
				// crystalOpenAgainCallback: this.openRewardCallback.bind(this),
				// crystalCode: rewardsCache.crystalCode,
				mulConfig: {
					toggleTag: "",
					getCost1: () => {
						return undefined;
					},
					getCost2: () => {
						return undefined;
					},
					getTip1: () => {
						return undefined;
					},
					getTip2: () => {
						return undefined;
					},
					confirmHandle: (num: number) => { },
				},
			};
			UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);

			// UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: rewards.rewardList });
		}

		// this.miner_model.paused = true;
		// this.miner_model.setCompleteListener(null);
		// this.miner_model.node.active = false;
		// if (this.beat_miner_model) {
		// 	this.beat_miner_model.paused = true;
		// 	this.beat_miner_model.setCompleteListener(null);
		// 	this.beat_miner_model.node.active = false;
		// }

		if (this.block_panel) {
			this.block_panel.active = false;
			this.openBlockInputEvents(false);
		}

		this._subNum = 0;
		if (this.collectEffect) {
			this.collectEffect.setCompleteListener(null);
			this.collectEffect.node.active = false;
		}

		super.onClose();
	}

	public destroy(): void {
		if (this._boxShakeTw) {
			this._boxShakeTw.stop();
			this._boxShakeTw = undefined;
		}

		while (this._scoreList.length > 0) {
			this._scoreList.shift().destroy();
		}
		super.destroy();
	}

	/////////////////  新作的逻辑放下面  /////////////////
	private _updatecrystalList() {
		let crystalListData: CrystalTowerListItemVo[] = [];
		CrystalTowerLO.store.foreach((code: number, cfg: CrystalTowerLO, index: number) => {
			let vo = new CrystalTowerListItemVo();
			vo.cfg = cfg;
			vo.index = index;
			vo.rewardCallback = this.openRewardCallback.bind(this);
			crystalListData.push(vo);
		});

		this.crystal_list.dataProvider = crystalListData;

		if (!GuideModule.Ins.isLock(GuideLockTypes.CrystalViewRoll)) {
			TimeMgr.Ins.callLater(0.2, () => {
				for (let i = 0, len = CrystalTowerLO.store.length - 1; i <= len; i++) {
					let cfg = CrystalTowerLO.store.getValueByIndex(i);
					if (i != len && cfg.costs.entites.get(0).hasNum > 0) {
						break;
					} else if (i == len && cfg.costs.entites.get(0).hasNum > 0) {
						this.crystal_list.scrollView.scrollToBottom(0.2);
					}
				}
			});
		}
	}

	///////////////////////////////////////////////////

	// 因为层级关系，需特殊处理 BlockInputEvents
	openBlockInputEvents(isOpen: boolean = false) {
		if (isOpen == UIMgr.Ins.isOpen(BlockView)) {
			return;
		}
		if (isOpen) {
			UIMgr.Ins.open(BlockView, UILayerType.View);
		} else {
			UIMgr.Ins.close(BlockView);
		}
	}
}
