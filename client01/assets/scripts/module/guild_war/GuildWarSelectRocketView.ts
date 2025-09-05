import { PopMgr } from "../../core/popMessage/PopMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSpine } from "../../extension/game/GameSpine";
import { GuildWarStatus_Guild_Enum } from "../../proxy/proto/GuildProto";
import { StatusInfo_GuildWar_S2C, ZhaoMing_GuildWar_C2S } from "../../proxy/proto/GuildWarProto";
import { GuildWarProxy } from "../../proxy/proxy/GuildWarProxy";
import { CommonModule } from "../common/CommonModule";
import { ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { GuildBasePanel } from "../guild/GuildBasePanel";
import { GuildBaseView } from "../guild/GuildBaseView";
import { GuildWarModule } from "./GuildWarModule";
import { GuildWarEventType } from "./types/GuildWarEventType";
import { RouteMap2Name, RouteType } from "./types/GuildWarType";
import { GuildWarSelectRocketViewVo } from "./vos/GuildWarSelectRocketViewVo";

@RefClass
export class GuildWarSelectRocketView extends GuildBaseView {
	private readonly RouteNum = 3;

	private lighting_Top_arrow: cc.Node;
	private lighting_Mid_arrow: cc.Node;
	private lighting_Bot_arrow: cc.Node;
	private select_area_Top: cc.Node;
	private select_area_Mid: cc.Node;
	private select_area_Bot: cc.Node;
	private rocket_eff: GameSpine;
	private black_bg: cc.Node;

	// 当前阶段信息
	private _curPhaseInfo: StatusInfo_GuildWar_S2C = undefined;
	// 界面参数
	private _params: GuildWarSelectRocketViewVo = undefined;
	//
	private _module: GuildWarModule = GuildWarModule.Ins;

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_select_rocket_view";
	}

	public init(root: cc.Node) {
		super.init(root);

		for (let routeIndex in RouteMap2Name) {
			let routeName = RouteMap2Name[routeIndex];

			this[`lighting_${routeName}_arrow`] = this.ResBase.getNode(`lighting_${routeName}_arrow`);
			(<cc.Node>this[`lighting_${routeName}_arrow`]).opacity = 0;

			this[`select_area_${routeName}`] = this.ResBase.getNode(`select_area_${routeName}`);
		}

		this.rocket_eff = this.ResBase.getComponent("rocket_eff", GameSpine);
		this.rocket_eff.node.active = false;
	}

	public initRunData(args: GuildWarSelectRocketViewVo) {
		super.initRunData();
		this._params = args;

		this._curPhaseInfo = this._module.getCurPhaseInfo();

		for (let routeIndex in RouteMap2Name) {
			let routeName = RouteMap2Name[routeIndex];

			let arrowPos: cc.Vec3 = this.root.convertToNodeSpaceAR(this._params.towerPos.get(Number(routeIndex) - 1));
			arrowPos.y += 143;

			let arrow: cc.Node = this[`lighting_${routeName}_arrow`];
			arrow.stopAllActions();
			arrow.opacity = 255;
			arrow.position = arrowPos;

			(<cc.Node>this[`select_area_${routeName}`]).position = arrowPos;

			let tw = cc.tween(arrow);
			tw.set({ y: arrowPos.y + 200 });
			tw.to(0.4, { y: arrowPos.y }, { easing: cc.easing.backOut });
			tw.call(() => {
				let repeatTw = cc.tween(arrow);
				repeatTw.to(0.5, { y: arrowPos.y + 15 });
				repeatTw.to(0.5, { y: arrowPos.y });
				repeatTw.union();
				repeatTw.repeatForever();
				repeatTw.start();
			});
			tw.start();
		}
	}

	protected addEvents() {
		super.addEvents();

		for (let routeIndex in RouteMap2Name) {
			let routeName = RouteMap2Name[routeIndex];
			let arrow: cc.Node = this[`select_area_${routeName}`];
			arrow.on(cc.Node.EventType.TOUCH_END, this._onSelectHandler, this);
		}

		this.root.on(cc.Node.EventType.TOUCH_END, this._onRootTouchEndHandler, this);

		this._module.addListener(GuildWarEventType.ZmInfoUpdate, this._onZmInfoUpdateHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();

		for (let routeIndex in RouteMap2Name) {
			let routeName = RouteMap2Name[routeIndex];
			let arrow: cc.Node = this[`select_area_${routeName}`];
			arrow.off(cc.Node.EventType.TOUCH_END, this._onSelectHandler, this);
		}

		this.root.off(cc.Node.EventType.TOUCH_END, this._onRootTouchEndHandler, this);

		this._module.removeListener(GuildWarEventType.ZmInfoUpdate, this._onZmInfoUpdateHandler, this);
	}

	/**
	 * 点击箭头选择照明路线
	 */
	private _onSelectHandler(e: cc.Event.EventTouch) {
		let routeIndex = 0;
		for (let i = 1; i <= this.RouteNum; i++) {
			let arrow: cc.Node = this[`select_area_${RouteMap2Name[i]}`];
			if (arrow == e.target) {
				routeIndex = i;
				break;
			}
		}

		if (this._curPhaseInfo.status != GuildWarStatus_Guild_Enum.Adjust && routeIndex == 0) {
			return;
		}
		let IndexMapName = {
			[1]: "上",
			[2]: "中",
			[3]: "下",
		};

		let param: ICommonTipsDialogData = {
			commonTips: i18n`是否将照明火箭发射至敌方中${i18n(IndexMapName[routeIndex])}路？`,
			// cb: true,
			// source: "MagicalUpLevelSubView",
			noCancelBtn: false,
			noOKBtn: false,
			clickCB: (ret: { type: number }) => {
				if (ret.type) {
					GuildWarModule.Ins.isUseRocket = true;

					let c2s: ZhaoMing_GuildWar_C2S = new ZhaoMing_GuildWar_C2S();
					c2s.index = routeIndex;
					GuildWarProxy.Ins.ZhaoMingRequest(c2s);
				}
			},
			clickBtnClose: true,
		};
		CommonModule.Ins.showCommonTip(param);
	}

	private _onRootTouchEndHandler(e: cc.Event.EventTouch) {
		this.close();
	}

	private _onZmInfoUpdateHandler() {
		let playRocketEff = () => {
			let action = this.rocket_eff.defaultAnimation || this.rocket_eff.animation;
			this.rocket_eff.play(action, false, true);
			this.rocket_eff.setCompleteListener(() => {
				this.rocket_eff.setCompleteListener(null);
				this.close(true);
			});
		}
		
		this.rocket_eff.node.active = true;
		if (this.rocket_eff.isLoaded) {
			playRocketEff();
		} else {
			this.rocket_eff.setLoadCompletedHandle(() => {
				this.rocket_eff.setLoadCompletedHandle(null);
				playRocketEff();
			});
		}
	}

	protected onClose() {
		for (let routeIndex in RouteMap2Name) {
			let routeName = RouteMap2Name[routeIndex];
			let arrow: cc.Node = this[`lighting_${routeName}_arrow`];
			arrow.stopAllActions();
		}

		GuildWarModule.Ins.isUseRocket = false;

		super.onClose();
	}
}
