import { HeroLO } from "../../../../config/HeroLO";
import { BTN_COLOR, BaseItemType, COLOR_2_FONT_COLOR, PROFESSION_CONFIG } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperation_Activity_C2S } from "../../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HeroProxy } from "../../../../proxy/proxy/HeroProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { HeroDataLoader } from "../../../common/entites/loader/HeroDataLoader";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../../common/view/CommonTipsDialog";
import { HeroDynamicModel } from "../../../hero/HeroDynamicModel";
import { HeroModule } from "../../../hero/HeroModule";
import { HeroStarComponent } from "../../../hero/HeroStarComponent";
import { HeroVoidBindSuccessPanel } from "../../../hero/heroVoid/HeroVoidBindSuccessPanel";
import { EHeroEventType } from "../../../hero/types/EHeroEventType";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView419HeroList, ActView419HeroListData } from "./ActView419HeroList";
import { ActView419Transfrom, ActView419TransfromData } from "./ActView419Transfrom";

@RefClass
export class ActView419 extends ActivityBaseView {
	private readonly left_or_right: number[] = [1, 2];
	private _gp_HeroLeft: cc.Node;
	private _gp_HeroRight: cc.Node;

	private _btn_preview: ColorCostBtnComponent;

	private _btn_add_Left: CommonButtonComponent;
	private _btn_add_Right: CommonButtonComponent;

	private _rightBtn: GameButton;
	private _leftBtn: GameButton;

	private _btn_jiaohuan_Left: CommonButtonComponent;
	private _btn_jiaohuan_Right: CommonButtonComponent;

	private _lb_heroName_Right: GameLabel
	private _lb_heroName_Left: GameLabel
	private _lb_level_Left: GameLabel
	private _lb_level_Right: GameLabel
	private _StarRight: HeroStarComponent;
	private _StarLeft: HeroStarComponent;
	private _heroModelVoidRight: HeroDynamicModel
	private _heroModelVoidLeft: HeroDynamicModel
	private _changeSpine: GameSpine
	private _tweenLeft: cc.Tween
	private _tweenRight: cc.Tween
	private _ButtonHelp: GameButton;
	private _trans_or_priview_Lb: GameLabel
	private _ColorBtn: CommonButtonComponent;


	private _changeSpineLeft: GameSpine;

	private _changeSpineRight: GameSpine;
	private _im_professtion_right: GameSprite;

	private _im_professtion_left: GameSprite;

	private successData = {
		oldHero: null,
		newHero: null,
	}

	private _leftHero: Hero_GameDef_S2C
	private _rightHero: Hero_GameDef_S2C

	private _cost: number[][] = [];
	private _spend: number[][] = [];

	public constructor() {
		super()
		this.skinName = `activity/prefabs/views/419/ActView419`
	}

