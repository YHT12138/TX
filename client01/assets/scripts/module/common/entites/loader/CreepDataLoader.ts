/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-08-12 17:54:40
 * @LastEditors: yf
 * @LastEditTime: 2021-11-16 15:09:53
 */
import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { AvatarLO } from "../../../../config/AvatarLO";
import { CreepLO } from "../../../../config/CreepLO";
import { HeroLO } from "../../../../config/HeroLO";
import { BaseItemType, ITEM_COLOR_2_FRAME } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { HeroModule } from "../../../hero/HeroModule";
import { EntityDataLoader } from "../EntityDataLoader";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";

@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeCreep)
export class CreepDataLoader extends BaseEntityDataLoader {

    get desc(): string {
        return AvatarLO.get(this.heroConfig.avatarCode).desc;
    }

    get hasNum() : number{
        return 0;
    }

    get isOverlay(): boolean {
        return false;
    }

    get name(): string {
        return HeroModule.Ins.getHeroNameFromLo(this.heroConfig);
    }

    get color() : number{
        return this.heroConfig.color;
    }
    
    get icon(): string {
        return EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, this.heroConfig.code).icon;
    }

    get config(): CreepLO {
        let config = CreepLO.get(this.code);
        if (!config) {
            throw new Error("队士配置不存在 code: " + this.code)
        }
        return config;
    }

    get heroConfig(): HeroLO {
        let heroConfig = HeroLO.get(this.config.heroId);
        if (!heroConfig) {
            throw new Error("【CreepDataLoader.heroConfig】队士配置不存在 code: " + this.config.heroId);
        }
        return heroConfig;
    }

    showGetWay(): void {
        PopMgr.Ins.show(i18n`${this.name}不足`);
    }

    showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4) {

    }
    
    canUsedTips(): string{
        return ""
    }

    getItemRenderData(type: BaseItemType) : BaseItemRenderData{
        let data = new BaseItemRenderData();
        data.icon = this.icon;
        data.frame = ITEM_COLOR_2_FRAME[this.color];
        data.name = this.name;
        return data;
    }
}