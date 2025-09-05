import { UIMgr } from "../../../core/manager/UIMgr";
import { List } from "../../../extension/basecore/List";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EColorType_Common_Enum, EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroArtifactDataLoader } from "../../common/entites/loader/HeroArtifactDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { HeroArtifactModule } from "../../hero_artifact/HeroArtifactModule";
import { ToyDetailView } from "../../hero_artifact/toySystem/ToyDetailView";
import { ToyItemData } from "../../hero_artifact/toySystem/ToyItemComp";
import { BagItemData } from "../view/BagItem";
import { IBagSelecter, IBagBarStyle, IBagFilter, IBagFilterItem, IBagSorter } from "./IBagSelecter";


export class BagArtifactSelecter implements IBagSelecter {

    constructor() {

    }
    sortScale: number = 0.8;
    desc: string = i18n("风物志");

    hasHankBook: boolean = true;
    barSource: IBagBarStyle = {
        "up": 'handBook/ui/ui/common_btn_wanju',
        "down": 'handBook/ui/ui/common_btn_wanju'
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
        let equips = HeroArtifactModule.Ins.artifactList//.filter((equip: HeroArtifact_GameDef_S2C) => {

        for (let i = 0; i < equips.length; i++) {
            let loader = EntityDataLoader.Ins.getDataLoader({
                type: EEntityType_Common_Enum.EEntityTypeHeroArtifact,
                code: equips.get(i).code,
                uuid: equips.get(i).uuid,
                num: equips.get(i).num,
            });
            ret.push(loader);
        }
        return ret

    };

    sorters: IBagSorter[] = [
        {
            data: "default",
            sortFunc: (itemB: BagItemData, itemA: BagItemData): number => {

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
                let toyDataLoaderA = itemA.info as HeroArtifactDataLoader
                let toyDataLoaderB = itemB.info as HeroArtifactDataLoader


                let configA = toyDataLoaderA.config
                let configB = toyDataLoaderB.config
                if (configA.color != configB.color) return configA.color - configB.color
                if (configA.sectionLevel != configB.sectionLevel) return configA.sectionLevel - configB.sectionLevel

            }
        }
    ]

    public onUseBtnClick(data: BagItemData): void {
        let itemLoader = data.info;
        if (itemLoader.type == EEntityType_Common_Enum.EEntityTypeHeroArtifact) {
            let artifact = HeroArtifactModule.Ins.getArtifact(itemLoader.uuid);
            let param: ToyItemData = {
                toyInfo: artifact,
                isShowUpStar: true,
            }
            UIMgr.Ins.open(ToyDetailView, UILayerType.View, param)
        }
    }
}