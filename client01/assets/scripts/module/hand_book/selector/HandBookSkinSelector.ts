
import { HandBookItemData } from "../items/HandBookItemComp";
import { HandBookOriginalData, HandBook_Type, IHandBoolSelector, IFilterConfData } from "./IHandBoolSelector";
import { HandBookMainTypeBtnCompData } from "../HandBookMainTypeBtnComp";
import { HeroDermaModule } from "../../hero_derma/HeroDermaModule";
import { NoticeType } from "../../notice/NoticeType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SummonerSkinModule } from "../../summoner/SummonerSkinModule";

export class HandBookSkinSelector implements IHandBoolSelector {
    desc: string = "皮肤";


    handBookType: HandBook_Type = HandBook_Type.Skin;

    btnData: HandBookMainTypeBtnCompData = {
        text: "皮肤",
        bg: 'handBook/ui/ui/tj_img_anniuan',
        bg_choose: 'handBook/ui/ui/tj_img_anniuliang',
        icon: 'handBook/ui/ui/tj_icon_pifu2',
        iconChoose: 'handBook/ui/ui/tj_icon_pifu',
        handBookType: HandBook_Type.Skin,
        noticeType: NoticeType.handBookSkin
    };




    getAllInfo(): HandBookOriginalData[] {
        let heroSkin = HeroDermaModule.Ins.getHandBookAllConfig()
        let summonerSkin = SummonerSkinModule.Ins.getHandBookConfig();
        let a = heroSkin.concat(summonerSkin)
        return a
    };


    // 筛选器配置
    get filterConfig(): { data: IFilterConfData[], filterFunc: (filterData: IFilterConfData, data: any) => boolean } {
        let ret = {
            data: [
                {
                    icon: 'handBook/ui/ui/common_btn_chongwu',
                    name: i18n('英雄皮肤'),
                    type: EEntityType_Common_Enum.EEntityTypeDerma
                },
                {
                    icon: 'handBook/ui/ui/common_btn_zhuren',
                    name: i18n('主角皮肤'),
                    type: EEntityType_Common_Enum.EEntityTypeSummonerDerma
                },
            ],


            filterFunc: (filter: IFilterConfData, data: HandBookOriginalData) => {
                if (filter) {
                    return filter.type == data.type;
                }
            }
        }

        return ret;
    };




    sortConfig = {
        defaultSortFunc: (a: HandBookItemData, b: HandBookItemData): number => {
            if (a.handBookState != b.handBookState) {
                return a.handBookState - b.handBookState
            }
            return b.color - a.color
        },
    };

}
