import { UIMgr } from "../../../core/manager/UIMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { List } from "../../../extension/basecore/List";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EColorType_Common_Enum, EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { RuneProxy } from "../../../proxy/proxy/RuneProxy";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroRuneDataLoader } from "../../common/entites/loader/HeroRuneDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { RuneModule } from "../../rune/RuneModule";
import { RuneReSolveView, RuneReSolveViewData } from "../../rune/RuneReSolveView";
import { BagItemData } from "../view/BagItem";
import { IBagSelecter, IBagBarStyle, IBagFilter, IBagFilterItem, IBagSorter } from "./IBagSelecter";


export class BagRuneSelecter implements IBagSelecter {

    constructor() {

    }
    sortScale: number = 0.8;
    desc: string = i18n("护身符");

    hasHankBook: boolean = true;
    barSource: IBagBarStyle = {
        "up": 'handBook/ui/ui/common_btn_fuwen',
        "down": 'handBook/ui/ui/common_btn_fuwen'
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
        let a = RuneModule.Ins.runeList;
        a.forEach((value) => {
            let loader = EntityDataLoader.Ins.getDataLoader({
                type: EEntityType_Common_Enum.EEntityTypeRune,
                code: value.code,
                uuid: value.uuid,
                num: value.num,
            });
            ret.push(loader)

        })
        return ret
    };

    sorters: IBagSorter[] = [
        {
            data: "default",
            sortFunc: (itemB, itemA): number => {

                let originDataA = itemA.info.originData.heroUuid
                let originDataB = itemB.info.originData.heroUuid

                if ((originDataA && !originDataB) || (originDataB && !originDataA)) {
                    if (originDataA) {
                        return 1
                    }
                    if (originDataB) {
                        return -1

                    }

                }


                let configA = (itemA.info as HeroRuneDataLoader).config
                let configB = (itemB.info as HeroRuneDataLoader).config
                if (configA.level != configB.level) {
                    return configA.level - configB.level
                }
                return configA.type - configB.type
            }
        }
    ]

    public onUseBtnClick(data: BagItemData): void {
        let itemLoader = data.info;

        if (itemLoader.type == EEntityType_Common_Enum.EEntityTypeRune && (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Rune, true).allow)) {
            let resolveData: RuneReSolveViewData = {
                itemInfo: itemLoader
            }
            if (itemLoader?.originData?.heroUuid) {
                let putDOwnData = {
                    uuid: itemLoader.originData.uuid,
                    heroUuid: itemLoader.originData.heroUuid,
                    pos: itemLoader.originData.pos
                }
                RuneProxy.Ins.PutDownRuneRequest(putDOwnData, [])
                return
            }

            UIMgr.Ins.open(RuneReSolveView, UILayerType.View, resolveData);
        }
    }

    public showUseBtn(data: BagItemData): boolean {
        // 判断护身符是否可分解
        let loader = data.info as HeroRuneDataLoader;
        if (!loader.originData.heroUuid) {
            if (loader.config.level == 6 && loader.config.special == 1) {
                return true;
            }

            return !!loader.config.chipReward;
        }
        return true;
    }
}