/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-07-20 11:06:07
 * @LastEditors: yf
 * @LastEditTime: 2021-11-03 16:10:02
 */

import { BaseComponent } from '../../../extension/components/BaseComponent';
import { BaseItemRenderData } from '../../../component/ui/item/BaseItemRenderData';
import { IListItem } from '../../../component/ui/list/ListView';
import { HeroArtifactLO } from '../../../config/HeroArtifactLO';
import { MagicalLO } from '../../../config/MagicalLO';
import { BaseItemType, COLOR_2_FONT_COLOR, HERO_RUNE_LEVEL, ITEM_COLOR_2_FRAME_PLUS } from '../../../core/constant/ClientEnum';
import { UIMgr } from '../../../core/manager/UIMgr';
import { NumberFormatUtils } from '../../../core/utils/NumberFormatUtils';
import { ResPathUtils } from '../../../core/utils/ResPathUtils';
import { GameSpine } from '../../../extension/game/GameSpine';
import { GameSprite } from '../../../extension/game/GameSprite';
import { UILayerType } from '../../../extension/view/types/UILayerType';
import { EColorType_Common_Enum } from '../../../proxy/proto/CommonProto';
import { MagicalType_Magical_Enum } from '../../../proxy/proto/MagicalProto';
import { HeroRuneDataLoader } from '../../common/entites/loader/HeroRuneDataLoader';
import { IEntityDataLoader } from '../../common/entites/loader/IEntityDataLoader';
import { ItemDataLoader } from '../../common/entites/loader/ItemDataLoader';
import { EntityActionType } from '../../common/entites/types/EntityActionType';
import { HeroStarComponent } from '../../hero/HeroStarComponent';
import { HeroArtifactModule } from '../../hero_artifact/HeroArtifactModule';
import { ToyDetailView } from '../../hero_artifact/toySystem/ToyDetailView';
import { ToyItemData } from '../../hero_artifact/toySystem/ToyItemComp';
import { MagicalModule } from '../../magical/MagicalModule';
import { IMagicalDetailPanelData, MagicalDetailPanel } from '../../magical/views/MagicalDetailPanel';
import { NoticeMgr } from '../../notice/NoticeMgr';
import { NoticeType } from '../../notice/NoticeType';
import { BagModule } from '../BagModule';
import { BAG_ITEM_TYPE } from '../types/BagItemType';
import { BagModuleEventType } from '../types/BagModuleEventType';
import { EPropType_Prop_Enum } from '../../../proxy/proto/PropProto';
import { MagicalAwakeLevelItem } from '../../magical/items/MagicalAwakeLevelItem';
const { ccclass, property } = cc._decorator;


export interface BagItemData {
	info?: IEntityDataLoader,
	isChoose?: boolean,
	itemType?: number,
	color?: number,
	starLevel?: number,
}


@ccclass
export class BagItem extends BaseComponent implements IListItem {

	@property(GameSprite)
	icon?: GameSprite = undefined;

	@property(GameSpine)
	effect?: GameSpine = undefined;

	@property(GameSprite)
	frame?: GameSprite = undefined;

	@property(cc.Label)
	num?: cc.Label = undefined;

	// @property(GameSprite)
	// iconFrame?: GameSprite = undefined;

	@property(cc.Label)
	itemName?: cc.Label = undefined;

	@property(cc.Boolean)
	touchEnable: boolean = false;

	// @property(GameSprite)
	// chooseFrame: GameSprite = undefined;

	@property(HeroStarComponent)
	starComp: HeroStarComponent = undefined;


	@property(GameSprite)
	chooseSpine: GameSprite = undefined;


	@property(cc.Label)
	runeLevel: cc.Label = undefined


	@property(GameSprite)
	pos: GameSprite = undefined;


	@property(GameSprite)
	toyWear: GameSprite = undefined

	@property(cc.Node)
	redPoint: cc.Node = undefined;

	@property(cc.Label)
	itemLevel?: cc.Label = undefined;

	@property(cc.Label)
	specialLevel?: cc.Label = undefined;

	@property(cc.Node)
	specialLevelBg?: cc.Node = undefined;

	@property(cc.Node)
	magicalAwakeIcon?: cc.Node = undefined;



	private _data: IEntityDataLoader;

	private _loader?: IEntityDataLoader;

	public index: number = 0;

	private _nodeEnable: boolean = false;

	private _itemType: number = null
	protected onLoad(): void {

	}

	private decorateIcon(data?: BaseItemRenderData) {
		if (!this.icon) return;
		if (!data) {
			this.icon.source = ""
		} else {
			this.icon.source = data.icon;
		}
		console.log("icon source", data.icon)
	}

	private decorateEffect(data?: BaseItemRenderData): void {
		if (!this.effect) return;

		if (!data?.effect) {
			this.effect.source = "";
		} else {
			this.effect.source = data.effect;
			this.effect.play(data.effectAnim, true, false);
		}
	}

	private decorateFrame(data?: BaseItemRenderData) {
		if (!this.frame) return;
		if (!data) {
			this.frame.source = ""
		} else {
			this.frame.source = ITEM_COLOR_2_FRAME_PLUS[this._data.color]
		}
	}

