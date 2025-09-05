/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-26 16:48:17
 * @LastEditors: yf
 * @LastEditTime: 2023-07-06 20:02:12
 */
import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { EquipUpsectionCostsLO } from "../../../../config/EquipUpsectionCostsLO";
import { BaseItemType, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Equip_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HeroEquipModule } from "../../../heroEquip/HeroEquipModule";
import { HeroEquipUtils } from "../../../heroEquip/utils/HeroEquipUtils";
import { HeroEquipDetailView, IHeroEquipDetailViewData } from "../../../heroEquip/views/HeroEquipDetailView";
import { IEntityData } from "../base/IEntityData";
import { ItemDetailView } from "../detail/ItemDetailView";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { EntityGetWayType } from "../types/EntityGetWayType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";

@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeEquip)
export class HeroEquipDataLoader extends BaseEntityDataLoader {
    private _originData: Equip_GameDef_S2C = undefined;

    init(data: IEntityData) {
        super.init(data);
        if (data.uuid) {
            this._originData = HeroEquipModule.Ins.getEquipByUuid(data.uuid);
            if (!this._originData) {
                this._originData = data.originData;
            }
        } else {
            this._originData = undefined
        }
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
        return this.config.name;
    }

    get color(): number {
        return this.config.color;
    }

    get icon(): string {
        return ResPathUtils.getShuzhiPath(this.config.icon);
    }

    get config(): EquipUpsectionCostsLO {
        return HeroEquipUtils.getEquipSectionCostCfg(this.code, this.secLevel);
    }

    get level(): number {
        return this.forceShowLevel || (this._originData?.level ?? 1);
    }

    get secLevel(): number {
        return this.forceShowSectionLevel || (this._originData?.sectionLevel ?? 0);
    }

    /**强制展示的阶级，用于一些没有uuid但是要展示对应阶的情况（装备比较特殊，只用code区分不了配置），手动赋值 */
    forceShowSectionLevel: number = 0;
    /**强制显示的等级 */
    forceShowLevel: number = 0;

    /**强制增加套装数量，特殊逻辑 ，仅装备进阶预览界面展示进阶结果用 */
    forceAddSuitNum: number = 0;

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

    showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4): void {
        let param: IHeroEquipDetailViewData = {
            uuid: this.uuid,
            code: this.code,
            secLevel: this.secLevel,
            showLevel: this.level,
            forceAddSuitNum: this.forceAddSuitNum,
            posInfo: itemPosInfo
        }
        UIMgr.Ins.open(HeroEquipDetailView, UILayerType.Tooltip, param);
    }

    canUsedTips(): string {
        return ""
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
            data.starPos = cc.v3(-60, -54, 0);
			data.iconScale = 0.6;
        }
        // let star = 5;
        // data.starInfo = {
        //     starLevel: star,
        //     gap: GeneralConfig.getHeroStarGapForBaseItem(star)
        // }

        if (this.forceShowLevel || this._originData) {
            data.level = this.level;
        } else {
            if (this.num > 0) {
                data.num = this.num;
            }
        }
        data.name = this.name;
        if (this.uuid) {
            data.isAltar = this._originData && this._originData.isAltar
            data.levelColor = ColorUtils.hexToCCColor(0x69ef9b)
        } else {
            data.levelColor = cc.Color.WHITE;
            data.isAltar = false
        }
        return data;
    }
}