/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-08-27 13:37:06
 * @LastEditors: yf
 * @LastEditTime: 2022-09-06 21:13:04
 */
import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { HeroArtifactLO } from "../../../../config/HeroArtifactLO";
import { BaseItemType, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HeroArtifactModule } from "../../../hero_artifact/HeroArtifactModule";
import { ToyDetailView } from "../../../hero_artifact/toySystem/ToyDetailView";
import { ToyItemData } from "../../../hero_artifact/toySystem/ToyItemComp";
import { PlayerModule } from "../../../player/PlayerModule";
import { IEntityData } from "../base/IEntityData";
import { ItemDetailView } from "../detail/ItemDetailView";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";

@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeHeroArtifact)
export class HeroArtifactDataLoader extends BaseEntityDataLoader {

    private _originData: HeroArtifact_GameDef_S2C = undefined;
    get originData() {
        return this._originData
    }

    init(data: IEntityData) {
        super.init(data);
        if (data.originData) {
            this._originData = data.originData;
        } else if (this.uuid) {
            this._originData = HeroArtifactModule.Ins.getArtifact(this.uuid, this.playerId);
        } else {
            this._originData = undefined;
        }
    }

    get desc(): string {
        return this.config.desc;
    }

    get isOverlay(): boolean {
        return false;
    }

    get name(): string {
        return this.config.name;
    }

    get icon(): string {
        return ResPathUtils.getShuzhiPath(this.config.icon);
    }

    get icon2(): string {
        return ResPathUtils.getShuzhiPath(this.config.iconBig);
    }

    get hasNum(): number {
        // if (this._originData) {
        //     return this.originData.num
        // }
        // else {
        //     return 0
        // }
         return HeroArtifactModule.Ins.getArtifactNumByCode(this.code);
    }

    get color(): number {
        return this.config.color;
    }

    get level(): number {
        if (this._originData) {
            return this._originData.level;
        } else {
            return 0;
        }
    }

    get config(): HeroArtifactLO {
        let config = HeroArtifactLO.get(this.code);
        if (!config) {
            throw new Error("配置不存在 code: " + this.code);
        }
        return config;
    }

    showGetWay(): void {
        PopMgr.Ins.show(i18n`${this.name}不足`);
    }

    showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4) {
        if (this.uuid) {
            let isMyToy = !this.playerId || this.playerId == PlayerModule.Ins.playerInfo.playerId;
            let toyInfo = HeroArtifactModule.Ins.getArtifact(this.uuid, this.playerId);
            let data: ToyItemData = {
                toyInfo: toyInfo,
                heroUUid: isMyToy ? toyInfo.heroUuid : undefined,
                isShowUpStar: isMyToy,
                blackNum: 0.65,
                isUnShowWear: !(isMyToy && toyInfo.heroUuid)
            }
            UIMgr.Ins.open(ToyDetailView, UILayerType.View, data)
        } else {
            if (action == EntityActionType.Detial_User) {
                UIMgr.Ins.open(ItemDetailView, UILayerType.View, { data: this });
            } else {
                let data: ToyItemData = {
                    isUnShowBtn: true,
                    toyCode: this.code,
                    isHandBook: true,
                    //isBlack: true
                }
                UIMgr.Ins.open(ToyDetailView, UILayerType.View, data)
            }
        }
    }

    canUsedTips(): string {
        return ""
    }

    getItemRenderData(type: BaseItemType): BaseItemRenderData {
        let data = new BaseItemRenderData();
        data.icon = this.icon;
        data.icon2 = this.icon2;

        if (type == BaseItemType.Normal) {
            data.frame = ITEM_COLOR_2_FRAME[this.color];
			data.iconScale = 0.7;
			data.iconPos = cc.v2(0, 0);
            data.starPos = cc.v3(-50, -54, 0);
        } else {
            data.frame = ITEM_COLOR_2_FRAME_PLUS[this.color];
            data.iconPos = cc.v2(0, 0);
			data.iconScale = 0.7;
            data.starPos = cc.v3(-65, -54, 0);
        }
        let starImgs: string[] = [];
        let starEffects: string[] = [];
        if (this._originData) {
            data.num = this._originData.num;
            // data.level = this._originData.level > 0 ? this._originData.level : -1;
            for (let i = 0; i < this._originData.sectionLevel; ++i) {
                starImgs.push(ResPathUtils.getCommonTexturePath('star/common_img_xxlan'));
                starEffects.push('resources/spine/newui/ui_jueseshengxing_huang/ui_jueseshengxing_huang');
            }
        } else {
            data.num = this.num;
        }
        let star = this.config.sectionLevel;
        data.starInfo = {
            starLevel: star,
            gap: GeneralConfig.getHeroStarGapForBaseItem(star),
            customStarImg: starImgs,
            customStarEffect: starEffects
        }
        data.name = this.name;

        return data;
    }

}