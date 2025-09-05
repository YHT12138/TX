/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-07-23 13:35:29
 * @LastEditors: yf
 * @LastEditTime: 2022-08-12 17:24:40
 */

import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { ItemLO } from "../../../../config/ItemLO";
import { ShopLO } from "../../../../config/ShopLO";
import { BaseItemType, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { UnlockMgr } from "../../../../core/utils/UnlockMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { EPropType_Prop_Enum } from "../../../../proxy/proto/PropProto";
import { BagModule } from "../../../bag/BagModule";
import { ItemVo } from "../../../bag/vos/ItemVo";
import { ShopBuyNumView } from "../../../shop/ShopBuyNumView";
import { ShopModule } from "../../../shop/ShopModule";
import { IEntityData } from "../base/IEntityData";
import { ItemDetailView } from "../detail/ItemDetailView";
import { ItemSimpleDetailView } from "../detail/ItemSimpleDetailView";
import { ItemSimpleDetailView_Box } from "../detail/ItemSimpleDetailView_Box";
import { RegisterEntityLoader } from "../RegisterEntityLoader";
import { EntityActionType } from "../types/EntityActionType";
import { EntityGetWayType } from "../types/EntityGetWayType";
import { BaseEntityDataLoader } from "./BaseEntityDataLoader";


@RefClass
@RegisterEntityLoader(EEntityType_Common_Enum.EEntityTypeItem)
export class ItemDataLoader extends BaseEntityDataLoader {

    private _originData: ItemVo = undefined;
    private _effectData: any = undefined;

    init(data: IEntityData) {
        super.init(data);
        if (this.uuid) {
            this._originData = BagModule.Ins.getItem(this.uuid);
        } else {
            this._originData = undefined
        }
        this._effectData = undefined;
    }

    get desc(): string {
        return this.config.desc;
    }

    get isOverlay(): boolean {
        return true;
    }

    get hasNum(): number {
        return BagModule.Ins.getItemNumByID(this.code);
    }

    get name(): string {
        return this.config.name;
    }

    get icon(): string {
        return ResPathUtils.getShuzhiPath(this.config.icon);
    }

    get color(): number {
        return this.config.color;
    }

    get expiredDt(): number {
        if (this._originData) {
            return this._originData.expiredDt
        } else {
            return 0;
        }
    }

    /**是否显示转换为碎片标签在奖励获得界面 */
    private _isChange: boolean = false;
    get isChange() {
        return this._isChange
    }
    set isChange(value) {
        this._isChange = value
    }

    get config(): ItemLO {
        let config = ItemLO.get(this.code);
        if (!config) {
            throw new Error("道具配置不存在 code: " + this.code)
        }
        return config;
    }

    get effectData(): any {
        if (!this._effectData) {
            this._effectData = JSON.parse(this.config.effect) || {}
        }
        return this._effectData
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

    showDetails(action: EntityActionType = EntityActionType.Detial_User, itemPosInfo?: cc.Vec4) {
        if (action == EntityActionType.Detial_User) {
            UIMgr.Ins.open(ItemDetailView, UILayerType.View, { data: this });
        } else {
            if (this.config.type == EPropType_Prop_Enum.EPropTypeSelectBox && this.config.useType == 1) {
                UIMgr.Ins.open(ItemSimpleDetailView_Box, UILayerType.View, { data: this, posInfo: itemPosInfo })
            }
            else {
                UIMgr.Ins.open(ItemSimpleDetailView, UILayerType.View, { data: this, posInfo: itemPosInfo })
            }
        }
    }

    canUsedTips(): string {
        let unlockInfo = UnlockMgr.Ins.checkPass(this.config.moduleId, false)
        return (!unlockInfo.allow && unlockInfo.ext.tips || "").replace(i18n("解锁"), i18n("可使用"))
    }

    getItemRenderData(type: BaseItemType): BaseItemRenderData {
        let data = new BaseItemRenderData();
        data.icon = this.icon;
        let color = this.color;
        if (type == BaseItemType.Normal) {
            data.frame = ITEM_COLOR_2_FRAME[this.color];
        } else {
            data.frame = ITEM_COLOR_2_FRAME_PLUS[color];
            data.name = this.name;
            data.nameColor = cc.color().fromHEX(COLOR_2_FONT_COLOR[color]);
            data.iconPos = cc.v2(0, 0);
        }
        data.num = this.num;
        return data;
    }

    showBuyView() {
        if (this.config.goodsId) {
            let shopCfg = ShopLO.get(this.config.goodsId);

            ShopModule.Ins.getShopInfo(shopCfg.type, () => {
                let info = ShopModule.Ins.curShopInfo;
                for (let i = 0; i < info.buyRecords.length; i++) {
                    let t = info.buyRecords[i];
                    if (t.id == this.config.goodsId) {
                        let buyNum = Math.max(1, this.num - this.hasNum);
                        UIMgr.Ins.open(ShopBuyNumView, UILayerType.View, {
                            shopConfig: shopCfg,
                            type: shopCfg.type,
                            buyNum: buyNum,
                            costs: shopCfg.costs.entites,
                            id: this.config.goodsId,
                            grid: t.grid,
                        });
                        return;
                    }

                }
            })
        }
    }
}