import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { COLOR_2_FONT_COLOR, PerformType } from "../../../../core/constant/ClientEnum";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { IEntityDataLoader } from "../loader/IEntityDataLoader";
import { ItemTypeLO } from "../../../../config/ItemTypeLO";
import { CommonButtonComponent } from "../../component/CommonButtonComponent";
import { ItemDataLoader } from "../loader/ItemDataLoader";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { MakeTestOper_Test_C2S } from "../../../../proxy/proto/TestProto";
import { TestProxy } from "../../../../proxy/proxy/TestProxy";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { ListView } from "../../../../component/ui/list/ListView";
import { IEntityData } from "../base/IEntityData";
import { EPropType_Prop_Enum } from "../../../../proxy/proto/PropProto";
import { MagicalDataLoader } from "../loader/MagicalDataLoader";
import { MagicalType_Magical_Enum } from "../../../../proxy/proto/MagicalProto";
import { SummonerDermaLO } from "../../../../config/SummonerDermaLO";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";

@RefClass
export class ItemSimpleDetailView extends BasePanel {
	protected _baseItem!: BaseItem;
	public gp_main!: cc.Node;
	public gp_detail!: cc.Node;
	public gp_baseInfo!: cc.Node;
	public gp_baseitem!: cc.Node;
	public lb_desc!: cc.Label;
	public lb_name!: cc.Label;
	public lb_num!: cc.Label;
	public img_tier_icon!: cc.Sprite;
	public btn_left!: CommonButtonComponent;
	public lb_sub_name!: cc.Label;
	public quickAddResBtn!: CommonButtonComponent;
	private _touchNode: cc.Node;

	private _content_Layout: cc.Layout;
	private _data?: IEntityDataLoader;
	private _leftFun!: Function;
	public gp_reward!: ListView;
	private _ColorBtn: CommonButtonComponent;


	private _skinHero: number = undefined
	private _skinSumoner: number = undefined


	public constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath(`view/entites/detai/item_simple_detail_view`);
		this.useDefaultAnimation = false;
		this.maskDuration = 0.1;
		this.darkAlpha = 0.65;
	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {
		super.init(root);
		this._baseItem = this.ResBase.getComponent("base_item", BaseItem) as BaseItem;

		this.gp_main = this.ResBase.getNode("gp_main") as cc.Node;
		this.gp_detail = this.ResBase.getNode("gp_detail") as cc.Node;
		this.gp_baseInfo = this.ResBase.getNode("gp_baseInfo") as cc.Node;
		this.lb_desc = this.ResBase.getComponent("lb_desc", cc.Label) as cc.Label;
		this.lb_name = this.ResBase.getComponent("lb_name", cc.Label) as cc.Label;
		this.btn_left = this.ResBase.getComponent("btn_left", CommonButtonComponent) as CommonButtonComponent;
		this.lb_num = this.ResBase.getComponent("lb_num", cc.Label) as cc.Label;
		this.lb_sub_name = this.ResBase.getComponent("lb_sub_name", cc.Label) as cc.Label;
		this.img_tier_icon = this.ResBase.getComponent("img_tier_icon", cc.Sprite) as cc.Sprite;
		this.quickAddResBtn = this.ResBase.getComponent("quickAddResBtn", CommonButtonComponent) as CommonButtonComponent;
		this._touchNode = this.ResBase.getNode("node_touch");
		this._leftFun = this.closeView.bind(this);
		this.btn_left.string = i18n("确认");
		this.btn_left = this.ResBase.getComponent("btn_left", CommonButtonComponent) as CommonButtonComponent;
		this.gp_reward = this.ResBase.getComponent("gp_reward", ListView) as ListView;
		this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);

