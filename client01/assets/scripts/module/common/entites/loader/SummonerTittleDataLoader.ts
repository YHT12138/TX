import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { AvatarLO } from "../../../../config/AvatarLO";
import { SummonerTitleLO } from "../../../../config/SummonerTitleLO";
import { BaseItemType, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS, COLOR_2_FONT_COLOR } from "../../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { SummonerTitle_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { SummonerTittleModule } from "../../../summoner/SummonerTittleModule";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { IEntityData } from "../base/IEntityData";
import { EntityActionType } from "../types/EntityActionType";
import { EntityGetWayType } from "../types/EntityGetWayType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";



@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeSummonerTitle)
export class SummonerTittleDataLoader extends BaseEntityDataLoader {
    private _originData: SummonerTitle_GameDef_S2C = undefined;

    init(data: IEntityData) {
        super.init(data);
        if (data.uuid) {
            this._originData = SummonerTittleModule.Ins.getTittle(data.uuid)
        } else {
            this._originData = undefined
        }
    }

    get originData() {

        return this._originData
    }


    get config(): SummonerTitleLO {
        return SummonerTitleLO.get(this.code)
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
        // let subType = this.config.code;
        // return AvatarLO.get(subType).name
        // let config = SummonerTitleLO.get(this.code)
        return '称号'
        // if (config) {
        //     return config.

        // }
    }


    get avatarConfig(): AvatarLO {
        let subType = this.config.code;
        let config = AvatarLO.get(subType);
        if (!config) {
            throw new Error("队士外观配置不存在 code: " + subType);
        }
        return config;
    }




    get color() {
        return this.config.color
    }

    get icon(): string {
        let config = SummonerTitleLO.get(this.code)

        if (config) {
            return ResPathUtils.getShuzhiPath(config.titleIcon);

        }
        return ''

    }

    get attr() {
        return this.config.attr
    }




    showGetWay(type?: EntityGetWayType): void {

    }

    showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4): void {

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


        if (this._originData) {
            data.num = 1;
        } else {
            data.num = this.num;
        }

        return data

    }
}