/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-07-27 17:32:53
 * @LastEditors: yf
 * @LastEditTime: 2023-08-08 16:06:06
 */
import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { AvatarLO } from "../../../../config/AvatarLO";
import { HeroLO } from "../../../../config/HeroLO";
import { ResChangeLO } from "../../../../config/ResChangeLO";
import { BaseItemType, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS, PerformType } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HandBookHeroDetailView } from "../../../hand_book/HandBookHeroDetailView";
import { HeroModule } from "../../../hero/HeroModule";
import { HeroQuickTrainView } from "../../../hero/HeroQuickTrainView";
import { HeroAltarModule } from "../../../heroAltar/HeroAltarModule";
import { HeroTransformUtil } from "../../../heroTransform/utils/HeroTransformUtil";
import { IEntityData } from "../base/IEntityData";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";

@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeHero)
export class HeroDataLoader extends BaseEntityDataLoader {
	private _originData: Hero_GameDef_S2C = undefined;

	init(data: IEntityData) {
		super.init(data);
		if (data.originData) {
			this._originData = data.originData
		} else if (this.uuid) {
			this._originData = HeroModule.Ins.getHero(this.uuid);
		} else {
			this._originData = undefined;
		}
	}

	get desc(): string {
		return this.avatarConfig.desc;
	}

	get isOverlay(): boolean {
		return false;
	}

	get hasNum(): number {
		return 0; // 数量意义不大
	}

	get name(): string {
		// 不用皮肤的名字，只显示基础的英雄名
		return AvatarLO.get(this.config.avatarCode).name;
		// return this.avatarConfig.name;
	}

	get color(): number {
		if (this.showColor) {
			return this.showColor;
		} else if (this._originData) {
			let transformLevel = this._originData.transformLevel ?? 0;
			let curCfg = HeroTransformUtil.getHeroTransformCurCfg(this._originData.code, transformLevel);
			if (curCfg && curCfg.color) return curCfg.color;
		}
		return this.config.color;
	}

	/**长方形英雄头像全路径 */
	get icon(): string {
		return ResPathUtils.getShuzhiPath(this.originIcon);
	}

	/**长方形英雄头像名 */
	get originIcon(): string {
		return this.avatarConfig?.avatar;
	}

	/**正方形英雄头像全路径 */
	get avatar3(): string {
		return ResPathUtils.getShuzhiPath(this.avatarConfig?.avatar3);
	}

	/**模型全路径 */
	get model(): string {
		let model = this.originModel;
		if (SDKMgr.Ins.getPerformConfig(PerformType.ResChange, 0) && ResChangeLO.get(model)) {
			return `model_bs/${model}/${model}`;
		} else {
			return ResPathUtils.getModelPath(`${model}/${model}`);
		}
	}

	/**模型名 */
	get originModel(): string {
		return this.avatarConfig?.model;
	}

	get lock(): number {
		if (this._originData) {
			return HeroModule.Ins.getLockType(this._originData.uuid).locked ? 1 : 0;
		} else {
			return 0;
		}
	}

	get config(): HeroLO {
		let code = this._originData?.code ?? this.code;
		let config = HeroLO.get(code);
		if (!config) {
			throw new Error("队士配置不存在 code: " + this.code);
		}
		return config;
	}

	/**英雄外观code */
	get avatarCode(): number {
		if (this.showAvatar) {
			return this.showAvatar;
		} else if (this._originData && this._originData.dermaCode > 0) {
			return this._originData.dermaCode;
		} else {
			return this.config.avatarCode;
		}
	}

	get avatarConfig(): AvatarLO {
		let config = AvatarLO.get(this.avatarCode);
		if (!config) {
			throw new Error("队士外观配置不存在 code: " + this.avatarCode);
		}
		return config;
	}

	get pos(): number {
		if (this._originData) {
			return this._originData.pos;
		} else {
			return 0;
		}
	}

	get level(): number {
		if (this._originData) {
			return this._originData.level;
		} else {
			return 0;
		}
	}

	/**要展示的等级，用于一些没有uuid但是要展示等级的情况，手动赋值则显示 */
	showLevel: number;

	/**要展示的外观，用于强制展示对应外观 */
	showAvatar: number;

	/**要展示的品质，用于强制展示对应品质背景 */
	showColor: number;

	get starLevel(): number {
		if (this._originData) {
			return this._originData.starLevel;
		} else {
			return this.config.initStar;
		}
	}

	showGetWay(): void {
		PopMgr.Ins.show(i18n`${this.name}不足`);
	}

	showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4) {
		if (this.uuid) {
			UIMgr.Ins.open(HeroQuickTrainView, UILayerType.View, { hero: HeroModule.Ins.getHero(this.uuid) });
		}
		else {
			UIMgr.Ins.open(HandBookHeroDetailView, UILayerType.View, { code: this.code, type: 1 })
		}
	}

	canUsedTips(): string {
		return "";
	}


	getItemRenderData(type: BaseItemType): BaseItemRenderData {
		let data = new BaseItemRenderData();
		data.icon = this.avatar3;
		data.isManual = true;
		let color = this.color;
		if (type == BaseItemType.Normal) {
			data.frame = ITEM_COLOR_2_FRAME[color];
			data.starPos = cc.v3(-60, -45, 0);
		} else {
			data.frame = ITEM_COLOR_2_FRAME_PLUS[color];
			data.iconPos = cc.v2(0, 8);
			data.levelPos = cc.v3(77, 77, 0);
			data.starPos = cc.v3(-65, -70, 0);
		}
		let starImgs: string[] = [];
		let starEffects: string[] = [];
		if (this._originData) {
			data.num = undefined;
			let transformSection = HeroTransformUtil.getTransformSectionByLevel(this._originData.transformLevel);
			for (let i = 0; i < transformSection; ++i) {
				starImgs.push(ResPathUtils.getCommonTexturePath('star/common_img_dxxlan'));
				starEffects.push('resources/spine/newui/ui_jueseshengxing_lan/ui_jueseshengxing_lan');
			}
		} else if (this.num > 0) {
			data.num = this.num;
		}
		let star = this.config.initStar;
		data.starInfo = {
			starLevel: star,
			gap: GeneralConfig.getHeroStarGapForBaseItem(star),
			customStarImg: starImgs,
			// 2024年8月15日 屏蔽星星流光特效
			//customStarEffect: starEffects
		}
		if (this._originData || this.showLevel) {
			data.level = this.showLevel ?? this.level;
		}
		data.name = this.name;
		if (this.uuid && HeroAltarModule.Ins.isAltarHero(this.uuid))
			data.levelColor = ColorUtils.hexToCCColor(0x69ef9b)
		else {
			data.levelColor = cc.Color.WHITE;
		}

        data.nameColor = cc.color().fromHEX(COLOR_2_FONT_COLOR[this.color]);

		return data;
	}
}