		this._content_Layout = this.ResBase.getComponent("content", cc.Layout);
	}

	public initRunData(args?: any): void {
		super.initRunData(args);
		if (SDKMgr.Ins.getPerformConfig(PerformType.AddResQuickly, 0)) {
			this.quickAddResBtn.node.active = true;
		} else {
			this.quickAddResBtn.node.active = false;
		}
	}
	private _posInfo?: cc.Vec4;
	public updateView(args: any) {
		super.updateView(args);
		this._skinHero = undefined
		this._skinSumoner = undefined
		this.reset();

		this._data = args.data;
		this._posInfo = args.posInfo;

		if (!this._data) return;

		this.decorateCommonInfo();

		this._updatePos();
	}

	protected addEvents() {
		this.btn_left.node.on(cc.Node.EventType.TOUCH_END, this.callBackLeft, this);
		this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
		this.gp_main.on(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
		this.quickAddResBtn.addListener(BtnEventType.OnTouchEnd, this._onQuickAddResBtnTouchEndHandler, this);
		this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this._btnClick, this)
		// UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpenHandler, this);
	}

	protected removeEvents() {
		this.btn_left.node.off(cc.Node.EventType.TOUCH_END, this.callBackLeft, this);
		this.gp_main.off(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
		this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
		this.quickAddResBtn.removeListener(BtnEventType.OnTouchEnd, this._onQuickAddResBtnTouchEndHandler, this);
		this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this._btnClick, this)
		this._skinHero = undefined
		this._skinSumoner = undefined
		// UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpenHandler, this);
	}

	private decorateCommonInfo() {
		this.lb_name.string = this._data.name;
		this.lb_desc.string = this._data.desc;

		// if ( this._data.name == "令状等级")
		this.lb_num.node.active = false;

		if (this._data) {
			this._baseItem.loader = this._data;
			this._baseItem.isShowNumLabel = false;
		}
		let ret = [];
		let isShowBtn = false
		if (this._data.type == EEntityType_Common_Enum.EEntityTypeItem) {
			let t = this._data as ItemDataLoader;
			isShowBtn = this.isItemSKinCost(t)
			this.lb_sub_name.string = ItemTypeLO.get(t.config.type)?.desc || ""; //this.config.type.toString();
			if (t.config.effect != "" && t.config.type == EPropType_Prop_Enum.EPropTypeSelectBox) {
				let effect = t.effectData;
				for (let i = 0; i < effect.length; i++) {
					ret.push({
						type: effect[i][0],
						code: effect[i][1],
						num: effect[i][2],
						selectEnable: false,
						isSelect: false,
					});
				}
			}
		} else if (this._data.type == EEntityType_Common_Enum.EEntityTypeMoney) {
			this.lb_sub_name.string = i18n("货币");
		} else if (this._data.type == EEntityType_Common_Enum.EEntityTypeExp) {
			this.lb_sub_name.string = i18n("经验");
		} else if (this._data.type == EEntityType_Common_Enum.EEntityTypeMagical) {
			this.lb_sub_name.string = i18n("武器");
			let a = this._data as MagicalDataLoader
			if (a.config.type == MagicalType_Magical_Enum.Exp) {
				this.lb_sub_name.string = i18n("消耗道具");
			}
		} else if (this._data.type == EEntityType_Common_Enum.EEntityTypeGuildIcon) {
			this.lb_sub_name.string = i18n("旗帜");
		}
		this._ColorBtn.node.active = isShowBtn
		this._ColorBtn.node.scale=0.8


		this.updateRewardPreView(ret);
		this.lb_num.string = i18n`数量：${NumberFormatUtils.formatNumStyle1(this._data.hasNum)}`;
		let color = this._data.color;
		this.lb_name.node.color.fromHEX("0x" + (color && COLOR_2_FONT_COLOR[color] ? COLOR_2_FONT_COLOR[color] : "ffffff"));
	}

	private updateRewardPreView(rewards: IEntityData[]) {
		if (rewards.length > 0) {
			if (rewards[0].type == EEntityType_Common_Enum.EEntityTypeHero) {
				this._content_Layout.spacingY = 20
			}
			else {
				this._content_Layout.spacingY = 0
			}

			this.gp_reward.dataProvider = rewards;
			if (rewards.length <= 2) {
				this.gp_reward.node.height = 330;
			} else {
				this.gp_reward.node.height = 330;
			}
			this.gp_reward.node.active = true;
		} else {
			this.gp_reward.node.active = false;
		}
	}

	public callBackLeft() {
		if (this._leftFun) {
			this._leftFun();
		}
	}

	private reset() {
		this._data = undefined;
	}

	private closeView() {
		this.close();
	}

	private _onQuickAddResBtnTouchEndHandler() {
		if (!SDKMgr.Ins.getPerformConfig(PerformType.AddResQuickly, 0)) {
			return;
		}

		let cmd = new MakeTestOper_Test_C2S();
		cmd.cmd = "AddRewards";
		// cmd.extra = "{\"rewards\": \"[[3,30000001,999999],[3,30000002,1],[1,2,999999]]\"}";
		cmd.extra = `{"rewards":"[[${this._data.type}, ${this._data.code}, ${10000}]]"}`;
		TestProxy.Ins.MakeTestOperRequest(cmd, []);
	}

	protected onOpenAnimationCompleted() {
		// 计算界面位置
		this._updatePos();
	}

	private _updatePos(): void {
		if (this._posInfo) {
			GeneralConfig.setItemDetailViewPos(this._posInfo, this.gp_main, this.root);
		}
	}

	private _btnClick() {
		if (this._skinSumoner) {
			UIMgr.Ins.open("SummonerSkinSubView", UILayerType.View, this._skinSumoner);

		}
		else if (this._skinHero) {
			UIMgr.Ins.open("HandBookSkinDetailView", UILayerType.View, { skinCode: this._skinHero })
		}
	}

	//区分是主角皮肤和英雄皮肤
	private isItemSKinCost(info: ItemDataLoader): boolean {
		this._ColorBtn.string = '预览'
		if (info.config.effect && info.config.effect.length > 0) {
			let effect = JSON.parse(info.config.effect)
			if (effect && effect.length == 2) {
				let type = effect[0];
				let skinCode = effect[1];
				if (type == EEntityType_Common_Enum.EEntityTypeDerma) {
					this._skinHero = skinCode
					return true
				}
				else if (type == EEntityType_Common_Enum.EEntityTypeSummonerDerma) {
					this._skinSumoner = skinCode
					return true
				}
			}
		}
		return false
	}


	// private _onViewOpenHandler(target: UIMgr, args: [string]) {
	// 	let clazzName: string = args[0];
	// 	if (clazzName == this.name || clazzName == ClassUtils.getClassName(PopMsgView)) {
	// 		return;
	// 	}
	// 	this.close();
	// }
}
