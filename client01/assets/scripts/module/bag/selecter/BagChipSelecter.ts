import { List } from "../../../extension/basecore/List";
import { EColorType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EPropType_Prop_Enum } from "../../../proxy/proto/PropProto";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { ItemDataLoader } from "../../common/entites/loader/ItemDataLoader";
import { BagModule } from "../BagModule";
import { BagItemData } from "../view/BagItem";
import { IBagSelecter, IBagBarStyle, IBagFilter, IBagFilterItem, IBagSorter } from "./IBagSelecter";


export class BagChipSelecter implements IBagSelecter {

constructor() {

    }

    desc: string = i18n("碎片");
    barSource: IBagBarStyle = {
        "up": "bag/ui/common_btn_suipian",
        "down": "bag/ui/common_btn_suipian",
    };
    sortScale: number = 0.8;
    filterConfig: IBagFilter = {
        data: [
            {
                "key": undefined,
                "icon": "ui/common/btn/common_btn_all",
                "chosenImg": "ui/common/btn/common_img_allxz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypeWhite,
                "icon": "ui/bag/beibao_btn_pinzhi_1",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypeGreen,
                "icon": "ui/bag/beibao_btn_pinzhi_2",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypeBlue,
                "icon": "ui/bag/beibao_btn_pinzhi_3",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypePurple,
                "icon": "ui/bag/beibao_btn_pinzhi_4",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypeOrange,
                "icon": "ui/bag/beibao_btn_pinzhi_5",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
            {
                "key": EColorType_Common_Enum.EColorTypeRed,
                "icon": "ui/bag/beibao_btn_pinzhi_6",
                "chosenImg": "ui/bag/beibao_img_pinzhixz"
            },
        ],
        "filterFunc": (filter: IBagFilterItem, data: IEntityDataLoader) => {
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
        let filter = [EPropType_Prop_Enum.EPropTypeChip,EPropType_Prop_Enum.EPropTypeVehicleChip]
        for (let i = 0; i < allItem.length; i++) {
            const item = allItem.get(i);
            if (filter.indexOf(item.config.type) >= 0) {
                ret.add(item);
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


                let ac = itemA.config
                let bc = itemB.config;


                if (bc.color != ac.color) return bc.color - ac.color
                return itemB.hasNum - itemB.hasNum



            }
        }
    ]

    public showUseBtn(data: BagItemData): boolean {
        return false;
    }
}