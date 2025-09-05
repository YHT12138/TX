/*
 * @Author: yg
 * @Date: 2022/09/01
 * @Description: 英雄皮肤
 */

import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { AvatarLO } from "../../../../config/AvatarLO";
import { HeroDermaLO } from "../../../../config/HeroDermaLO";
import { BaseItemType, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { HeroDerma_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HeroDermaModule } from "../../../hero_derma/HeroDermaModule";
import { IEntityData } from "../base/IEntityData";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";

@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeDerma)
export class HeroDermaLoader extends BaseEntityDataLoader {
	private _originData: HeroDerma_GameDef_S2C = undefined;

	init(data: IEntityData) {
		super.init(data);
		if (data.originData) {
			this._originData = data.originData
		} else if (this.uuid) {
			this._originData = HeroDermaModule.Ins.getDermaInfoByUuid(this.uuid);
		} else {
			this._originData = undefined;
		}
	}

	get desc(): string {
		return '';
	}

	get isOverlay(): boolean {
		return false;
	}

	get hasNum(): number {
		return 0;
	}

	get name(): string {
		return this.avatarConfig.name;
	}

	get color(): number {
		return this.config.color;
	}

	get icon(): string {
		return ResPathUtils.getShuzhiPath(this.avatarConfig.avatar3);
	}

	get config(): HeroDermaLO {
		let config = HeroDermaLO.get(this.code);
		if (!config) {
			throw new Error("皮肤配置不存在 code: " + this.code);
		}
		return config;
	}

	get avatarConfig(): AvatarLO {
		let config = AvatarLO.get(this.code);
		if (!config) {
			throw new Error("队士外观配置不存在 code: " + this.code);
		}
		return config;
	}

	showGetWay(): void {
		PopMgr.Ins.show(i18n`${this.name}不足`);
	}

	showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4) {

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
			data.iconPos = cc.v2(0, 0);
			data.nameColor = cc.color().fromHEX(COLOR_2_FONT_COLOR[color]);
		}
		return data;
	}
}
