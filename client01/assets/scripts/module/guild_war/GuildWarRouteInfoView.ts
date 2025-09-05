import { ListView } from "../../component/ui/list/ListView";
import { ConstLO } from "../../config/ConstLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { ChangeRoute_GuildWar_C2S, WarPlayerEntity_GuildWar_S2C } from "../../proxy/proto/GuildWarProto";
import { GuildWarProxy } from "../../proxy/proxy/GuildWarProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBasePanel } from "../guild/GuildBasePanel";
import { GuildWarRouteInfoItem } from "./components/GuildWarRouteInfoItem";
import { GuildWarModule } from "./GuildWarModule";
import { GuildWarEventType } from "./types/GuildWarEventType";
import { RouteType } from "./types/GuildWarType";
import { GuildWarRouteInfoItemVo } from "./vos/GuildWarRouteInfoItemVo";
import { GuildWarRouteInfoViewVo } from "./vos/GuildWarRouteInfoViewVo";

const IndexMapName = {
	[1]: "路战况",
	[2]: "路战况",
	[3]: "路战况",
};
const IndexMapName2 = {
	[1]: "上",
	[2]: "中",
	[3]: "下",
};
@RefClass
export class GuildWarRouteInfoView extends GuildBasePanel {
	private title_lb: cc.Label;
	private title_lb2: cc.Label;
	private team_num_lb: cc.Label;
	private team_list: ListView;
	private _operateGp: cc.Node;
	private _maskPanel: cc.Node;
	private _operationBtn: cc.Node;

