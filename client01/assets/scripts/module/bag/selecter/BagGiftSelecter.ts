import { ConstLO } from "../../../config/ConstLO";
import { ItemLO } from "../../../config/ItemLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { List } from "../../../extension/basecore/List";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EColorType_Common_Enum, EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EItemUseType_Prop_Enum, EPropType_Prop_Enum } from "../../../proxy/proto/PropProto";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { ItemDataLoader } from "../../common/entites/loader/ItemDataLoader";
import { MagicalModule } from "../../magical/MagicalModule";
import { MagicAwakeView } from "../../magical/views/MagicAwakeView";
import { BagItemUseData, BagItemUseView } from "../BagItemUseView";
import { BagModule } from "../BagModule";
import { BagNonselectableItemUsePanel } from "../BagNonselectableItemUsePanel";
import { BagItemData } from "../view/BagItem";
import { ItemBeItemView } from "../view/ItemBeItemView";
import { IBagSelecter, IBagBarStyle, IBagFilter, IBagFilterItem, IBagSorter } from "./IBagSelecter";


export class BagGiftSelecter implements IBagSelecter {

    constructor() {

    }

    sortScale: number = 0.8;
    desc: string = i18n("礼包");
    barSource: IBagBarStyle = {
        "up": "bag/ui/common_btn_libao",
        "down": "bag/ui/common_btn_libao",
    };
    filterConfig: IBagFilter = {
        data: [
            {
                "key": undefined,
                "icon": "ui/common/btn/common_btn_all",
                "chosenImg": "ui/common/btn/common_img_allxz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypeWhite,
                "icon": "ui/bag/beibao_btn_pinzhi_0",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypeGreen,
                "icon": "ui/bag/beibao_btn_pinzhi_1",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypeBlue,
                "icon": "ui/bag/beibao_btn_pinzhi_2",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypePurple,
                "icon": "ui/bag/beibao_btn_pinzhi_3",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypeOrange,
                "icon": "ui/bag/beibao_btn_pinzhi_4",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypeRed,
                "icon": "ui/bag/beibao_btn_pinzhi_5",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            }
        ],
        "filterFunc": (filter: IBagFilterItem, data: ItemDataLoader) => {
            if (filter) {
                return (filter.key == undefined || filter.key == data.color)
            } else {
                return true
            }
        },
    }

    getAllInfo() {
        let ret = new List<IEntityDataLoader>();
        let allItem = BagModule.Ins.allItems;
        let exclude = [EPropType_Prop_Enum.EPropTypeChip, EPropType_Prop_Enum.EPropTypeHeroSpirit] //排除
        let filter = [EPropType_Prop_Enum.EPropTypeChip2]
        for (let i = 0; i < allItem.length; i++) {
            const item = allItem.get(i);
            if (item.config.showInPropWarehouse != 0 && exclude.indexOf(item.config.type) < 0) {
                let config = ItemLO.get(item.code);
                if (config.useType == 1 || filter.indexOf(item.config.type) >= 0) {
                    ret.add(item);
                }
            }
        }

        return ret
    };

    sorters: IBagSorter[] = [
        {
            data: "default",
            sortFunc: (itemAS, itemBS): number => {


                let itemA = itemAS.info as ItemDataLoader
                let itemB = itemBS.info as ItemDataLoader


                let ac = itemA.config;
                let bc = itemB.config;



                if (bc.color != ac.color) return bc.color - ac.color
                return itemB.hasNum - itemB.hasNum
            }
        }
    ]

    public showUseBtn(data: BagItemData): boolean {
        let itemLoader = data.info;
        /** 针对改造石碎片合成 */
        if ((itemLoader as ItemDataLoader)?.config?.type == EPropType_Prop_Enum.EPropTypeChip2) {
            let requestNum = (itemLoader as ItemDataLoader).effectData?.compoundNum || 1;
            return itemLoader.hasNum >= requestNum ? true : false;
        }
        return true;
    }

    public onUseBtnClick(data: BagItemData): void {
        let itemLoader = data.info;

        if (itemLoader.type == EEntityType_Common_Enum.EEntityTypeItem) {
            let needLoader = itemLoader as ItemDataLoader
            let itemCfg = needLoader.config;

            if (itemCfg.type == EPropType_Prop_Enum.EPropTypeMagicalExchange || itemCfg.type == EPropType_Prop_Enum.EPropTypeRuneExchange) {
                UIMgr.Ins.open(ItemBeItemView, UILayerType.View, needLoader)
                return
            }

            if (itemCfg.type == EPropType_Prop_Enum.EPropTypeMagicalExtreme) {
                UIMgr.Ins.open(MagicAwakeView, UILayerType.View);
                return;
            }


            let param: BagItemUseData = {
                type: data.itemType,
                itemInfo: needLoader
            };
            if (needLoader.config.effect) {
                let a = JSON.parse(needLoader.config.effect)
                if (a && a[0] && a[0][0] && a[0][0] == EEntityType_Common_Enum.EEntityTypeMagical) {
                    let AllNum = ConstLO.get('PetBagMaxSize').constValue
                    let curNum = MagicalModule.Ins.uuid2MagicalMap.length
                    let haveNum = Number(AllNum) - curNum
                    let maxMax = null
                    if (needLoader.hasNum > haveNum)
                        maxMax = haveNum < 0 ? 0 : haveNum

                    param.maxNum = maxMax
                }
            }

            // 可选和不可选分界面显示
            if (itemCfg.useType == EItemUseType_Prop_Enum.Direct && itemCfg.type == EPropType_Prop_Enum.EPropTypeSelectBox) {
                UIMgr.Ins.open(BagItemUseView, UILayerType.View, param);
            } else {
                UIMgr.Ins.open(BagNonselectableItemUsePanel, UILayerType.View, param);
            }
        }
    }
}