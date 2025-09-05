/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-07-27 17:32:53
 * @LastEditors: yf
 * @LastEditTime: 2022-08-13 10:54:19
 */
import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { FishLO } from "../../../../config/FishLO";
import { BaseItemType, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS, PerformType } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Fish_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { FishingModule } from "../../../fishing/FishingModule";
import { FishingSimpleDetailView, FishingSimpleDetailViewVo } from "../../../fishing/view/FishingSimpleDetailView";
import { IEntityData } from "../base/IEntityData";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";

@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeFish)
export class FishDataLoader extends BaseEntityDataLoader {
	private _originData: Fish_GameDef_S2C = undefined;

	init(data: IEntityData) {
		super.init(data);
		if (data.originData) {
			this._originData = data.originData
		} else if (this.uuid) {
			this._originData = FishingModule.Ins.getFish(this.uuid);
		} else {
			this._originData = undefined;
		}
	}

	get desc(): string {
		return this.config.desc1;
	}

	get isOverlay(): boolean {
		return false;
	}

	get hasNum(): number {
		// return 0; // 数量意义不大
		return FishingModule.Ins.getNumByCode(this.code);
	}

	get name(): string {
		return FishLO.get(this.config.code).name;
	}

	get color(): number {
		return this.config.color;
	}

	/**长方形英雄头像全路径 */
	get icon(): string {
		return ResPathUtils.getShuzhiPath(this.originIcon);
	}

	/**长方形英雄头像名 */
	get originIcon(): string {
		return this.config.icon;
	}

	/**模型全路径 */
	get model(): string {
		let model = this.originModel;
		return ResPathUtils.getModelPath(`${model}/${model}`);
	}

	/**模型名 */
	get originModel(): string {
		return this.config?.model;
	}

	get config(): FishLO {
		let code = this._originData?.code ?? this.code;
		let config = FishLO.get(code);
		if (!config) {
			throw new Error("面具配置不存在 code: " + this.code);
		}
		return config;
	}


	get size(): number {
		if (this._originData) {
			return this._originData.size;
		} else {
			return 0;
		}
	}

	showGetWay(): void {
		PopMgr.Ins.show(i18n`${this.name}不足`);
	}

	showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4) {
		let vo: FishingSimpleDetailViewVo = {
			fishCode: this.code,
			posInfo: itemPosInfo,
			attr: this._originData?.attr,
		}
		UIMgr.Ins.open(FishingSimpleDetailView, UILayerType.View, vo);
	}

	canUsedTips(): string {
		return "";
	}


	getItemRenderData(type: BaseItemType): BaseItemRenderData {
		let data = new BaseItemRenderData();
		data.icon = this.icon;
		let color = this.config.color;
		if (type == BaseItemType.Normal) {
			data.frame = ITEM_COLOR_2_FRAME[color];
		} else {
			data.frame = ITEM_COLOR_2_FRAME_PLUS[color];
			data.iconPos = cc.v2(0, 13);
			data.levelPos = cc.v3(77, 77, 0);
			data.starPos = cc.v3(-65, -54, 0);
		}
		if (this._originData) {
			data.num = undefined;
		} else if (this.num > 0) {
			data.num = this.num;
		}
		data.name = this.name;
		return data;
	}
}
