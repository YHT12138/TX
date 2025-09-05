import { MagicalLO } from "../../../config/MagicalLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { List } from "../../../extension/basecore/List";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EColorType_Common_Enum, EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { MagicalType_Magical_Enum } from "../../../proxy/proto/MagicalProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { MagicalModule } from "../../magical/MagicalModule";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../../magical/views/MagicalDetailPanel";
import { BagItemData } from "../view/BagItem";
import { IBagSelecter, IBagBarStyle, IBagFilter, IBagFilterItem, IBagSorter } from "./IBagSelecter";


export class BagMagicalSelecter implements IBagSelecter {

    constructor() {

    }
    sortScale: number = 0.8;
    desc: string = i18n("武器");
    barSource: IBagBarStyle = {
        "up": 'handBook/ui/ui/common_btn_shenqi',
        "down": 'handBook/ui/ui/common_btn_shenqi'
    };
    filterConfig: IBagFilter = {
        data: [
            {
                "key": undefined,
                "icon": "ui/common/btn/common_btn_all",
                "chosenImg": "ui/common/btn/common_img_allxz"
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
            },
            {
                "key": EColorType_Common_Enum.EColorTypeLegend,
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
        MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, magical) => {
            let loader = EntityDataLoader.Ins.getDataLoader({
                type: EEntityType_Common_Enum.EEntityTypeMagical,
                code: magical.code,
                uuid: magical.uuid,
                num: magical.num,
            });
            ret.push(loader);
        })
        return ret
    };

    sorters: IBagSorter[] = [
        {
            data: "default",
            sortFunc: (itemA: BagItemData, itemB: BagItemData): number => {

                let magicalInfoA = MagicalModule.Ins.getMagical(itemA.info.uuid);
                let magicalInfoB = MagicalModule.Ins.getMagical(itemB.info.uuid);

                if (!magicalInfoA.heroUuid != !magicalInfoB.heroUuid) {
                    if (!!magicalInfoA.heroUuid) {
                        return -1;
                    } else {
                        return 1;
                    }
                }
                let aAwakeLevel = magicalInfoA.extremeLevel ?? 0;
                let bAwakeLevel = magicalInfoB.extremeLevel ?? 0;
                if (aAwakeLevel != bAwakeLevel) {
                    return bAwakeLevel - aAwakeLevel;
                }
                if (itemA.info.color != itemB.info.color) return itemB.info.color - itemA.info.color;
                if (magicalInfoA.starLevel != magicalInfoB.starLevel) return magicalInfoB.starLevel - magicalInfoA.starLevel;
                if (magicalInfoA.level != magicalInfoB.level) return magicalInfoB.level - magicalInfoA.level;
                return itemA.info.code - itemB.info.code;
            }
        }
    ]

    public showUseBtn(data: BagItemData): boolean {
        let cfg = MagicalLO.get(data.info.code);
        return cfg.type == MagicalType_Magical_Enum.Normal;
    };

    public onUseBtnClick(data: BagItemData): void {
        let itemLoader = data.info;

        if (itemLoader.type == EEntityType_Common_Enum.EEntityTypeMagical) {
            let cfg = MagicalLO.get(itemLoader.code);
            if (cfg.type == MagicalType_Magical_Enum.Normal) {
                let magical = MagicalModule.Ins.getMagical(itemLoader.uuid);
                let param: IMagicalDetailPanelData = {
                    myMagicalUuid: magical.uuid,
                    showGoWearBtn: true
                }
                UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
            }
        }
    }
}