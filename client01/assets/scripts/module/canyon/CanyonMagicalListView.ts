import { ListView } from "../../component/ui/list/ListView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { CanyonMagicalListItem } from "./components/CanyonMagicalListItem";
import { CanyonMagicalListViewVo } from "./vos/CanyonMagicalListViewVo";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { CanyonMagicalListItemVo } from "./vos/CanyonMagicalListItemVo";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { GameButton } from "../../extension/game/GameButton";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { Magical_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";

@RefClass
export class CanyonMagicalListView extends BasePanel {
	private _img_title: GameSprite;
	private _title_eff2: GameSpine;
	private _lb_title: cc.Label;
	private _title_eff: GameSpine;
	private magical_list: ListView;
	private block_panel: GameButton;
	private _bg_panel: GameButton;

	private _timerId = 0;
	constructor() {
		super();
		this.skinName = "canyon/prefabs/view/canyon_magical_list_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._title_eff = this.ResBase.getComponent("title_eff", GameSpine);
		this._title_eff2 = this.ResBase.getComponent("title_eff2", GameSpine);
		this.magical_list = this.ResBase.getComponent("magical_list", ListView);
		this.magical_list.setItemComponent(CanyonMagicalListItem);
		this.block_panel = this.ResBase.getComponent("block_panel", GameButton);
		this._bg_panel = this.ResBase.getComponent("bg_panel", GameButton);
		this._img_title = this.ResBase.getComponent("img_title", GameSprite);
		this._lb_title = this.ResBase.getComponent("lb_title", cc.Label);
	}

	public initRunData(args: CanyonMagicalListViewVo) {
		super.initRunData();

		this._isPlayComplete = false;

		let listData: CanyonMagicalListItemVo[] = [];
		let rewardList = args.clientReward.magicals;

		rewardList.forEach((data: Magical_GameDef_S2C, index: number) => {
			let loader = EntityDataLoader.Ins.getDataLoader({
				type: EEntityType_Common_Enum.EEntityTypeMagical,
				code: data.code,
				num: data.num,
				uuid: data.uuid,
			});

			let vo: CanyonMagicalListItemVo = {
				rewardInfo: loader,
				delay: 0,//index * 0.2,
			};
			listData.push(vo);
		});

		this.magical_list.dataProvider = listData;

		this._timerId = TimeMgr.Ins.callLater(0.2 * this.magical_list.dataProvider.length + 5, () => {
			if (this._isPlayComplete) return;
			this._isPlayComplete = true;
			this.block_panel.node.active = false;

			if (this.magical_list.node.height < 950) {
				this.magical_list.scrollView.node.height = this.magical_list.node.height;
			}
		});
		this.block_panel.node.active = true;

		this.magical_list.scrollView.node.height = 950;

		// 2024年8月6日 屏蔽特效

		// this._img_title.node.opacity = 0;

		// this._title_eff.node.opacity = 255;
		// this._title_eff.source = `canyon/spine/ui_hdxsb_01/ui_hdxsb_01`;
		// this._title_eff.play("ui_hdxsb_01", false, true);
		// this._title_eff.setCompleteListener(() => {
		// 	this._img_title.node.opacity = 255;
		// 	this._title_eff2.play("ui_hdxsb_02", true);

		// 	this._title_eff.node.opacity = 0;
		// 	this._title_eff.setCompleteListener(undefined);
		// });
		// this._title_eff2.source = `canyon/spine/ui_hdxsb_02/ui_hdxsb_02`;
	}

	private _isPlayComplete: boolean = false;

	protected addEvents() {
		super.addEvents();
		this._bg_panel.addListener(BtnEventType.OnTouchTap, this._onBgTap, this);
		this.block_panel.addListener(BtnEventType.OnTouchEnd, this._onPanelClick, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._bg_panel.removeListener(BtnEventType.OnTouchTap, this._onBgTap, this);
		this.block_panel.removeListener(BtnEventType.OnTouchEnd, this._onPanelClick, this);

		if (this._timerId) {
			TimeMgr.Ins.remove(this._timerId);
			this._timerId = 0;
		}
		this._title_eff.source = ``;
		this._title_eff2.source = ``;
	}

	private _onPanelClick() {
		if (this._isPlayComplete) {
			return;
		}

		this.magical_list.dataProvider.forEach((e, index) => {
			let c = this.magical_list.getItemCompByIndex(index) as CanyonMagicalListItem;
			if (c) {
				c.forceEndEffect();
			}
		});
		if (this._timerId) {
			TimeMgr.Ins.remove(this._timerId);
			this._timerId = 0;
		}
		this._isPlayComplete = true;
		this.block_panel.node.active = false;
		if (this.magical_list.node.height < 950) {
			this.magical_list.scrollView.node.height = this.magical_list.node.height;
		}
		// this.close(true);
	}

	private _onBgTap() {
		this.close();
	}
}
