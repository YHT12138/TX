import { UIMgr } from "../../../core/manager/UIMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { List } from "../../../extension/basecore/List";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EColorType_Common_Enum, EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SoulJadeProxy } from "../../../proxy/proxy/SoulJadeProxy";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroSoulJadeDataLoader } from "../../common/entites/loader/HeroSoulJadeDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { SoulJadeModule } from "../../soulJade/SoulJadeModule";
import { SoulJadeReSolveView, SoulJadeReSolveViewData } from "../../soulJade/views/SoulJadeReSolveView";
import { BagItemData } from "../view/BagItem";
import { IBagSelecter, IBagBarStyle, IBagFilter, IBagFilterItem, IBagSorter } from "./IBagSelecter";


export class BagSoulJadeSelecter implements IBagSelecter {

    constructor() {

    }
    sortScale: number = 0.8;
    desc: string = i18n("魂玉");

    hasHankBook: boolean = true;
    barSource: IBagBarStyle = {
        "up": 'handBook/ui/ui/common_btn_hunyu',
        "down": 'handBook/ui/ui/common_btn_hunyu'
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
        let a = SoulJadeModule.Ins.soulJadeList;
        a.forEach((value) => {
            let loader = EntityDataLoader.Ins.getDataLoader({
                type: EEntityType_Common_Enum.EEntityTypeSoulJade,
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


                let configA = (itemA.info as HeroSoulJadeDataLoader)
                let configB = (itemB.info as HeroSoulJadeDataLoader)
                if (configA.level != configB.level) {
                    return configA.level - configB.level
                }
                return configA.color - configB.color
            }
        }
    ]

    public onUseBtnClick(data: BagItemData): void {
        let itemLoader = data.info;

        if (itemLoader.type == EEntityType_Common_Enum.EEntityTypeSoulJade && (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SoulJade, true).allow)) {
            // 拆卸
            if (itemLoader?.originData?.heroUuid) {
                let putDOwnData = {
                    uuid: itemLoader.originData.uuid,
                    heroUuid: itemLoader.originData.heroUuid,
                    pos: itemLoader.originData.pos
                }
                SoulJadeProxy.Ins.PutDownSoulJadeRequest(putDOwnData, [])
                return
            }
            // 分解界面
            let resolveData: SoulJadeReSolveViewData = {
                itemInfo: itemLoader
            }
            UIMgr.Ins.open(SoulJadeReSolveView, UILayerType.View, resolveData);
        }
    }

    public showUseBtn(data: BagItemData): boolean {
        // 判断护身符是否可分解
        // let loader = data.info as HeroSoulJadeDataLoader;
        // if (!loader.originData.heroUuid) {
        //     if (loader.level == 6 && loader.config.special == 1) {
        //         return true;
        //     }
        //     return !!loader.config.chipReward;
        // }
        return true;
    }
}