import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SimpleHero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EGuildPositionType_Guild_Enum } from "../../../proxy/proto/GuildProto";
import { ChangePosition_GuildWar_C2S } from "../../../proxy/proto/GuildWarProto";
import { GuildWarProxy } from "../../../proxy/proxy/GuildWarProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { GuildModule } from "../../guild/GuildModule";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarEventType } from "../types/GuildWarEventType";
import { GuildWarRouteInfoItemVo } from "../vos/GuildWarRouteInfoItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildWarRouteInfoItem extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(CommonButtonComponent)
	up_btn: CommonButtonComponent = undefined;

	@property(CommonButtonComponent)
	change_route_btn: CommonButtonComponent = undefined;

	@property(cc.Node)
	player_head_node: cc.Node = undefined;

	@property(ListView)
	hero_list: ListView = undefined;

	@property(cc.Label)
	name_lb: cc.Label = undefined;

	@property(cc.Label)
	order_lb: cc.Label = undefined;

	@property(cc.Label)
	fightcap_lb: cc.Label = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildWarRouteInfoItemVo;
	public get data(): GuildWarRouteInfoItemVo {
		return this._data;
	}
	public set data(data: GuildWarRouteInfoItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private playerHead: PlayerHeadDataComponent;

	onLoad() {
		this.playerHead = this.player_head_node.getComponent(PlayerHeadDataComponent);
		this.playerHead.touchEnable = false;

		this.hero_list.setItemComponent(BaseItem);
		this.hero_list.item.getComponent(BaseItem).touchEnable = false;
	}

	onEnable() {
		this.up_btn.addListener(BtnEventType.OnTouchEnd, this._onUpBtnTouchEndHandler, this);
		this.change_route_btn.addListener(BtnEventType.OnTouchEnd, this._onChangeRouteBtnTouchEndHandler, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			this.playerHead.data = this._data.entityInfo.baseInfo;
			this.name_lb.string = this._data.entityInfo.baseInfo.name;
			this.order_lb.string = this._data.index + "";
			this.fightcap_lb.string = i18n`战力 ${NumberFormatUtils.formatNumStyle1(this._data.entityInfo.baseInfo.fightCap)}`;

			let heroData: IEntityData[] = [];
			this._data.entityInfo.heroList?.forEach((hero: SimpleHero_GameDef_S2C) => {
				heroData.push({
					type: EEntityType_Common_Enum.EEntityTypeHero,
					code: hero.code,
					num: 1,
					originData: hero,
				});
			});
			this.hero_list.dataProvider = heroData;

			// 显隐按钮
			this.up_btn.node.active = false;
			this.change_route_btn.node.active = false;
			if (GuildModule.Ins.playerGuild.position >= EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident) {
				this.change_route_btn.node.active = true;

				if (this._data.index > 1) {
					this.up_btn.node.active = true;
				}
			}
			if (this._data.entityInfo.baseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
				this.change_route_btn.node.active = true;
			}
		}
	}

	onDisable() {
		this.up_btn.removeListener(BtnEventType.OnTouchEnd, this._onUpBtnTouchEndHandler, this);
		this.change_route_btn.removeListener(BtnEventType.OnTouchEnd, this._onChangeRouteBtnTouchEndHandler, this);
	}

	private _onUpBtnTouchEndHandler() {
		if (GuildModule.Ins.playerGuild.position < EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident) {
			PopMgr.Ins.show(i18n("暂无权限"));
			return;
		}

		if (this._data.index <= 1) {
			PopMgr.Ins.show(i18n("已到最高第一顺位"));
			return;
		}

		let c2s: ChangePosition_GuildWar_C2S = new ChangePosition_GuildWar_C2S();
		c2s.playerId = this._data.entityInfo.baseInfo.playerId;
		c2s.position = this._data.index - 1;
		GuildWarProxy.Ins.ChangePositionRequest(c2s, []);
	}

	private _onChangeRouteBtnTouchEndHandler() {
		if (GuildModule.Ins.playerGuild.position < EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident && this._data.entityInfo.baseInfo.playerId != PlayerModule.Ins.playerInfo.playerId) {
			PopMgr.Ins.show(i18n("暂无权限"));
			return;
		}

		GuildWarModule.Ins.dispatchEvent(GuildWarEventType.SelectChangeRouteOperateBtn, this);
	}
}
