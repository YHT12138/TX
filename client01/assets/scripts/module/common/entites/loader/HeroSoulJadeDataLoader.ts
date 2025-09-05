
import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { SoulJadeLO } from "../../../../config/SoulJadeLO";
import { SoulJadeUpgradeLO } from "../../../../config/SoulJadeUpgradeLO";
import { BaseItemType, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME, SoulJade_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { SoulJade_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { SoulJadeModule } from "../../../soulJade/SoulJadeModule";
import { SoulJadeUtil } from "../../../soulJade/utils/SoulJadeUtil";
import { IHeroSoulJadeDetailViewData, SoulJadeDetailView } from "../../../soulJade/views/SoulJadeDetailView";
import { IEntityData } from "../base/IEntityData";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { EntityGetWayType } from "../types/EntityGetWayType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";

@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeSoulJade)
export class HeroSoulJadeDataLoader extends BaseEntityDataLoader {
    private _originData: SoulJade_GameDef_S2C = undefined;

    init(data: IEntityData) {
        super.init(data);
        if (data.originData) {
            this._originData = data.originData
        } else if (data.uuid) {
            this._originData = SoulJadeModule.Ins.getSoulJadeByUuid(data.uuid);
        } else {
            this._originData = undefined;
        }
    }

    get originData() {
        return this._originData
    }


    get config(): SoulJadeLO {
        return SoulJadeLO.get(this.code)
    }

    get level(): number {
        if (this.originData == this.num) return 1;
        if (this.originData.level == 0) return 1;
        return this.originData.level;
    }

    get levelConfig(): SoulJadeUpgradeLO {
        return SoulJadeUtil.getSoulJadeUpLevelCfg(this.code, this.level);
    }

    get attr(): string {
        return this.levelConfig.attr;
    }

    get desc(): string {
        return ''
    }

    get isOverlay(): boolean {
        return false;
    }

    get hasNum(): number {
        if (this._originData) {
            return this._originData.num
        }
        else {
            return 1
        }
    }

    get name(): string {
        if (this._originData) {
            return this.config.name + "Lv." + this.level;
        } else {
            return this.config.name;
        }

    }

    get onlyName(): string {
        return this.config.name;
    }


    get color() {
        return this.config.color
    }

    get frame() {
        return SoulJade_COLOR_2_FRAME[this.color];
    }

    get icon(): string {
        return ResPathUtils.getShuzhiPath(this.config.icon);
    }

    get effectSource(): string {
        // let effect = this.config?.cartoon;
        // if (effect) {
        //     return `rune/spine/combine/${effect}`;
        // }
        return '';
    }

    get effectAnim(): string {
        return this.config?.cartoon ?? '';
    }

    // get config(): EquipUpsectionCostsLO {
    //     return HeroEquipUtils.getEquipSectionCostCfg(this.code, this.secLevel);
    // }

    // get level(): number {
    //     return this.forceShowLevel || (this._originData?.level ?? 1);
    // }

    // get secLevel(): number {
    //     return this.forceShowSectionLevel || (this._originData?.sectionLevel ?? 0);
    // }

    // /**强制展示的阶级，用于一些没有uuid但是要展示对应阶的情况（装备比较特殊，只用code区分不了配置），手动赋值 */
    // forceShowSectionLevel: number = 0;
    // /**强制显示的等级 */
    // forceShowLevel: number = 0;

    // /**强制增加套装数量，特殊逻辑 ，仅装备进阶预览界面展示进阶结果用 */
    // forceAddSuitNum: number = 0;

    showGetWay(type?: EntityGetWayType): void {
        switch (type) {
            case EntityGetWayType.Text:
                PopMgr.Ins.show(`${this.name}不足`);
                break;
            // case EntityGetWayType.Panel:
            //     UIMgr.Ins.open(ItemDetailView, UILayerType.View, { data: this, showAccess: true });
            //     break;
            default:
                PopMgr.Ins.show(`${this.name}不足`);
        }
    }

    showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4): void {
        let data: IHeroSoulJadeDetailViewData = {
            code: this.code,
            soulJadeData: this._originData
        }

        UIMgr.Ins.open(SoulJadeDetailView, UILayerType.View, data)
    }

    canUsedTips(): string {
        return ""
    }

    getItemRenderData(type: BaseItemType): BaseItemRenderData {
        let data = new BaseItemRenderData();
        data.icon = this.icon;
        data.name = this.name
        if (type == BaseItemType.Normal) {
            data.frame = ITEM_COLOR_2_FRAME[this.color];
        } else {
            data.frame = ITEM_COLOR_2_FRAME_PLUS[this.color];
            data.iconPos = cc.v2(0, 0);
        }

        data.nameColor = cc.color().fromHEX(COLOR_2_FONT_COLOR[this.color]);

        data.effect = this.effectSource;
        if (data.effect) {
            // 特效里包含了等级文本
            data.runeLevel = -1;
        }
        data.effectAnim = this.effectAnim;

        if (this._originData) {
            data.num = this._originData.num;
        } else {
            data.num = this.num;
        }

        return data

    }



}