	private _params: GuildWarRouteInfoViewVo = undefined;

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_route_info_view";
	}

	public init(root: cc.Node) {
		super.init(root);

		this.title_lb = this.ResBase.getComponent("title_lb", cc.Label);
		this.title_lb2 = this.ResBase.getComponent("title_lb2", cc.Label);
		this.team_num_lb = this.ResBase.getComponent("team_num_lb", cc.Label);
		this.team_list = this.ResBase.getComponent("team_list", ListView);
		this.team_list.setItemComponent(GuildWarRouteInfoItem);
		this._operateGp = this.ResBase.getNode("operateGp");
		this._operateGp.active = false;
		this._maskPanel = this.ResBase.getNode("maskPanel");
		this._maskPanel.active = false;
		this._operationBtn = this.ResBase.getNode("operationBtn");
		this._operationBtn.getComponent(cc.BlockInputEvents).enabled = false;
		this._operationBtn.removeFromParent();
	}

	public initRunData(args: GuildWarRouteInfoViewVo) {
		super.initRunData();
		this._params = args;

		this.title_lb.string = i18n(IndexMapName[this._params.routeInfo.index]);
		this.title_lb2.string = i18n(IndexMapName2[this._params.routeInfo.index]);

		let teamListData: GuildWarRouteInfoItemVo[] = [];
		this._params.routeInfo?.entities?.forEach((entity: WarPlayerEntity_GuildWar_S2C, index: number) => {
			let vo = new GuildWarRouteInfoItemVo();
			vo.index = index + 1;
			vo.routeIndex = this._params.routeInfo.index;
			vo.entityInfo = entity;

			teamListData.push(vo);
		});
		this.team_list.dataProvider = teamListData;

		// 人数
		let GuildWarRoutePlayerLimit = Number(ConstLO.get("GuildWarRoutePlayerLimit").constValue);
		this.team_num_lb.string = `${teamListData.length} / ${GuildWarRoutePlayerLimit}`;
	}

	protected addEvents() {
		super.addEvents();
		this._operateGp.on(cc.Node.EventType.TOUCH_END, this._onOperateGpTouchEndHandle, this);
		this._maskPanel.on(cc.Node.EventType.TOUCH_END, this._onMaskPanelTouchEndHandle, this);
		GuildWarModule.Ins.addListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);
		GuildWarModule.Ins.addListener(GuildWarEventType.SelectChangeRouteOperateBtn, this._onSelectChangeRouteOperateBtnHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._operateGp.off(cc.Node.EventType.TOUCH_END, this._onOperateGpTouchEndHandle, this);
		this._maskPanel.off(cc.Node.EventType.TOUCH_END, this._onMaskPanelTouchEndHandle, this);
		GuildWarModule.Ins.removeListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);
		GuildWarModule.Ins.removeListener(GuildWarEventType.SelectChangeRouteOperateBtn, this._onSelectChangeRouteOperateBtnHandler, this);
	}

	private _onSelfGuildInfoUpdateHandler() {
		let routeInfo = null;
		for (let i = 0, len = GuildWarModule.Ins.self.routes.length; i < len; i++) {
			let routeInfoTmp = GuildWarModule.Ins.self.routes.get(i);
			if (routeInfoTmp.index == this._params.routeInfo.index) {
				routeInfo = routeInfoTmp;
				break;
			}
		}

		this._params.routeInfo = routeInfo;
		this.initRunData(this._params);
	}

	/**
	 * 点击线路按钮
	 * @param e
	 * @returns
	 */
	private _onOperateGpTouchEndHandle(e: cc.Event.EventTouch) {
		let touchIndex: number = this._operateGp.children.indexOf(e.target);
		if (touchIndex == -1) {
			return;
		}

		this.switchOperationGp(false);

		let data: GuildWarRouteInfoItemVo = this._curSelectMemberItem.data;
		let routeIndex = this._operationTypeList[touchIndex];

		let c2s: ChangeRoute_GuildWar_C2S = new ChangeRoute_GuildWar_C2S();
		c2s.index = routeIndex;
		c2s.playerId = data.entityInfo.baseInfo.playerId;
		GuildWarProxy.Ins.ChangeRouteRequest(c2s, []);
	}

	// 触摸点击层，关闭操作框
	private _onMaskPanelTouchEndHandle() {
		this.switchOperationGp(false);
	}

	private switchOperationGp(show: boolean) {
		if (show) {
			// 显示操作框时。将点击层、操作框 add到根节点，
			this._maskPanel.active = true;
			this._operateGp.active = true;

			let posInSrc = this.root.convertToNodeSpaceAR(this._curSelectMemberItem.change_route_btn.node.convertToWorldSpaceAR(cc.Vec2.ZERO));
			// posInSrc.x -= this._curSelectMemberItem.openOperationBtn.node.width / 4 + this._operateGp.width / 2;
			// posInSrc.y -= this._curSelectMemberItem.openOperationBtn.node.height / 4;
			// this._operateGp.position = posInSrc;

			posInSrc.y -= 30;
			this._operateGp.y = posInSrc.y;
		} else {
			// 隐藏操作框时。将点击层、操作框 add到本节点
			this._maskPanel.active = false;
			this._operateGp.active = false;
		}
	}

	// 当前操作的成员
	private _curSelectMemberItem: GuildWarRouteInfoItem;
	// 记录操作按钮的类型，index为按钮的index
	private _operationTypeList: number[] = [];
	//
	private OperationName = {
		[RouteType.Top]: "派往上路",
		[RouteType.Mid]: "派往中路",
		[RouteType.Bot]: "派往下路",
	};

	/**
	 * 操作成员
	 * @param target
	 * @param args
	 */
	private _onSelectChangeRouteOperateBtnHandler(target: GuildWarModule, args: any[]) {
		this._curSelectMemberItem = null;

		this._curSelectMemberItem = args[0];
		if (!this._operateGp.active) {
			this._operationTypeList.length = 0;

			let data: GuildWarRouteInfoItemVo = this._curSelectMemberItem.data;

			switch (data.routeIndex) {
				case RouteType.Top: {
					this._operationTypeList.push(RouteType.Mid);
					this._operationTypeList.push(RouteType.Bot);
					break;
				}
				case RouteType.Mid: {
					this._operationTypeList.push(RouteType.Top);
					this._operationTypeList.push(RouteType.Bot);
					break;
				}
				case RouteType.Bot: {
					this._operationTypeList.push(RouteType.Top);
					this._operationTypeList.push(RouteType.Mid);
					break;
				}
			}

			this._operateGp.removeAllChildren();
			this._operationTypeList.forEach((type: number) => {
				let btn = cc.instantiate(this._operationBtn);
				let btnComp = btn.getComponent(CommonButtonComponent);
				btnComp.label.string = i18n(this.OperationName[type]);
				btn.active = true;
				this._operateGp.addChild(btn);
			});
			this.switchOperationGp(true);
		} else {
			this.switchOperationGp(false);
		}
	}
}