	public init(root: cc.Node): void {
		super.init(root)
		this._gp_HeroLeft = this.ResBase.getNode("gp_HeroLeft");
		this._gp_HeroRight = this.ResBase.getNode("gp_HeroRight");
		this._changeSpineRight = this.ResBase.getComponent("changeSpineRight", GameSpine);
		this._changeSpineLeft = this.ResBase.getComponent("changeSpineLeft", GameSpine);
		this._changeSpineRight.node.active = false;
		this._changeSpineLeft.node.active = false;
		this._im_professtion_left = this.ResBase.getComponent("im_professtion_left", GameSprite);
		this._im_professtion_right = this.ResBase.getComponent("im_professtion_right", GameSprite);

		this._btn_preview = this.ResBase.getComponent("btn_preview", ColorCostBtnComponent);

		this._rightBtn = this.ResBase.getComponent("rightBtn", GameButton);
		this._leftBtn = this.ResBase.getComponent("leftBtn", GameButton);

		this._btn_add_Left = this.ResBase.getComponent("btn_add_Left", CommonButtonComponent);
		let leftY = this._btn_add_Left.node.y
		this._tweenLeft = cc.tween(this._btn_add_Left.node).to(1, { y: 10 + leftY }).to(1, { y: -10 + leftY }).union().repeatForever()

		this._btn_add_Right = this.ResBase.getComponent("btn_add_Right", CommonButtonComponent);
		let rightY = this._btn_add_Right.node.y
		this._tweenRight = cc.tween(this._btn_add_Right.node).to(1, { y: 10 + rightY }).to(1, { y: -10 + rightY }).union().repeatForever()

		this._btn_jiaohuan_Left = this.ResBase.getComponent("btn_jiaohuan_Left", CommonButtonComponent);
		this._btn_jiaohuan_Right = this.ResBase.getComponent("btn_jiaohuan_Right", CommonButtonComponent);

		this._lb_heroName_Right = this.ResBase.getComponent("lb_heroName_Right", GameLabel);
		this._lb_heroName_Left = this.ResBase.getComponent("lb_heroName_Left", GameLabel);
		this._lb_level_Right = this.ResBase.getComponent("lb_level_Right", GameLabel);
		this._lb_level_Left = this.ResBase.getComponent("lb_level_Left", GameLabel);
		this._StarRight = this.ResBase.getComponent("StarRight", HeroStarComponent);
		this._StarLeft = this.ResBase.getComponent("StarLeft", HeroStarComponent);
		this._heroModelVoidRight = this.ResBase.getComponent("heroModelVoidRight", HeroDynamicModel);
		this._heroModelVoidLeft = this.ResBase.getComponent("heroModelVoidLeft", HeroDynamicModel);
		this._ButtonHelp = this.ResBase.getComponent("ButtonHelp", GameButton);
		this._trans_or_priview_Lb = this.ResBase.getComponent("trans_or_priview_Lb", GameLabel);
		this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);

