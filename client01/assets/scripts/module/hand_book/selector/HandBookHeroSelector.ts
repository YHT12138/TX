

import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroProfessionType_Hero_Enum, HeroRaceType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { HeroModule } from "../../hero/HeroModule";
import { NoticeType } from "../../notice/NoticeType";
import { HandBookMainTypeBtnCompData } from "../HandBookMainTypeBtnComp";
import { HandBookItemData } from "../items/HandBookItemComp";
import { IFilterConfData, IHandBoolSelector, HandBookOriginalData, HandBook_Type } from "./IHandBoolSelector";



export class HandbookHeroSelector implements IHandBoolSelector {
	desc: string = "英雄";


	handBookType: HandBook_Type = HandBook_Type.Hero;

	btnData: HandBookMainTypeBtnCompData = {
		text: "英雄",
		bg: 'handBook/ui/ui/tj_img_anniuan',
		bg_choose: 'handBook/ui/ui/tj_img_anniuliang',
		icon: 'handBook/ui/ui/tj_icon_chongwu2',
		iconChoose: 'handBook/ui/ui/tj_icon_chongwu',
		handBookType: HandBook_Type.Hero,
		noticeType: NoticeType.handBookHero


	};




	getAllInfo(): HandBookOriginalData[] {
		return HeroModule.Ins.getHandBookAllConfig()
	}




	// 筛选器配置
	get filterConfig(): { data: IFilterConfData[], filterFunc: (filterData: IFilterConfData, data: any) => boolean } {
		let ret = {
			data: [
				{
					profession: HeroProfessionType_Hero_Enum.Warrior,
					icon: 'handBook/ui/ui/common_btn_zhanshi',

					name: i18n('战士'),


				},
				{
					profession: HeroProfessionType_Hero_Enum.Enchanter,
					icon: 'handBook/ui/ui/common_btn_tanke',

					name: i18n('坦克'),


				},
				{
					profession: HeroProfessionType_Hero_Enum.Assassinator,
					icon: 'handBook/ui/ui/common_btn_cike',

					name: i18n('刺客'),


				},
				{
					profession: HeroProfessionType_Hero_Enum.Pastor,
					icon: 'handBook/ui/ui/common_btn_fashi',

					name: i18n('法师'),


				},
				{
					profession: HeroProfessionType_Hero_Enum.Assistor,
					icon: 'handBook/ui/ui/common_btn_fuzhu',

					name: i18n('辅助'),


				},
				{
					profession: HeroProfessionType_Hero_Enum.Shooter,
					icon: 'handBook/ui/ui/common_btn_sheshou',

					name: i18n('射手'),


				},
			],


			filterFunc: (filter: IFilterConfData, data: HandBookOriginalData) => {
				if (filter) {
					return filter.profession == data.profession;
				} else {
					return true;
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