	private decorateNum(data?: BaseItemRenderData) {
		if (!this.num) return;

		if (!data || data.num == undefined) {
			this.num.node.active = false;
		} else {
			this.num.node.active = true;
			if (data.num < 0) {
				this.num.string = `${NumberFormatUtils.formatNumStyle1(data.num)}`;
			} else {
				this.num.string = `x${NumberFormatUtils.formatNumStyle1(data.num)}`;
			}
		}
	}

	private decorateName(data?: BaseItemRenderData) {
		if (!this.itemName) return;

		if ((this._itemType === BAG_ITEM_TYPE.ARTIFACT || this._itemType == BAG_ITEM_TYPE.RUNE) && this._loader) {
			this.itemName.node.active = true;
			this.itemName.string = this._loader.name;
			this.itemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[this._loader.color]);
		} else {
			if (!data || !data.name) {
				this.itemName.node.active = false;
			} else {
				this.itemName.node.active = true;
				this.itemName.string = data.name;
				this.itemName.node.color = data.nameColor;
			}
		}
	}

	public decorateStar(data?: BaseItemRenderData) {
		if (!this.starComp) return;

		if (!data?.starInfo) {
			this.starComp.node.active = false;
		} else {
			this.starComp.node.active = true;
			this.starComp.data = data.starInfo;
		}
	}

	public decorateLevel(data?: BaseItemRenderData) {
		if (!this.itemLevel) return;

		if (!data || data.level < 0) {
			this.itemLevel.node.active = false;
		} else {
			this.itemLevel.node.active = true;
			this.itemLevel.string = data.level.toString();
		}
	}

	private decorateSpecialLevel(data?: BaseItemRenderData) {
		if (!this.specialLevel) return;

		if (!data || data.specialLevel < 0) {
			this.specialLevel.node.active = false;
			if (this.specialLevelBg) this.specialLevelBg.active = false;
		} else {
			this.specialLevel.node.active = true;
			if (this.specialLevelBg) this.specialLevelBg.active = true;
			this.specialLevel.string = '+' + data.specialLevel;
		}
	}

	private _update() {
		if (this._nodeEnable) {
			let renderData = undefined
			if (this._loader)
				renderData = this._loader.getItemRenderData(BaseItemType.Plus);

			this.decorateIcon(renderData);
			this.decorateEffect(renderData);
			this.decorateFrame(renderData);
			this.decorateNum(renderData);
			//this.decorateIconFrame(renderData);
			this.decorateName(renderData);
			this.decorateStar(renderData);
			this.decorateLevel(renderData);
			this.decorateSpecialLevel(renderData);
			this._decorateMagicAwake(renderData);

		}
	}

	private _decorateMagicAwake(data?: BaseItemRenderData) {
		if (this.magicalAwakeIcon) {
			if (data && data.magiclAwakeLevel && data.magiclAwakeLevel > 0) {

				let comp = this.magicalAwakeIcon.getComponent(MagicalAwakeLevelItem);
				comp.setData(data.magiclAwakeLevel)
				this.magicalAwakeIcon.active = true;
			}
			else {
				this.magicalAwakeIcon.active = false;
			}
		}

		
	}


	updateNode() {

		if (!this._nodeEnable || !this._data) return;
		this._update();

		// if (this._data && this._data.type == EEntityType_Common_Enum.EEntityTypeItem) {
		//     let data = this._data as ItemDataLoader;
		//     //
		//     if (data.config && data.config.effectEx > 0) {
		//         UIUtils.setUISize(this.node, undefined, 130);
		//         this.lb_num.string = `${data.hasNum}/${data.config.effectEx}`
		//         let t = data.hasNum / data.config.effectEx
		//         this.pg_num.progress = Math.min(1, t);
		//         if (this.node_num) {
		//             this.node_num.active = true;
		//         }
		//     } else {
		//         UIUtils.setUISize(this.node, undefined, 105);
		//         if (this.node_num) {
		//             this.node_num.active = false;
		//         }
		//     }
		// } else {
		//     UIUtils.setUISize(this.node, undefined, 105);
		//     if (this.node_num) {
		//         this.node_num.active = false;
		//     }
		// }
	}

	updatePos(d: BagItemData) {
		if (d.itemType == BAG_ITEM_TYPE.RUNE) {
			if (d.info.originData.heroUuid) {
				this.pos.node.active = true
			}
			else {
				this.pos.node.active = false
			}
			if (this.runeLevel) {
				this.runeLevel.node.active = true
				let a = d.info as HeroRuneDataLoader
				this.runeLevel.string = HERO_RUNE_LEVEL[a.config.level]
				this.runeLevel.node.y = -37
				if (a.effectSource) {
					// 特效里包含了等级文本
					this.runeLevel.string = '';
				}
			}
		}else if(d.itemType == BAG_ITEM_TYPE.SoulJade){
			if (d.info.originData.heroUuid) {
				this.pos.node.active = true
			}
			else {
				this.pos.node.active = false
			}
			if (this.runeLevel) {
				this.runeLevel.node.active = false
			}
		}
		else {
			this.pos.node.active = false
			if (this.runeLevel) {
				this.runeLevel.node.active = false
			}
		}
	}

	updateWearNode(d: BagItemData) {
		if (!this.toyWear) return

		if (d.itemType == BAG_ITEM_TYPE.ARTIFACT) {
			if (d.info.originData.heroUuid) {
				this.toyWear.node.active = true
				return
			}
		} else if (d.itemType == BAG_ITEM_TYPE.MAGICAL) {
			let magical = MagicalModule.Ins.getMagical(d.info.uuid);
			this.toyWear.node.active = !!magical.heroUuid;
			return;
		}

		this.toyWear.node.active = false
	}

	updateChooseType(d: BagItemData) {
		if (d.isChoose) {


			this.chooseSpine.node.active = true
			//this.chooseSpine.paused = false

			// this.chooseSpine.setLoadCompletedHandle(() => {
			// 	this.chooseSpine.play('animation', true)
			// 	this.chooseSpine.setLoadCompletedHandle(null)
			// })
			//this.chooseSpine.paused = false

			// this.chooseSpine.source = ResPathUtils.getNewUIEffectPath('ui_xuanzhong')
			// this.chooseSpine.node.scale = 0.78

		}
		else {
			//this.chooseFrame.node.opacity = 0
			this.chooseSpine.node.active = false
			//this.chooseSpine.paused = true
		}
	}


	public set data(d: BagItemData) {
		this._data = d.info;
		this.updateChooseType(d)
		this.updatePos(d)
		this.updateWearNode(d)
		this._itemType = d.itemType
		if (!this._data) {
			// 此操作的意图是把 data置空
			this._loader = undefined;
		} else {
			this._loader = this._data//EntityDataLoader.Ins.getDataLoader(this._data);
		}
		this.updateNode();
		this.updateRedPoint()
	}

	public get data(): IEntityDataLoader {
		return this._data;
	}



	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this.onTouch, this);
		this._nodeEnable = true;
		this.updateNode();
		//BagModule.Ins.addListener(BagModuleEventType.RedPoint, this.updateRedPoint, this)

	}

	onDisable() {
		if (this.node.hasEventListener(cc.Node.EventType.TOUCH_END)) {
			this.node.off(cc.Node.EventType.TOUCH_END, this.onTouch, this);
		}
		this._nodeEnable = false;
		//BagModule.Ins.removeListener(BagModuleEventType.RedPoint, this.updateRedPoint, this)
	}

	imlp() {
		this.node.on(cc.Node.EventType.TOUCH_END, this.onTouch, this);
		this._nodeEnable = true;
		this._data = undefined;
		this._update();
	}

	recover() {
		if (this.node.hasEventListener(cc.Node.EventType.TOUCH_END)) {
			this.node.off(cc.Node.EventType.TOUCH_END, this.onTouch, this);
		}
		this._nodeEnable = false;
		this.reset();
		this.index = 0;
		this._data = undefined;
	}

	reset() {
		this._data = undefined;
		this._update();
	}

	onTouch() {
		if (!this.touchEnable) return;
		this.openToyDetailView();
		this._openMagicalDetailView();
	}

	public renderOrders: string[] = ["name_bg", "bg", "frame", "icon", "level", "type", "num"];

	openToyDetailView() {
		if (this._itemType == BAG_ITEM_TYPE.ARTIFACT) {
			let artifact = HeroArtifactModule.Ins.getArtifact(this._data.uuid);
			let data: ToyItemData = {
				toyInfo: artifact,
				isShowUpStar: true,
			}
			UIMgr.Ins.open(ToyDetailView, UILayerType.View, data)
		}
	}

	private _openMagicalDetailView(): void {
		if (this._itemType == BAG_ITEM_TYPE.MAGICAL) {
			let cfg = MagicalLO.get(this._data.code);
			if (cfg.type == MagicalType_Magical_Enum.Normal) {
				let magical = MagicalModule.Ins.getMagical(this._data.uuid);
				let param: IMagicalDetailPanelData = {
					myMagicalUuid: magical.uuid,
					showGoWearBtn: true
				}
				UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
			}
		}
	}

	updateRedPoint() {
		if (!this.redPoint) return;
		//卡械
		if (this._itemType == BAG_ITEM_TYPE.ARTIFACT) {
			let a = this._data
			if (a.originData) {
				if (HeroArtifactModule.Ins.isArtifactCanUpStar(a.originData)) {
					this.redPoint.active = true
					return
				}
			}
			this.redPoint.active = false
			return
		}

		if (this._itemType == BAG_ITEM_TYPE.GIFTBAG) {
			let a = this._data as ItemDataLoader
			let config = a.config
			/** 改造石道具红点展示 */
			if (config?.type == EPropType_Prop_Enum.EPropTypeChip2) {
				let requestNum = a.effectData?.compoundNum || 1;
				this.redPoint.active = a.hasNum >= requestNum ? true : false
			} else {
				this.redPoint.active = config.useType == 1 ? true : false
			}

			return
		}

		this.redPoint.active = false

	}

}