		this._changeSpine = this.ResBase.getComponent("changeSpine", GameSpine);
		this._changeSpine.node.active = false
	}



	public updateView(args?): void {
		super.updateView(args);
		let data = this.data;
		let info = this.info;
		if (!info || !data) {
			return
		}

		this._cost = info.config.t_const.cost
		this._spend = info.config.t_const.spend
		this._leftHero = null
		this._rightHero = null

		if (data?.lHeroUuid) {
			this._leftHero = HeroModule.Ins.getHero(data.lHeroUuid)
			this._rightHero = HeroModule.Ins.getHero(data.rHeroUuid)
		}
		this.updateLeft()
		this.updateRight()
		if (this._leftHero && this._rightHero) {
			this.exchangeLeftAndRight()
		}
		this.updateBtn()
	}

	private updateLeft() {
		let hero = this._leftHero
		if (hero) {
			this._btn_add_Left.node.active = false
			this._btn_jiaohuan_Left.node.active = true
			this._gp_HeroLeft.active = true
			this._lb_level_Left.string = i18n`lv.${hero.level}`
			let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: hero.code, uuid: hero.uuid, originData: hero }) as HeroDataLoader;
			this._heroModelVoidLeft.model = loader.model
			this._lb_heroName_Left.string = loader.name;
			this._lb_heroName_Left.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
			this._im_professtion_left.source = PROFESSION_CONFIG[loader.config.profession].icon;


			this._StarLeft.data = loader.getItemRenderData(BaseItemType.Normal).starInfo
			this._leftBtn.node.active = true
		} else {
			this._gp_HeroLeft.active = false
			this._btn_add_Left.node.active = true
			this._btn_jiaohuan_Left.node.active = false
			this._leftBtn.node.active = false
		}
	}


	private updateRight() {
		let hero = this._rightHero
		if (hero) {
			this._btn_add_Right.node.active = false
			this._btn_jiaohuan_Right.node.active = true
			this._gp_HeroRight.active = true
			this._lb_level_Right.string = i18n`lv.${hero.level}`
			let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: hero.code, uuid: hero.uuid, originData: hero }) as HeroDataLoader;
			this._heroModelVoidRight.model = loader.model
			this._lb_heroName_Right.string = loader.name;
			this._lb_heroName_Right.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
			this._im_professtion_right.source = PROFESSION_CONFIG[loader.config.profession].icon;

			this._StarRight.data = loader.getItemRenderData(BaseItemType.Normal).starInfo
			this._rightBtn.node.active = true
		} else {
			this._gp_HeroRight.active = false
			this._btn_add_Right.node.active = true
			this._btn_jiaohuan_Right.node.active = false
			this._rightBtn.node.active = false
		}
	}

	private exchangeLeftAndRight() {
		return;
		let leftHero = this._leftHero
		let rightHero = this._rightHero
		this._lb_level_Left.string = i18n`lv.${rightHero.level}`
		this._lb_level_Right.string = i18n`lv.${leftHero.level}`

		let leftLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: leftHero.code, uuid: leftHero.uuid, originData: leftHero }) as HeroDataLoader;
		let rightLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: rightHero.code, uuid: rightHero.uuid, originData: rightHero }) as HeroDataLoader;

		this._StarLeft.data = rightLoader.getItemRenderData(BaseItemType.Normal).starInfo
		this._StarRight.data = leftLoader.getItemRenderData(BaseItemType.Normal).starInfo
	}

	private updateBtn() {
		let data = this.data;

		if (data?.lHeroUuid) {
			let costData: IEntityData = {
				type: this._spend[0][0],
				code: this._spend[0][1],
				num: this._spend[0][2],
			}
			this._btn_preview.cost = costData;
			this._trans_or_priview_Lb.string = i18n("回溯：进行队士转换后，目标宠物将会继承原队士所有培养能力")
			this._btn_preview.btnColor = BTN_COLOR.GREEN
			this._btn_preview.label.string = i18n("回 溯")
			this._leftBtn.node.active = false
			this._rightBtn.node.active = false
			this._btn_jiaohuan_Right.node.active = false
			this._btn_jiaohuan_Left.node.active = false;
			this._ColorBtn.node.active = true;
			this._ColorBtn.string = '放弃回溯';


		} else {
			let costData: IEntityData = {
				type: this._cost[0][0],
				code: this._cost[0][1],
				num: this._cost[0][2],
			}
			this._btn_preview.cost = costData;
			this._trans_or_priview_Lb.string = i18n("转换：进行队士转换后，目标队士将会继承原队士所有培养能力")
			this._btn_preview.btnColor = BTN_COLOR.YELLOW
			this._btn_preview.label.string = i18n("转 换")
			this._ColorBtn.node.active = false;
		}


	}

	private _clickLock() {

		let param: ICommonTipsDialogData = {
			commonTips: i18n`结束回溯后，该次队士置换已完成，无法再进行回溯，确认是否进行该次操作`,
			clickCB: (ret: { type: number }) => {
				if (ret && ret.type) {
					let s2c: DoCommonOperation_Activity_C2S = {
						code: this.code,
						jsonArgs: JSON.stringify({ id: 3 })
					}
					ActivityModule.Ins.doCommonOperation(s2c);
				}
			},
			btnStyle: { cancel: { text: '取消', color: BTN_COLOR.PURPLE }, confirm: { text: '放弃回溯', color: BTN_COLOR.YELLOW } },
		}
		UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);





	}

	private addHero(index: number, hero: Hero_GameDef_S2C) {

		if (this.left_or_right[0] == index) {
			this._leftHero = hero
			this.updateLeft()
		} else if (this.left_or_right[1] == index) {
			this._rightHero = hero
			this.updateRight()
		}

		if (this._rightHero && this._leftHero) {
			this.exchangeLeftAndRight()
		}
	}

	public addEvents() {
		this._btn_add_Left.addListener(BtnEventType.OnTouchTap, this._onBtnAddTapLeft, this)
		this._btn_add_Right.addListener(BtnEventType.OnTouchTap, this._onBtnAddTapRight, this)

		this._btn_jiaohuan_Left.addListener(BtnEventType.OnTouchTap, this._onBtnAddTapLeft, this)
		this._btn_jiaohuan_Right.addListener(BtnEventType.OnTouchTap, this._onBtnAddTapRight, this)

		this._btn_preview.addListener(BtnEventType.OnTouchTap, this._onBtnPreviewTap, this);
		this._ColorBtn.addListener(BtnEventType.OnTouchTap, this._clickLock, this);

		HeroModule.Ins.addListener(EHeroEventType.HeroTransform, this._transformSuccess, this);
		this._ButtonHelp.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);

		this._rightBtn.addListener(BtnEventType.OnTouchTap, this._onBtnAddTapRight, this);
		this._leftBtn.addListener(BtnEventType.OnTouchTap, this._onBtnAddTapLeft, this);

		this._tweenLeft && this._tweenLeft.start()
		this._tweenRight && this._tweenRight.start()


		ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

	}
	public removeEvents(): void {
		this._btn_preview.removeListener(BtnEventType.OnTouchTap, this._onBtnPreviewTap, this);
		this._ColorBtn.removeListener(BtnEventType.OnTouchTap, this._clickLock, this);

		this._btn_add_Left.removeListener(BtnEventType.OnTouchTap, this._onBtnAddTapLeft, this)
		this._btn_add_Right.removeListener(BtnEventType.OnTouchTap, this._onBtnAddTapRight, this)
		HeroModule.Ins.removeListener(EHeroEventType.HeroTransform, this._transformSuccess, this);

		this._rightBtn.removeListener(BtnEventType.OnTouchTap, this._onBtnAddTapRight, this);
		this._leftBtn.removeListener(BtnEventType.OnTouchTap, this._onBtnAddTapLeft, this);

		this._btn_jiaohuan_Left.removeListener(BtnEventType.OnTouchTap, this._onBtnAddTapLeft, this)
		this._btn_jiaohuan_Right.removeListener(BtnEventType.OnTouchTap, this._onBtnAddTapRight, this)

		this._ButtonHelp.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
		this._tweenLeft && this._tweenLeft.stop()
		this._tweenRight && this._tweenRight.stop()


		ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

		this._changeSpine.setCompleteListener(null);
		this._changeSpineLeft.setCompleteListener(null);
		this._changeSpineRight.setCompleteListener(null);



		HeroModule.Ins.isClearHeroHistory = false;

	}

	public onDataUpdate(source: any, args: any[]) {
		let code = args[0]
		if (code == this.code) {
			if (UIMgr.Ins.isOpen(ActView419Transfrom)) {
				return
			}

			this.updateView()
		}
	}

	private _onHelpBtnClick(): void {
		let vo: CommonRulerHelperViewVo = {
			moduleId: 100000 + this.code,
			// worldPos: this._ButtonHelp.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

	private _transformSuccess(target: any, args: any) {
		if (this.successData.oldHero) {
			let useData = {
				oldHero: this.successData.oldHero,
				newHero: this.successData.newHero,
				forceSpine: 'activity/ui/419/spine/ui_zhihuanchenggong',
				forceSpineAniName: 'ui_zhihuanchenggong',
			}
			UIMgr.Ins.open(HeroVoidBindSuccessPanel, UILayerType.View, useData);
		} else {
			let hero = HeroLO.get(this._rightHero.code)
			let newInfo = HeroModule.Ins.getHeroBySubType(hero.subType)
			let param = {
				oldHero: this._rightHero,
				newHero: newInfo,

				forceSpine: 'activity/ui/419/spine/ui_huisuchenggong',
				forceSpineAniName: 'ui_huisuchenggong'
			}
			UIMgr.Ins.open(HeroVoidBindSuccessPanel, UILayerType.View, param);
			HeroProxy.Ins.GetHeroCommonInfoRequest()
			this._leftHero = null
			this._rightHero = null
		}

		this.successData = {
			oldHero: null,
			newHero: null,
		}
		this.updateBtn()
		this.updateLeft()
		this.updateRight()
		if (this._leftHero && this._rightHero) {
			this.exchangeLeftAndRight()
		}
	}

	private transSuccess(oldHeroUse: Hero_GameDef_S2C, newHeroUse: Hero_GameDef_S2C) {
		this._changeSpine.node.active = true
		this._changeSpine.play("ui_cwzh_cw", false, true);
		this._changeSpine.setCompleteListener(() => {
			this._changeSpineLeft.node.active = true;
			this._changeSpineRight.node.active = true;

			this._changeSpineRight.play("ui_cwzh_cw2", false, true);
			this._changeSpineLeft.play("ui_cwzh_cw2", false, true);
			this._changeSpine.node.active = false;
			this._changeSpine.setCompleteListener(null);
			this._changeSpineLeft.setCompleteListener(() => {
				this._changeSpineLeft.node.active = false;
				this._changeSpineRight.node.active = false;

				this._changeSpineLeft.setCompleteListener(null);
				let s2c: DoCommonOperation_Activity_C2S = {
					code: this.code,
					jsonArgs: JSON.stringify({ id: this.left_or_right[1], luuid: this._leftHero.uuid, ruuid: this._rightHero.uuid })
				}
				this.successData = {
					oldHero: oldHeroUse,
					newHero: newHeroUse
				}
				ActivityModule.Ins.doCommonOperation(s2c);
				HeroModule.Ins.isClearHeroHistory = true;
			})
		});
	}

	private _onBtnPreviewTap() {
		if (!this._rightHero || !this._leftHero) {
			return PopMgr.Ins.show(i18n("请先选择转换宠物"));
		}
		let id = this.left_or_right[0];
		let data = this.data;
		if (data?.lHeroUuid) {
			let itemData: IEntityData = {
				type: this._spend[0][0],
				code: this._spend[0][1],
				num: this._spend[0][2],
			}
			let loaderInfo = EntityDataLoader.Ins.getDataLoader(itemData)
			if (loaderInfo.hasNum < this._spend[0][2]) {
				return PopMgr.Ins.show(i18n("道具不足"));
			}

			id = this.left_or_right[1]


			let param: ICommonTipsDialogData = {
				commonTips: i18n`回溯成功后，不会返回转换时消耗的道具，确定进行回溯吗？`,
				clickCB: (ret: { type: number }) => {
					if (ret && ret.type) {
						this._changeSpine.node.active = true
						this._changeSpine.play("ui_cwzh_cw", false, true);
						this._changeSpine.setCompleteListener(() => {
							this._changeSpineLeft.node.active = true;
							this._changeSpineRight.node.active = true;
							this._changeSpineRight.play("ui_cwzh_cw2", false, true);
							this._changeSpineLeft.play("ui_cwzh_cw2", false, true);
							this._changeSpine.node.active = false;
							this._changeSpine.setCompleteListener(null);


							this._changeSpineLeft.setCompleteListener(() => {
								this._changeSpineLeft.node.active = false;
								this._changeSpineRight.node.active = false;
								this._changeSpineLeft.setCompleteListener(null);
								let s2c: DoCommonOperation_Activity_C2S = {
									code: this.code,
									jsonArgs: JSON.stringify({ id: id, luuid: this._leftHero.uuid, ruuid: this._rightHero.uuid })
								}
								ActivityModule.Ins.doCommonOperation(s2c);

								HeroModule.Ins.isClearHeroHistory = true;
							})



						});
					}
				},
			}
			UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);

		} else {
			let s2c: DoCommonOperation_Activity_C2S = {
				code: this.code,
				jsonArgs: JSON.stringify({ id: id, luuid: this._leftHero.uuid, ruuid: this._rightHero.uuid })
			}
			let param: ActView419TransfromData = {
				oldInfo: this._rightHero,
				cost: this._cost,
				useFun: this.transSuccess.bind(this),
				c2s: s2c
			};
			UIMgr.Ins.open(ActView419Transfrom, UILayerType.View, param);

		}
	}

	private _onBtnAddTapLeft() {
		let param: ActView419HeroListData = {
			index: this.left_or_right[0],
			uuidList: this._IndexHeroList(),
			confirmHeroFun: this.addHero.bind(this)
		}

		UIMgr.Ins.open(ActView419HeroList, UILayerType.View, param);
	}

	private _onBtnAddTapRight() {
		let param: ActView419HeroListData = {
			index: this.left_or_right[1],
			uuidList: this._IndexHeroList(),
			confirmHeroFun: this.addHero.bind(this)
		}
		UIMgr.Ins.open(ActView419HeroList, UILayerType.View, param);
	}

	private _IndexHeroList() {
		let heroList: string[] = []
		if (this._leftHero?.uuid) {
			heroList.push(this._leftHero.uuid)
		}
		if (this._rightHero?.uuid) {
			heroList.push(this._rightHero.uuid)
		}

		return heroList
	}


}