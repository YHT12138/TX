import { ListView } from "../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { TimerManager } from "../../core/manager/TimerManager";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GuildWarStatus_Guild_Enum } from "../../proxy/proto/GuildProto";
import { BattleRecord_GuildWar_S2C, RouteBattleRecord_GuildWar_S2C } from "../../proxy/proto/GuildWarProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBasePanel } from "../guild/GuildBasePanel";
import { GuildModule } from "../guild/GuildModule";
import { GuildWarFightDetailInfoItem } from "./components/GuildWarFightDetailInfoItem";
import { GuildWarFightDetailResultItem } from "./components/GuildWarFightDetailResultItem";
import { GuildWarModule } from "./GuildWarModule";
import { GuildWarFightDetailInfoItemVo } from "./vos/GuildWarFightDetailInfoItemVo";
import { GuildWarFightDetailResultItemVo } from "./vos/GuildWarFightDetailResultItemVo";
import { GuildWarFightDetailViewVo } from "./vos/GuildWarFightDetailViewVo";

enum RouteType {
	None = -1,
	Top,
	Mid,
	Bot,
}

@RefClass
export class GuildWarFightDetailView extends GuildBasePanel {
	private readonly ListHeight: number = 728;
	private readonly ListY_01: number = 357;
	private readonly ListY_02: number = 150;

	private fight_list: ListView;
	private route_tab_bar: TabBarComponent;
	private back_btn: CommonButtonComponent;
	private result_item: GuildWarFightDetailResultItem;
	private remain_team_lb_l: cc.Label;
	private remain_team_lb_r: cc.Label;

	private _params: GuildWarFightDetailViewVo = null;
	private _curRouteType: RouteType = RouteType.None;
	private _recordsInfo: Dictionary<number, List<BattleRecord_GuildWar_S2C>> = new Dictionary<number, List<BattleRecord_GuildWar_S2C>>();

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_fight_detail_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.fight_list = this.ResBase.getComponent("fight_list", ListView);
		this.fight_list.setItemComponent(GuildWarFightDetailInfoItem);
		this.route_tab_bar = this.ResBase.getComponent("route_tab_bar", TabBarComponent);
		this.route_tab_bar.onItemSelectCallback = this._onTabbarSelect.bind(this);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.result_item = this.ResBase.getComponent("result_item", GuildWarFightDetailResultItem);
		this.remain_team_lb_l = this.ResBase.getComponent("remain_team_lb_l", cc.Label);
		this.remain_team_lb_r = this.ResBase.getComponent("remain_team_lb_r", cc.Label);

