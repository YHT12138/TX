import { ItemLO } from "../../../config/ItemLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { List } from "../../../extension/basecore/List";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EColorType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EPropType_Prop_Enum } from "../../../proxy/proto/PropProto";
import { ServerArenaProxy } from "../../../proxy/proxy/ServerArenaProxy";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { ItemDataLoader } from "../../common/entites/loader/ItemDataLoader";
import { ServerArenaModule } from "../../serverArena/ServerArenaModule";
import { BagItemUseData } from "../BagItemUseView";
import { BagModule } from "../BagModule";
import { BagNonselectableItemUsePanel } from "../BagNonselectableItemUsePanel";
import { BagItemData } from "../view/BagItem";
import { IBagSelecter, IBagBarStyle, IBagFilter, IBagFilterItem, IBagSorter } from "./IBagSelecter";


export class BagItemSelecter implements IBagSelecter {

    constructor() {

    }

    sortScale: number = 0.8;
    desc: string = i18n("材料");
    barSource: IBagBarStyle = {
        "up": "bag/ui/common_btn_cailiao",
        "down": "bag/ui/common_btn_cailiao",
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
        let exclude = [EPropType_Prop_Enum.EPropTypeChip,EPropType_Prop_Enum.EPropTypeVehicleChip, EPropType_Prop_Enum.EPropTypeChip2, EPropType_Prop_Enum.EPropTypeHeroSpirit] //排除
        for (let i = 0; i < allItem.length; i++) {
            const item = allItem.get(i);
            if (item.config.showInPropWarehouse != 0 && exclude.indexOf(item.config.type) < 0) {
                let config = ItemLO.get(item.code);
                if (config.useType != 1) {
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
                // // 藏宝图固定前置
                // if (infoA.entityType == EEntityType.EEntityTypeMap && (!infoB.entityType || infoB.entityType != EEntityType.EEntityTypeMap)) return -1
                // else if ((!infoA.entityType || infoA.entityType != EEntityType.EEntityTypeMap) && infoB.entityType == EEntityType.EEntityTypeMap) return 1
                // else if (infoA.entityType == EEntityType.EEntityTypeMap && infoB.entityType == EEntityType.EEntityTypeMap) return infoA.vo.code - infoB.vo.code

                let itemA = itemAS.info as ItemDataLoader
                let itemB = itemBS.info as ItemDataLoader


                let ac = itemA.config;
                let bc = itemB.config;

                // if (ac.type == EPropType_Prop_Enum.EPropTypeGem && bc.type != EPropType_Prop_Enum.EPropTypeGem) return -1
                // else if (ac.type != EPropType_Prop_Enum.EPropTypeGem && bc.type == EPropType_Prop_Enum.EPropTypeGem) return 1
                // else if (ac.type == EPropType_Prop_Enum.EPropTypeGem && bc.type == EPropType_Prop_Enum.EPropTypeGem) return itemA.hasNum - itemB.hasNum

                if (bc.color != ac.color) return bc.color - ac.color
                return itemB.hasNum - itemB.hasNum
            }
        }
    ]

    public showUseBtn(data: BagItemData): boolean {
        let itemLoader = data.info;
        let serverArenaChallengeLoader = ServerArenaModule.Ins.challengeCostLoader as ItemDataLoader;
        if (itemLoader.type == serverArenaChallengeLoader.type && itemLoader.code == serverArenaChallengeLoader.code) return true;
        return false;
    }

    public onUseBtnClick(data: BagItemData): void {
        let itemLoader = data.info;
        let serverArenaChallengeLoader = ServerArenaModule.Ins.challengeCostLoader as ItemDataLoader;
        if (itemLoader.type == serverArenaChallengeLoader.type && itemLoader.code == serverArenaChallengeLoader.code) {
            // 开服竞技场挑战道具，后端不让走通用道具使用接口
            if (!ServerArenaModule.Ins.inWar) {
                PopMgr.Ins.show(i18n('您未参与本期跨服竞技场，无法使用该道具'));
                return;
            }
            let param: BagItemUseData = {
                type: data.itemType,
                itemInfo: serverArenaChallengeLoader,
                customUseFunc: (num) => {
                    ServerArenaProxy.Ins.UseCountItemRequest({ num: num }, [num]);
                }
            };
            UIMgr.Ins.open(BagNonselectableItemUsePanel, UILayerType.View, param);
        }
    }
}