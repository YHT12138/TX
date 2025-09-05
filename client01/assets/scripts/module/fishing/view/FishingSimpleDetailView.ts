import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { FishLO } from "../../../config/FishLO";
import { COLOR_2_FONT_COLOR, COLOR_2_RATE_NAME_IMAGE, COLOR_CONFIG, ITEM_COLOR_2_FRAME, PerformType } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { FishingUtils } from "../FishingUtils";

export interface FishingSimpleDetailViewVo {
	fishCode: number,
	posInfo?: cc.Vec4;
	size?: number,
	historySize?: number,
	attr?: Dictionary<number, number>;
	// 附加属性
	addAttr?: Dictionary<number, number>;
}

@RefClass
export class FishingSimpleDetailView extends BasePanel {
	public base_item!: BaseItem;
	public gp_main!: cc.Node;
	public gp_detail!: cc.Node;
	public gp_baseInfo!: cc.Node;
	public lb_desc!: cc.Label;
	public lb_name!: cc.Label;
	public lb_num!: cc.Label;
	public img_tier_icon!: cc.Sprite;
	public btn_left!: CommonButtonComponent;
	public lb_color!: cc.Label;
	public lb_size!: cc.Label;
	public quickAddResBtn!: CommonButtonComponent;
	private _touchNode: cc.Node;
	private fishRateImg: GameSprite;
	private upLevelAttrInfo: cc.Node;
	private upLevelAttrList: ListView;

	private _content_Layout: cc.Layout;
	private _data?: FishingSimpleDetailViewVo;
	private _leftFun!: Function;
	private _fishCfg: FishLO;

	public constructor() {
		super();
		this.skinName = "fishing/prefabs/fishing_simple_detail_view";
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
		this.base_item = this.ResBase.getComponent("base_item", BaseItem) as BaseItem;
		this.base_item.touchEnable = false;
		this.gp_main = this.ResBase.getNode("gp_main") as cc.Node;
		this.gp_detail = this.ResBase.getNode("gp_detail") as cc.Node;
		this.gp_baseInfo = this.ResBase.getNode("gp_baseInfo") as cc.Node;
		this.lb_desc = this.ResBase.getComponent("lb_desc", cc.Label) as cc.Label;
		this.lb_name = this.ResBase.getComponent("lb_name", cc.Label) as cc.Label;
		this.btn_left = this.ResBase.getComponent("btn_left", CommonButtonComponent) as CommonButtonComponent;
		this.lb_num = this.ResBase.getComponent("lb_num", cc.Label) as cc.Label;
		this.lb_size = this.ResBase.getComponent("lb_size", cc.Label) as cc.Label;
		this.lb_color = this.ResBase.getComponent("lb_color", cc.Label) as cc.Label;
		this.img_tier_icon = this.ResBase.getComponent("img_tier_icon", cc.Sprite) as cc.Sprite;
		this.quickAddResBtn = this.ResBase.getComponent("quickAddResBtn", CommonButtonComponent) as CommonButtonComponent;
		this._touchNode = this.ResBase.getNode("node_touch");
		this._leftFun = this.closeView.bind(this);
		this.upLevelAttrInfo = this.ResBase.getNode("upLevelAttrInfo")
		this.btn_left.string = i18n("确认");
		this.btn_left = this.ResBase.getComponent("btn_left", CommonButtonComponent) as CommonButtonComponent;
		this.fishRateImg = this.ResBase.getComponent("fishRateImg", GameSprite);

		this.upLevelAttrList = this.ResBase.getComponent("upLevelAttrList", ListView);
		this.upLevelAttrList.setItemComponent(HeroAttrItemComponent)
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

		this.reset();

		this._data = args;
		this._posInfo = args.posInfo;
		this._fishCfg = FishLO.get(this._data.fishCode)

		if (!this._data) return;

		this.decorateCommonInfo();

		this._updatePos();
	}

	protected addEvents() {
		this.btn_left.node.on(cc.Node.EventType.TOUCH_END, this.callBackLeft, this);
		this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
		this.gp_main.on(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
		this.quickAddResBtn.addListener(BtnEventType.OnTouchEnd, this._onQuickAddResBtnTouchEndHandler, this);
	}

	protected removeEvents() {
		this.btn_left.node.off(cc.Node.EventType.TOUCH_END, this.callBackLeft, this);
		this.gp_main.off(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
		this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
		this.quickAddResBtn.removeListener(BtnEventType.OnTouchEnd, this._onQuickAddResBtnTouchEndHandler, this);
	}

	private decorateCommonInfo() {
		this.lb_name.string = this._fishCfg.name;
		this.lb_desc.string = this._fishCfg.desc2;

		if (this._fishCfg) {
			let fishLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeFish, this._fishCfg.code);
			this.base_item.loader = fishLoader;
		}

		this.lb_color.string = `种类：${this._fishCfg.typeName}`
		if (this._data.historySize) {
			this.lb_size.string = `历史最高记录：${FishingUtils.getSizeDesc(this._data.historySize)}`
		} else if (this._data.size) {
			this.lb_size.string = `长度：${FishingUtils.getSizeDesc(this._data.size)}`
		} else {
			this.lb_size.string = ""
		}
		if (this._data.attr) {
			this.upLevelAttrInfo.active = true;
			let listData: IHeroAttrItemComponentData[] = [];
			for (let i = 0; i < this._data.attr.length; i++) {
				let k = this._data.attr.getKeyByIndex(i);
				let e = this._data.attr.getValueByIndex(i);
				listData.push({ type: k, value: e, formatValue: true });
			}

			if (this._data.addAttr) {
				this._data.addAttr.foreach((type: number, value: number) => {
					let typeIndex = this._data.attr.getIndex(type);
					if (typeIndex > -1) {
						let vo: IHeroAttrItemComponentData = listData[typeIndex];
						vo.addValue = value;
						vo.addValuePrefix = "+";
					}
				});
			}

			this.upLevelAttrList.dataProvider = listData;
		} else {
			this.upLevelAttrInfo.active = false;
		}

		// this.lb_sub_name.string = this._fishCfg.typeName;
		// this.lb_num.string = i18n`数量：${NumberFormatUtils.formatNumStyle1(FishingModule.Ins)}`;
		// this.lb_num.node.active = false;
		// this.lb_num.string = "";
		let color = this._fishCfg.color;
		this.lb_name.node.color = new cc.Color().fromHEX(color && COLOR_2_FONT_COLOR[color] ? COLOR_2_FONT_COLOR[color] : "#ffffff");
		this.fishRateImg.source = COLOR_2_RATE_NAME_IMAGE[color];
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

		// let cmd = new MakeTestOper_Test_C2S();
		// cmd.cmd = "AddRewards";
		// // cmd.extra = "{\"rewards\": \"[[3,30000001,999999],[3,30000002,1],[1,2,999999]]\"}";
		// cmd.extra = `{"rewards":"[[${this._data.type}, ${this._data.code}, ${10000}]]"}`;
		// TestProxy.Ins.MakeTestOperRequest(cmd, []);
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

	// private _onViewOpenHandler(target: UIMgr, args: [string]) {
	// 	let clazzName: string = args[0];
	// 	if (clazzName == this.name || clazzName == ClassUtils.getClassName(PopMsgView)) {
	// 		return;
	// 	}
	// 	this.close();
	// }
}
