import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { BaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GuildWarStatus_Guild_Enum } from "../../proxy/proto/GuildProto";
import { GetMvpInfo_GuildWar_C2S, RoundBattleInfo_GuildWar_S2C, RoundStatusInfo_GuildWar_S2C, StatusInfo_GuildWar_S2C, WarBattleInfo_GuildWar_S2C } from "../../proxy/proto/GuildWarProto";
import { GuildWarProxy } from "../../proxy/proxy/GuildWarProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBasePanel } from "../guild/GuildBasePanel";
import { PlayerHeadDataComponent } from "../player/PlayerHeadDataComponent";
import { GuildWarFightInfoItem } from "./components/GuildWarFightInfoItem";
import { GuildWarModule } from "./GuildWarModule";
import { GuildWarEventType } from "./types/GuildWarEventType";
import { GuildWarFightInfoItemVo } from "./vos/GuildWarFightInfoItemVo";

enum RoundNum {
	None = -1,
	RouneOne = 0,
	RouneTwo = 1,
	RouneThree = 2,
	RouneFour = 3,
	RouneFive = 4,
	RouneSix = 5,
	RouneSeven = 6,
}

@RefClass
export class GuildWarFightInfoView extends GuildBasePanel {
	private round_bg_01: cc.Node;
	private round_lb_01: cc.Label;
	private round_bg_02: cc.Node;
	private round_lb_02: cc.Label;
	private my_guild_item: GuildWarFightInfoItem;
	private fight_list: ScrollerListComponent<GuildWarFightInfoItemVo>;
	private back_btn: CommonButtonComponent;
	private mvp_gp: cc.Node;
	private mvp_title: cc.Node;
	private mvp_none_item: cc.Node;
	private mvp_item: cc.Node;
	private maskPanel: cc.Node;
	private title_lb: cc.Label;

