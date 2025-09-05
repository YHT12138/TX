/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-07-23 13:35:29
 * @LastEditors: yf
 * @LastEditTime: 2022-08-12 17:26:06
 */
import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { PropertyColorLO } from "../../../../config/PropertyColorLO";
import { BaseItemType, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { EExpType_Exp_Enum } from "../../../../proxy/proto/ExpProto";
import { PlayerModule } from "../../../player/PlayerModule";
import { ItemDetailView } from "../detail/ItemDetailView";
import { ItemSimpleDetailView } from "../detail/ItemSimpleDetailView";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { EntityGetWayType } from "../types/EntityGetWayType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";


// @RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeExp)
export class ExpDataLoader extends BaseEntityDataLoader {

    get desc(): string {
        return this.config.desc;
    }

    get isOverlay(): boolean {
        return true;
    }

    get hasNum(): number {
        let ret: number = 0;
        switch (this.code) {
            case EExpType_Exp_Enum.EExpTypePlayer:
                ret = PlayerModule.Ins.playerInfo.exp || 0;
                break;
            case EExpType_Exp_Enum.EExpTypeVip:
                ret = PlayerModule.Ins.playerVip.exp || 0;
        }
        return ret;
    }

    get name(): string {
        return this.config.name;
    }

    get color(): number {
        return this.config.color;
    }

    get icon(): string {
        return ResPathUtils.getShuzhiPath(this.config.icon);
    }

    get config(): PropertyColorLO {
        let index = PropertyColorLO.store.getIndexByFunc(e => { return e.code == this.code && e.type == this.type })
        let config = PropertyColorLO.get(index)
        if (!config) {
            throw new Error("经验配置不存在 code: " + this.code)
        }
        return config;
    }

    showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4) {
        // if (action == EntityActionType.Detial_User) {
        // UIMgr.Ins.open(ItemDetailView, UILayerType.View, { data: this });
        // } else {
        UIMgr.Ins.open(ItemSimpleDetailView, UILayerType.Tooltip, { data: this, posInfo: itemPosInfo })
        // }
    }

    showGetWay(type?: EntityGetWayType): void {
        switch (type) {
            case EntityGetWayType.Text:
                PopMgr.Ins.show(i18n`${this.name}不足`);
                break;
            case EntityGetWayType.Panel:
                UIMgr.Ins.open(ItemDetailView, UILayerType.View, { data: this, showAccess: true });
                break;
            default:
                PopMgr.Ins.show(i18n`${this.name}不足`);
        }
    }
    canUsedTips(): string {
        return ""
    }

    getItemRenderData(type: BaseItemType): BaseItemRenderData {
        let data = new BaseItemRenderData();
        data.icon = this.icon;
        if (type == BaseItemType.Normal) {
            data.frame = ITEM_COLOR_2_FRAME[this.color];
        } else {
            data.frame = ITEM_COLOR_2_FRAME_PLUS[this.color];
            data.name = this.name;
            data.nameColor = cc.color().fromHEX(COLOR_2_FONT_COLOR[this.color]);
            data.iconPos = cc.v2(0, 0);
        }
        data.num = this.num;
        return data;
    }
}