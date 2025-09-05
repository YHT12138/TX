import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { VehiclesLO } from "../../../../config/VehiclesLO";


import { BaseItemType, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS, COLOR_2_FONT_COLOR } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Vehicle_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HorseDetailView, HorseDetailViewData } from "../../../horse/HorseDetailView";
import { HorseModule } from "../../../horse/HorseModule";

import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { IEntityData } from "../base/IEntityData";
import { EntityActionType } from "../types/EntityActionType";
import { EntityGetWayType } from "../types/EntityGetWayType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";



@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeVehicle)
export class HorseDataLoader extends BaseEntityDataLoader {
    private _originData: Vehicle_GameDef_S2C = undefined;

    init(data: IEntityData) {
        super.init(data);
        if (data.uuid) {
            this._originData = HorseModule.Ins.getHorseByCode(data.code)
        } else {
            this._originData = undefined
        }
    }

    get originData() {

        return this._originData
    }


    get config(): VehiclesLO {
        return VehiclesLO.get(this.code)
    }

    get desc(): string {
        return ''
    }

    get isOverlay(): boolean {
        return false;
    }

    get hasNum(): number {
        if (this._originData) {
            return 1
        }
        else {
            return this.num
        }
    }

    get name(): string {
        let config = VehiclesLO.get(this.code);
        if (config) {
            return config.name;
        }
        return '宠物'
    }






    get color() {
        return this.config.color
    }

    get icon(): string {
        let config = VehiclesLO.get(this.code)

        if (config) {
            return ResPathUtils.getShuzhiPath(config.icon);
        }
        return ''

    }




    showGetWay(type?: EntityGetWayType): void {

    }

    showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4): void {
        if (action == EntityActionType.Detial_Reward) return;
        if (this._originData) {
            let data: HorseDetailViewData = {
                horseInfo: this._originData,
                showUpBtn: false,
                horseLevelBig: HorseModule.Ins.getReallyLevel(),
                horseLevelPre:HorseModule.Ins.horseMainLevel
            }
            UIMgr.Ins.open(HorseDetailView, UILayerType.View, data);
        }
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

        let star = 0;

        if (this._originData) {
            star = this._originData.starLv;
            data.level = HorseModule.Ins.getReallyLevel();
        }
        data.starInfo = {
            starLevel: star,
            gap: GeneralConfig.getHeroStarGapForBaseItem(star),

        }
        data.starPos = cc.v3(-60, -40, 0);
        data.iconScale = 0.88;


        return data

    }
}