	private round_tab_bar: TabBarComponent;
	private _curRoundNum: RoundNum = RoundNum.None;
	private _module: GuildWarModule = GuildWarModule.Ins;

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_fight_info_view";
	}

	public init(root: cc.Node) {
		super.init(root);

		this.round_bg_01 = this.ResBase.getNode("round_bg_01");
		this.round_lb_01 = this.ResBase.getComponent("round_lb_01", cc.Label);
		this.title_lb = this.ResBase.getComponent("title_lb", cc.Label);
		this.round_bg_02 = this.ResBase.getNode("round_bg_02");
		this.round_lb_02 = this.ResBase.getComponent("round_lb_02", cc.Label);
		this.my_guild_item = this.ResBase.getComponent("my_guild_item", GuildWarFightInfoItem);
		this.round_tab_bar = this.ResBase.getComponent("round_tab_bar", TabBarComponent);
		this.round_tab_bar.onItemSelectCallback = this._onTabbarSelect.bind(this);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.fight_list = this.ResBase.getComponent("fight_list", ScrollerListComponent);
		this.fight_list.setItemComponent(GuildWarFightInfoItem);
		this.mvp_gp = this.ResBase.getNode("mvp_gp");
		this.mvp_gp.active = true;
		this.mvp_gp.opacity = 0;
		this.mvp_none_item = this.ResBase.getNode("mvp_none_item");
		this.mvp_none_item.active = true;
		this.mvp_none_item.removeFromParent();
		this.mvp_item = this.ResBase.getNode("mvp_item");
		this.mvp_item.active = true;
		this.mvp_item.removeFromParent();
		this.mvp_title = this.ResBase.getNode("mvp_title");
		this.mvp_title.active = true;
		this.mvp_title.removeFromParent();
		this.maskPanel = this.ResBase.getNode("maskPanel");
		this.maskPanel.active = false;
		let CanvasSize = cc.view.getCanvasSize();
		this.maskPanel.width = CanvasSize.width;
		this.maskPanel.height = CanvasSize.height;

		this._initTabBar();
	}

	//在此处初始化界面数据
	private _initTabBar(): void {
		let arr: ITabBarItemData[] = [
			{
				backgroundSelected: ResPathUtils.getCommonTexturePath("tab/common_yq_1"),
				background: ResPathUtils.getCommonTexturePath("tab/common_yq_0"),
				index: RoundNum.RouneOne,
				text: "第一轮",
			},
			{
				backgroundSelected: ResPathUtils.getCommonTexturePath("tab/common_yq_1"),
				background: ResPathUtils.getCommonTexturePath("tab/common_yq_0"),
				index: RoundNum.RouneTwo,
				text: "第二轮",
			},
			{
				backgroundSelected: ResPathUtils.getCommonTexturePath("tab/common_yq_1"),
				background: ResPathUtils.getCommonTexturePath("tab/common_yq_0"),
				index: RoundNum.RouneThree,
				text: "第三轮",
			},
			{
				backgroundSelected: ResPathUtils.getCommonTexturePath("tab/common_yq_1"),
				background: ResPathUtils.getCommonTexturePath("tab/common_yq_0"),
				index: RoundNum.RouneFour,
				text: "第四轮",
			},
			{
				backgroundSelected: ResPathUtils.getCommonTexturePath("tab/common_yq_1"),
				background: ResPathUtils.getCommonTexturePath("tab/common_yq_0"),
				index: RoundNum.RouneFive,
				text: "第五轮",
			},
			{
				backgroundSelected: ResPathUtils.getCommonTexturePath("tab/common_yq_1"),
				background: ResPathUtils.getCommonTexturePath("tab/common_yq_0"),
				index: RoundNum.RouneSix,
				text: "第六轮",
			},
			{
				backgroundSelected: ResPathUtils.getCommonTexturePath("tab/common_yq_1"),
				background: ResPathUtils.getCommonTexturePath("tab/common_yq_0"),
				index: RoundNum.RouneSeven,
				text: "第七轮",
			},
		];

		this.round_tab_bar.setData(arr);
	}

	private _onTabbarSelect(index: number, data?: ITabBarItemData) {
		if (!data || this._curRoundNum - 1 == data.index) return;

		// if (data.index + 1 > this._module.curRound) {
		if (data.index + 1 == this._module.curRoundPhaseTiemInfo.roundNum && this._module.getCurPhaseInfo().status < GuildWarStatus_Guild_Enum.Adjust) {
			if (this._module.curRoundPhaseTiemInfo.roundNum == 1) {
				this._curRoundNum = 1;
				this._updateList();
			} else {
				this.round_tab_bar.setIndex(this._curRoundNum - 1);
				PopMgr.Ins.show(i18n("蝶屋匹配中"));
			}
			return;
		}

		if (data.index + 1 > this._module.curRoundPhaseTiemInfo.roundNum) {
			this.round_tab_bar.setIndex(this._curRoundNum - 1);
			PopMgr.Ins.show(i18n("轮次尚未开启匹配，敬请期待"));
			return;
		}

		this._curRoundNum = data.index + 1;
		this.title_lb.string = i18n("第"+this._curRoundNum+"轮对战");
		this._updateList();
	}

	private _roundInfoStore: Dictionary<number, List<WarBattleInfo_GuildWar_S2C>> = new Dictionary<number, List<WarBattleInfo_GuildWar_S2C>>();

	public initRunData() {
		super.initRunData();

		let self = this;
		this._module.roundBattleInfos.forEach((info: RoundBattleInfo_GuildWar_S2C) => {
			let warInfoList = new List<WarBattleInfo_GuildWar_S2C>();
			info?.battleInfos?.forEach((warInfo: WarBattleInfo_GuildWar_S2C) => {
				if (warInfo.left?.guildId != self._module.self.guild.id && warInfo.right?.guildId != self._module.self.guild.id) {
					warInfoList.add(warInfo);
				}
			});

			this._roundInfoStore.add(info.round, warInfoList);
		});

		let phaseInfo: StatusInfo_GuildWar_S2C = this._module.getCurPhaseInfo();
		let curRoundPhaseTiemInfo: RoundStatusInfo_GuildWar_S2C = this._module.curRoundPhaseTiemInfo;
		let routeType = phaseInfo.status > GuildWarStatus_Guild_Enum.GuildMatch ? curRoundPhaseTiemInfo.roundNum - 1 : curRoundPhaseTiemInfo.roundNum - 2;
		routeType = routeType < 0 ? 0 : routeType;

		this.round_tab_bar.setIndex(routeType);
		this.title_lb.string = i18n("第"+routeType+"轮对战");
	}

	protected addEvents() {
		super.addEvents();
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.maskPanel.on(cc.Node.EventType.TOUCH_END, this._onMaskPanelTouchEndHandle, this);

		this._module.addListener(GuildWarEventType.LookMvpBtn, this._onLookMvpBtnHandler, this);
		this._module.addListener(GuildWarEventType.MvpInfoUpdate, this._showMvpPanel, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.maskPanel.off(cc.Node.EventType.TOUCH_END, this._onMaskPanelTouchEndHandle, this);

		this._module.removeListener(GuildWarEventType.LookMvpBtn, this._onLookMvpBtnHandler, this);
		this._module.removeListener(GuildWarEventType.MvpInfoUpdate, this._showMvpPanel, this);
	}

	/**点击返回 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	// 触摸点击层，关闭操作框
	private _onMaskPanelTouchEndHandle() {
		this.mvp_gp.opacity = 0;
		this.maskPanel.active = false;
	}

	private _curMVPShowRound: number = 0;
	private _curMVPShowGuild: number = 0;
	private _mvpGpLocalPos: cc.Vec3 = null;

	/**
	 * 查看mvp
	 * @param target
	 * @param args
	 */
	private _onLookMvpBtnHandler(target: GuildWarModule, args: [cc.Vec3, GetMvpInfo_GuildWar_C2S]) {
		let worldPos = args[0];
		let c2s: GetMvpInfo_GuildWar_C2S = args[1];

		this._curMVPShowRound = c2s.round;
		this._curMVPShowGuild = c2s.guildId;

		this._mvpGpLocalPos = this.root.convertToNodeSpaceAR(worldPos);

		let mvpInfo = this._module.getMvpInfoByRound(c2s.round, c2s.guildId);
		if (mvpInfo) {
			this._showMvpPanel(this._module, [c2s.round, c2s.guildId, mvpInfo]);
		} else {
			GuildWarProxy.Ins.GetMvpInfoRequest(c2s, [c2s]);
		}
	}

	/**
	 * 打开mvp面板
	 * @param target
	 * @param args
	 */
	private _showMvpPanel(target: GuildWarModule, args: [number, number, List<BaseInfo_GameDef_S2C>]) {
		let round = args[0];
		let guildId = args[1];
		if (this._curMVPShowRound != round || this._curMVPShowGuild != guildId) {
			return;
		}

		if (this._mvpGpLocalPos.x > 0) {
			this.mvp_gp.x = this._mvpGpLocalPos.x - 190;
		} else {
			this.mvp_gp.x = this._mvpGpLocalPos.x + 190;
		}
		this.mvp_gp.y = this._mvpGpLocalPos.y;
		this.mvp_gp.opacity = 255;

		if (this.mvp_title.parent) {
			this.mvp_title.removeFromParent();
		}

		this.mvp_gp.destroyAllChildren();

		this.maskPanel.active = true;

		let baseInfo = args[2];
		if (baseInfo?.length > 0) {
			baseInfo.forEach((info: BaseInfo_GameDef_S2C) => {
				let item = cc.instantiate(this.mvp_item);
				item.getChildByName("playerName").getComponent(cc.Label).string = info.name;
				item.getChildByName("player_node").getChildByName("playerHead").getComponent(PlayerHeadDataComponent).data = info;
				this.mvp_gp.addChild(item);
			});
		} else {
			let emptyItem = cc.instantiate(this.mvp_none_item);
			this.mvp_gp.addChild(emptyItem);
		}

		this.mvp_gp.insertChild(this.mvp_title, 0);
	}

	private _updateList() {
		let mySelfInfo = this._module.getMyGuildBattleInfoByRound(this._curRoundNum);

		let listData: GuildWarFightInfoItemVo[] = [];
		let myGuildVo = new GuildWarFightInfoItemVo();
		myGuildVo.info = mySelfInfo;
		myGuildVo.round = this._curRoundNum;

		// if (this._curRoundNum == this._module.curRound) {
		if (this._curRoundNum == this._module.curRoundPhaseTiemInfo.roundNum) {
			// 选中当前论
			if (mySelfInfo) {
				this.fight_list.scrollerView.node.y = 109;
				this.fight_list.scrollerView.node.height = 806 - (388 - 109);

				this.round_lb_01.string = i18n("本联盟对战");
				// this.round_bg_02.active = true;
				this.round_lb_02.string = i18n("其他对战");

				this.my_guild_item.node.active = true;
				this.my_guild_item.data = myGuildVo;
			} else {
				this.fight_list.scrollerView.node.y = 388;
				this.fight_list.scrollerView.node.height = 806;

				this.round_lb_01.string = i18n`第${NumberFormatUtils.formatToCNNum(this._curRoundNum)}轮对战`;
				// this.round_bg_02.active = false;
				this.round_lb_02.string = "";

				this.my_guild_item.node.active = false;
			}
		} else {
			// 非当前轮
			this.fight_list.scrollerView.node.y = 388;
			this.fight_list.scrollerView.node.height = 806;
			this.round_lb_01.string = i18n`第${NumberFormatUtils.formatToCNNum(this._curRoundNum)}轮对战`;
			this.round_lb_02.string = "";
			// this.round_bg_02.active = false;
			this.my_guild_item.node.active = false;

			if (mySelfInfo) {
				listData.push(myGuildVo);
			}
		}

		this._roundInfoStore.getValue(this._curRoundNum)?.forEach((info: WarBattleInfo_GuildWar_S2C) => {
			let vo = new GuildWarFightInfoItemVo();
			vo.info = info;
			vo.round = this._curRoundNum;
			listData.push(vo);
		});

		this.fight_list.dataProvider = listData;
	}

	protected onClose() {
		this.maskPanel.active = false;
		super.onClose();
	}

	public destroy() {
		this.mvp_item.destroy();
		this.mvp_none_item.destroy();
		super.destroy();
	}
}
