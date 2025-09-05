/*
 * @Author: yg
 * @Date: 2022/08/18
 * @Description: 武器
 */

import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { MagicalLO } from "../../../../config/MagicalLO";
import { BaseItemType, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { MagicalType_Magical_Enum } from "../../../../proxy/proto/MagicalProto";
import { HandBookMagicalDetailView, HandBookMagicalDetailViewData } from "../../../hand_book/HandBookMagicDetailView";
import { MagicalModule } from "../../../magical/MagicalModule";
import { MagicalUtil } from "../../../magical/utils/MagicalUtil";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../../../magical/views/MagicalDetailPanel";
import { IEntityData } from "../base/IEntityData";
import { ItemSimpleDetailView } from "../detail/ItemSimpleDetailView";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";

@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeMagical)
export class MagicalDataLoader extends BaseEntityDataLoader {
	private _originData: Magical_GameDef_S2C = undefined;

	init(data: IEntityData) {
		super.init(data);
		if (data.originData) {
			this._originData = data.originData
		} else if (this.uuid) {
			this._originData = MagicalModule.Ins.getMagical(this.uuid);
		} else {
			this._originData = undefined;
		}
	}

	get desc(): string {
		return this.config.desc;
	}

	get isOverlay(): boolean {
		return false;
	}

	get hasNum(): number {
		return MagicalModule.Ins.getMagicalNum(this.code);
	}

	get name(): string {
		if (this._originData && this._originData.extremeLevel) {
			return this.config.name2;
		}
		return this.config.name;
	}

	getExtremeLevel() {
		if (this._originData && this._originData.extremeLevel) {
			return this._originData.extremeLevel;
		}
		return -1;
	}

	getAwakeIcon(): string {
		if (this._originData && this._originData.extremeLevel) {
			let info = MagicalModule.Ins.getMagicAwakeInfo(this._originData.code, this._originData.extremeLevel);
			return ResPathUtils.getShuzhiPath(info.icon);
		}

		return '';
	}

	get color(): number {
		if (this._originData) {
			let transformSection = this._originData.reformSection ?? 0;
			let curSecCfg = MagicalUtil.getMagicalTransformSectionCfg(this._originData.code, transformSection);
			if (curSecCfg) {
				let transformStar = this._originData.reformStar ?? 0;
				let curStarCfg = MagicalUtil.getMagicalTransformStarCfg(this._originData.code, transformStar);
				if (curStarCfg && curStarCfg.color) return curStarCfg.color;
			}
		}
		return this.config.color;
	}

	get icon(): string {
		if (this._originData && this._originData.extremeLevel) {
			return ResPathUtils.getShuzhiPath(this.config.icon2);
		}
		return ResPathUtils.getShuzhiPath(this.config.icon);
	}

	get icon2(): string {
		return ResPathUtils.getShuzhiPath(this.config.icon3);
	}


	get config(): MagicalLO {
		let config = MagicalLO.get(this.code);
		if (!config) {
			throw new Error("武器配置不存在 code: " + this.code);
		}
		return config;
	}

	get level(): number {
		if (this._originData) {
			return this._originData.level;
		} else {
			return 0;
		}
	}

	get starLevel(): number {
		if (this._originData) {
			return this._originData.starLevel;
		} else {
			return 0;
		}
	}

	/**队伍id，多队伍英雄培养用 */
	public teamId: number;

	showGetWay(): void {
		PopMgr.Ins.show(i18n`${this.name}不足`);
	}

	showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4) {
		if (action == EntityActionType.Detial_Reward) return;

		if (this.config.type == MagicalType_Magical_Enum.Normal && this._originData) {
			let myMagical = MagicalModule.Ins.getMagical(this._originData.uuid);
			let param: IMagicalDetailPanelData = {
				myMagicalUuid: myMagical ? myMagical.uuid : '',
				magicalInfo: myMagical ? undefined : this._originData,
				notShowOperateBtn: action == EntityActionType.Detial_Magic,
				teamId: this.teamId,
				notShowHero: !!this.teamId
			}
			UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
		} else {
			if (this.config.type != MagicalType_Magical_Enum.Normal) {
				UIMgr.Ins.open(ItemSimpleDetailView, UILayerType.View, { data: this, posInfo: itemPosInfo });
			} else {
				let param: HandBookMagicalDetailViewData = {
					magicalCode: this.code,
					showInitValue: true,
				};
				UIMgr.Ins.open(HandBookMagicalDetailView, UILayerType.View, param);
			}
		}
	}

	canUsedTips(): string {
		return "";
	}


	getItemRenderData(type: BaseItemType): BaseItemRenderData {
		let data = new BaseItemRenderData();
		data.icon = this.icon;
		data.icon2 = this.icon2;
		let color = this.color;
		if (type == BaseItemType.Normal) {
			data.frame = ITEM_COLOR_2_FRAME[color];
		} else {
			data.frame = ITEM_COLOR_2_FRAME_PLUS[color];
			data.iconPos = cc.v2(0, 0);
			data.levelPos = cc.v3(77, 77, 0);
			data.iconScale = 0.7;
			data.starPos = cc.v3(-65, -54, 0);
			data.nameColor = cc.color().fromHEX(COLOR_2_FONT_COLOR[color]);
		}
		let starImgs: string[] = [];
		let starEffects: string[] = [];
		if (this._originData) {
			data.num = this._originData.num;
			let transformStar = this._originData.reformStar ?? 0;
			for (let i = 0; i < transformStar; ++i) {
				starImgs.push(ResPathUtils.getCommonTexturePath('star/common_img_xxlan'));
				starEffects.push('resources/spine/newui/ui_jueseshengxing_huang/ui_jueseshengxing_huang');
			}
			let level = this._originData.level ?? 0;
			if (level > 0) {
				data.level = level;
			}

			// let transformLevel = this._originData.reformLevel ?? 0;
			// if (transformLevel > 0) {
			// 	data.specialLevel = transformLevel;
			// }
		} else if (this.num > 0) {
			data.num = this.num;
		}
		let star = this.starLevel;
		data.starInfo = {
			starLevel: star,
			gap: GeneralConfig.getHeroStarGapForBaseItem(star),
			customStarImg: starImgs,
			customStarEffect: starEffects
		}
		data.name = this.name;

		data.magiclAwakeLevel = this.getExtremeLevel();
		data.magicalAwakeIcon = this.getAwakeIcon();
		if (data.magiclAwakeLevel && data.magiclAwakeLevel > 0) {
			data.effect = 'magical/ui/spine/awakeSpine/ui_shenqifumo_z'
			data.effectAnim = 'ui_shenqifumo_z';
		}



		return data;
	}
}
