import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { CanyonModule } from "./CanyonModule";
import { CanyonBuffItem } from "./components/CanyonBuffItem";
import { ListEvent } from "../../component/ui/list/event/ListEvent";
import { CanyonBuffItemVo } from "./vos/CanyonBuffItemVo";
import { BuffPool_Canyon_S2C, CanyonBuff_Canyon_S2C, ChooseBuff_Canyon_C2S } from "../../proxy/proto/CanyonProto";
import { CanyonProxy } from "../../proxy/proxy/CanyonProxy";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { CanyonEventType } from "./types/CanyonEventType";
import { List } from "../../extension/basecore/List";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { CanyonSelectBuffViewVo } from "./vos/CanyonSelectBuffViewVo";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { CanyonBattleView } from "./CanyonBattleView";
import { UIMgr } from "../../core/manager/UIMgr";
import { ConstLO } from "../../config/ConstLO";
import { CanyonMainView } from "./CanyonMainView";
import { TimerManager } from "../../core/manager/TimerManager";
import { CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { ViewDarkMask } from "../../core/view/compoment/ViewDarkMask";

const itemPos = {
	[1]: cc.v2(-236, 41),
	[2]: cc.v2(0, 158),
	[3]: cc.v2(236, 41),
};

@RefClass
export class CanyonSelectBuffView extends BasePanel {
	private readonly BuffItemNum = 3;
	private readonly PlayTime = 0.5;
	private readonly Interval = 0.2;

	private comfirm_btn: CommonButtonComponent;
	private item01: CanyonBuffItem;
	private item02: CanyonBuffItem;
	private item03: CanyonBuffItem;
	private auto_select_tip_lb: cc.Label;
	private quick_get_btn: CommonButtonComponent;
	private quick_get_tip_lb: cc.Label;
	private black_bg: cc.Node;

	private _curRemainTiem: number = 0;
	private AutoSelectTime = 0;
	//
	private _module: CanyonModule = CanyonModule.Ins;
	// 当前选中的buff
	private _curSelectBuffItem: CanyonBuffItem = undefined;
	// 参数
	private _params: CanyonSelectBuffViewVo;
	// 自动选择倒计时
	private _autoSelectTimer: number = 0;

	constructor() {
		super();
		this.skinName = "canyon/prefabs/view/canyon_select_buff_view";
		this.isClickMaskerToClose = false;
	}

	public init(root: cc.Node) {
		super.init(root);
		this.AutoSelectTime = Number(ConstLO.get("CanyonBuffWaitCycle").constValue);
		this.comfirm_btn = this.ResBase.getComponent("comfirm_btn", CommonButtonComponent);
		this.auto_select_tip_lb = this.ResBase.getComponent("auto_select_tip_lb", cc.Label);
		this.quick_get_btn = this.ResBase.getComponent("quick_get_btn", CommonButtonComponent);
		this.quick_get_tip_lb = this.ResBase.getComponent("quick_get_tip_lb", cc.Label);
		this.black_bg = this.ResBase.getNode("black_bg");

		for (let i = 1; i <= this.BuffItemNum; i++) {
			let itemName = `item0${i}`;
			this[itemName] = this.ResBase.getComponent(itemName, CanyonBuffItem);
			this[itemName].reset();
		}

		this._resetShow();
	}

	public initRunData(params: CanyonSelectBuffViewVo) {
		super.initRunData(params);

		this._params = params;
		this._initItem();

		if (this._params.isShowQuickSelectBtn) {
			this.quick_get_btn.node.active = true;
			this.quick_get_tip_lb.node.active = true;
		} else {
			this.quick_get_btn.node.active = false;
			this.quick_get_tip_lb.node.active = false;
		}
	}

	private _initItem() {
		let buffPool = this._module.buffPool.get(0);
		if (buffPool) {
			this._clearTw();
			this._resetShow();
			this.black_bg.opacity = 191;
			this._curSelectBuffItem = undefined;
			this.darkAlpha = 0;

			buffPool.buffList?.forEach((buff: CanyonBuff_Canyon_S2C, index: number) => {
				let vo: CanyonBuffItemVo = {
					info: buff,
					isSelect: false,
				};

				let buffItemTmp: CanyonBuffItem = this[`item0${index + 1}`];
				if (buffItemTmp) {
					buffItemTmp.data = vo;
					buffItemTmp.reset();

					let itemIndex = index;
					let tw = cc
						.tween(buffItemTmp.node)
						.delay(this.Interval * index)
						.to(this.PlayTime, { scale: 1, position: itemPos[index + 1], rotation: 0, opacity: 255 }, { easing: cc.easing.circOut })
						.call(() => {
							this._twList.remove(tw);
							if (itemIndex == this.BuffItemNum - 1) {
								this._initItemComplete();
							}
						})
						.start();
				}
			});

			this._clearTimer();
			this._curRemainTiem = this.AutoSelectTime - (TimerManager.Ins.getServerTime() - buffPool.dt);
			this.auto_select_tip_lb.string = i18n`${this._curRemainTiem}秒后自动选择`;
			this._autoSelectTimer = TimeMgr.Ins.callInterval(1, this._autoSelectHandler.bind(this));
		} else {
			TimeMgr.Ins.callFew(() => {
				this.close(true);
			});
		}
	}

	/**
	 * buff出现动画播完
	 */
	private _initItemComplete() {
		let tw = cc
			.tween(this.comfirm_btn.node)
			.set({ x: 0, opacity: 0 })
			.to(0.2, { opacity: 255 })
			.call(() => {
				this._twList.remove(tw);
			})
			.start();
		this._twList.add(tw);
	}

	/**
	 * 自动选择buff
	 */
	private _autoSelectHandler() {
		this._curRemainTiem--;

		if (this._curRemainTiem > 0) {
			this.auto_select_tip_lb.string = i18n`${this._curRemainTiem}秒后自动选择`;
			return;
		}

		this._resetShow();
	}

	protected onFocusUpdate() {
		super.onFocusUpdate();
	}

	protected addEvents() {
		super.addEvents();
		this.comfirm_btn.addListener(BtnEventType.OnTouchEnd, this._onComfirmBtnTouchEndHandler, this);
		this.item01.node.on(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		this.item02.node.on(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		this.item03.node.on(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		this._module.addListener(CanyonEventType.ChooseBuffRResponse, this._onChooseBuffRResponseHandler, this);
		this._module.addListener(CanyonEventType.AutoSelectBuff, this._onAutoSelectBuffHandler, this);

		this.quick_get_btn.addListener(BtnEventType.OnTouchEnd, this._onQuickGetBtnTouchEndHandle, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.comfirm_btn.removeListener(BtnEventType.OnTouchEnd, this._onComfirmBtnTouchEndHandler, this);
		this.item01.node.off(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		this.item02.node.off(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		this.item03.node.off(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		this._module.removeListener(CanyonEventType.ChooseBuffRResponse, this._onChooseBuffRResponseHandler, this);
		this._module.removeListener(CanyonEventType.AutoSelectBuff, this._onAutoSelectBuffHandler, this);

		this.quick_get_btn.removeListener(BtnEventType.OnTouchEnd, this._onQuickGetBtnTouchEndHandle, this);
	}

	/**
	 * 确认选择
	 */
	private _onComfirmBtnTouchEndHandler() {
		if (!this._curSelectBuffItem) {
			PopMgr.Ins.show(i18n("请选择Buff!"));
			return;
		}

		this._resetShow();
		this._clearTimer();

		let c2s: ChooseBuff_Canyon_C2S = new ChooseBuff_Canyon_C2S();
		c2s.id = this._curSelectBuffItem.data.info.id;
		CanyonProxy.Ins.ChooseBuffRequest(c2s, []);
	}

	private _twList = new List<cc.Tween>();

	/**
	 * 选中buff回调
	 * @param item
	 */
	private _onListItemTouchedHandler(item: CanyonBuffItem) {
		if (!item) {
			return;
		}

		for (let i = 1; i <= this.BuffItemNum; i++) {
			let buffItemTmp: CanyonBuffItem = this[`item0${i}`];
			buffItemTmp.isSelect = false;
			buffItemTmp.node.zIndex = 0;
		}

		item.isSelect = true;
		item.node.zIndex = cc.macro.MAX_ZINDEX;
		this._curSelectBuffItem = item;
	}

	/**
	 * 选择buff回调
	 */
	private _onChooseBuffRResponseHandler() {
		this.black_bg.opacity = 0;

		for (let i = 1; i <= this.BuffItemNum; i++) {
			let itemName = `item0${i}`;
			let item: CanyonBuffItem = this[itemName];
			if (item != this._curSelectBuffItem) {
				item.reset();
			}
		}

		let targetWorldPos = null;
		if (UIMgr.Ins.isOpenAndShowed(CanyonBattleView)) {
			targetWorldPos = (<CanyonBattleView>UIMgr.Ins.getView(CanyonBattleView))?.getTalentBtnPos();
		} else if (UIMgr.Ins.isOpenAndShowed(CanyonMainView)) {
			targetWorldPos = (<CanyonMainView>UIMgr.Ins.getView(CanyonMainView))?.getChallengeBtn();
		}

		if (targetWorldPos && this._curSelectBuffItem) {
			let targetLocaltionPos = this.root.convertToNodeSpaceAR(targetWorldPos);
			let tw = cc
				.tween(this._curSelectBuffItem.node)
				.to(this.PlayTime, { x: targetLocaltionPos.x, y: targetLocaltionPos.y, rotation: -90, scale: 0, opacity: 100 })
				.call(() => {
					this._twList.remove(tw);
					this._playCompleteHandler();
				})
				.start();
			this._twList.add(tw);
		} else {
			this._playCompleteHandler();
		}
	}

	/**
	 * 服务端自动选择buff后下推
	 * @param target
	 * @param args 选中的buff
	 */
	private _onAutoSelectBuffHandler(target: CanyonModule, args: [CanyonBuff_Canyon_S2C]) {
		let buff: CanyonBuff_Canyon_S2C = args[0];
		if (!buff) {
		}

		for (let i = 1; i <= this.BuffItemNum; i++) {
			let itemName = `item0${i}`;
			let item: CanyonBuffItem = this.ResBase.getComponent(itemName, CanyonBuffItem);
			if (item.data.info.id == buff.id) {
				this._curSelectBuffItem = item;
				this._curSelectBuffItem.isSelect = true;
				break;
			}
		}

		this._resetShow();
		this._onChooseBuffRResponseHandler();
	}

	/**
	 * 一键获取所有buff
	 */
	private _onQuickGetBtnTouchEndHandle() {
		let unlockLimit = Number(ConstLO.get("CanyonQuickSelectBuffUnlockStage").constValue);

		if (this._module.stageInfo.hStageId < unlockLimit) {
			PopMgr.Ins.show(i18n`通关第${unlockLimit}波开启`);
			return;
		}

		UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
			commonTips: i18n`确定一键获取所有天赋加成吗？(系统将会自动随机选择剩余的天赋加成，优先选择高级天赋)`,
			noCancelBtn: false,
			clickCB: (ret) => {
				if (ret.type === 1) {
					CanyonProxy.Ins.ChooseBuffByOneKeyRequest([]);
				} else {
				}
			},
		});
	}

	/**
	 * 选中动画播放完
	 */
	private _playCompleteHandler() {
		let buffPool = this._module.buffPool.get(0);
		if (buffPool) {
			this._initItem();
		} else {
			this.close(true);
		}
	}

	private _clearTimer() {
		if (this._autoSelectTimer > 0) {
			TimeMgr.Ins.remove(this._autoSelectTimer);
			this._autoSelectTimer = 0;
		}
	}

	private _clearTw() {
		while (this._twList.length > 0) {
			this._twList.shift().stop();
		}
	}

	private _resetShow() {
		this.comfirm_btn.node.x = 9999;
		this.auto_select_tip_lb.string = "";
	}

	protected onClose() {
		super.onClose();
		this._clearTimer();
		this._clearTw();
		this._resetShow();
		this._curSelectBuffItem = undefined;
	}
}