		this._initTabBar();
	}

	//在此处初始化界面数据
	private _initTabBar(): void {
		let arr: ITabBarItemData[] = [
			{
				backgroundSelected: "guild_war/ui/ui_atlas/gj_btn_anniuxz",
				background: "guild_war/ui/ui_atlas/gj_btn_anniuwx",
				index: RouteType.Top,
				text: "上路战况",
			},
			{
				backgroundSelected: "guild_war/ui/ui_atlas/gj_btn_anniuxz",
				background: "guild_war/ui/ui_atlas/gj_btn_anniuwx",
				index: RouteType.Mid,
				text: "中路战况",
			},
			{
				backgroundSelected: "guild_war/ui/ui_atlas/gj_btn_anniuxz",
				background: "guild_war/ui/ui_atlas/gj_btn_anniuwx",
				index: RouteType.Bot,
				text: "下路战况",
			},
		];

		this.route_tab_bar.setData(arr);
	}

	private _onTabbarSelect(index: number, data?: ITabBarItemData) {
		if (this._curRouteType - 1 == data.index) return;

		this._curRouteType = data.index + 1;
		this._updateList();
	}

	public initRunData(params: GuildWarFightDetailViewVo) {
		super.initRunData(params);
		this._params = params;

		params.records?.forEach((info: RouteBattleRecord_GuildWar_S2C) => {
			this._recordsInfo.add(info.index, info.records);
		});

		let routeType = this._curRouteType == RouteType.None ? RouteType.Top : this._curRouteType - 1;
		this.route_tab_bar.setIndex(routeType);
	}

	protected addEvents() {
		super.addEvents();
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
	}

	private _updateList() {
		let joinBattleL = new List<number>();
		let joinBattleR = new List<number>();

		let dataList: GuildWarFightDetailInfoItemVo[] = [];
		let records: List<BattleRecord_GuildWar_S2C> = this._recordsInfo.getValue(this._curRouteType);
		records?.forEach((info: BattleRecord_GuildWar_S2C) => {
			if (TimerManager.Ins.getServerTime() >= info.battleDt) {
				let vo: GuildWarFightDetailInfoItemVo = new GuildWarFightDetailInfoItemVo();
				vo.info = info;
				vo.challengerBaseInfo = GuildWarModule.Ins.getBaseInfo(info.challenger);
				vo.beChallengerBaseInfo = GuildWarModule.Ins.getBaseInfo(info.beChallenger);
				dataList.unshift(vo);

				// 计算两边都有哪些人上场了
				if (this._params.isNeedCal) {
					let isChallengerAreMy = false;
					if (GuildModule.Ins.getMemberByPlayerId(info.challenger)) {
						isChallengerAreMy = true;
					}

					if (isChallengerAreMy) {
						if (!joinBattleL.contains(info.challenger)) {
							joinBattleL.add(info.challenger);
						}
						if (!joinBattleR.contains(info.beChallenger)) {
							joinBattleR.add(info.beChallenger);
						}
					} else {
						if (!joinBattleL.contains(info.beChallenger)) {
							joinBattleL.add(info.beChallenger);
						}
						if (!joinBattleR.contains(info.challenger)) {
							joinBattleR.add(info.challenger);
						}
					}
				}
			}
		});
		this.fight_list.dataProvider = dataList;

		if (records && dataList.length == records.length) {
			this.fight_list.scrollView.node.y = this.ListY_02;
			this.fight_list.scrollView.node.height = this.ListHeight - (this.ListY_01 - this.ListY_02);

			this.result_item.node.opacity = 255;

			let vo = new GuildWarFightDetailResultItemVo();
			vo.recordInfo = this._params.records.get(this._curRouteType - 1);
			vo.leftGuildId = this._params.leftGuildId;
			vo.rightGuildId = this._params.rightGuildId;
			this.result_item.data = vo;
		} else if (!records && this._recordsInfo.contains(this._curRouteType)) {
			this.fight_list.scrollView.node.y = this.ListY_02;
			this.fight_list.scrollView.node.height = this.ListHeight - (this.ListY_01 - this.ListY_02);

			this.result_item.node.opacity = 255;

			let vo = new GuildWarFightDetailResultItemVo();
			vo.recordInfo = this._params.records.get(this._curRouteType - 1);
			vo.leftGuildId = this._params.leftGuildId;
			vo.rightGuildId = this._params.rightGuildId;
			this.result_item.data = vo;
		} else {
			this.fight_list.scrollView.node.y = this.ListY_01;
			this.fight_list.scrollView.node.height = this.ListHeight;

			this.result_item.node.opacity = 0;
		}

		if (this._params.isShowLeftNum) {
			// 计算剩余待战队伍
			let leftTeamL: number = 0;
			let leftTeamR: number = 0;
			if (this._params.isNeedCal) {
				for (let i = 0, len = GuildWarModule.Ins.self?.routes?.length || 0; i < len; i++) {
					let routeInfo = GuildWarModule.Ins.self.routes.get(i);
					if (routeInfo.index == this._curRouteType) {
						leftTeamL = (routeInfo.entities?.length || 0) - joinBattleL.length;
						break;
					}
				}

				for (let i = 0, len = GuildWarModule.Ins.opponent?.routes?.length || 0; i < len; i++) {
					let routeInfo = GuildWarModule.Ins.opponent.routes.get(i);
					if (routeInfo.index == this._curRouteType) {
						leftTeamR = (routeInfo.entities?.length || 0) - joinBattleR.length;
						break;
					}
				}
				
				if (leftTeamL < 0 || leftTeamR < 0) {
					PopMgr.Ins.show("数据缺失，请重新打开界面");
					this.close();
					return;
				}
			} else {
				leftTeamL = this._params.leftNums_l?.get(this._curRouteType - 1) || 0;
				leftTeamR = this._params.leftNums_r?.get(this._curRouteType - 1) || 0;
			}

			this.remain_team_lb_l.string = i18n`待战队伍\n（${leftTeamL}人）`;
			this.remain_team_lb_r.string = i18n`待战队伍\n（${leftTeamR}人）`;
		} else {
			this.remain_team_lb_l.string = "";
			this.remain_team_lb_r.string = "";
		}
	}

	/**点击返回 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	protected onClose() {
		super.onClose();
		this._curRouteType = RouteType.None;
		this._recordsInfo.clear();
	}
}
