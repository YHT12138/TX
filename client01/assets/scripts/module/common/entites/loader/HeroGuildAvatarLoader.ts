/*
 * @Author: yg
 * @Date: 2022/09/01
 * @Description: 公会图标
 */

import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { GuildAvatarLO } from "../../../../config/GuildAvatarLO";
import { BaseItemType, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EColorType_Common_Enum, EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { IEntityData } from "../base/IEntityData";
import { ItemSimpleDetailView } from "../detail/ItemSimpleDetailView";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";

@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeGuildAvatar)
export class HeroGuildAvatarLoader extends BaseEntityDataLoader {
	init(data: IEntityData) {
		super.init(data);
	}

	get desc(): string {
		return this.config.desc;
	}

	get isOverlay(): boolean {
		return false;
	}

	get hasNum(): number {
		return 0;
	}

	get name(): string {
		return this.config.avatar_name;
	}

	get color(): number {
		return EColorType_Common_Enum.EColorTypeLegend;
	}

	get icon(): string {
		return ResPathUtils.getShuzhiPath(this.config.item_icon);
	}

	get config(): GuildAvatarLO {
		let config = GuildAvatarLO.get(this.code);
		if (!config) {
			throw new Error("图标配置不存在 code: " + this.code);
		}
		return config;
	}

	showGetWay(): void {
		PopMgr.Ins.show(i18n`${this.name}不足`);
	}

	showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4) {
		UIMgr.Ins.open(ItemSimpleDetailView, UILayerType.Tooltip, { data: this, posInfo: itemPosInfo });
	}

	canUsedTips(): string {
		return "";
	}

	getItemRenderData(type: BaseItemType): BaseItemRenderData {
		let data = new BaseItemRenderData();
		data.icon = this.icon;
		let color = this.color;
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
