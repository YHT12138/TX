import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { ConfigMgr } from "../../../core/manager/ConfigMgr";
import { EColorType_Common_Enum, EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifactModule } from "../../hero_artifact/HeroArtifactModule";
import { HeroArtifactUtils } from "../../hero_artifact/HeroArtifactUtils";
import { NoticeType } from "../../notice/NoticeType";
import { HandBookMainTypeBtnCompData } from "../HandBookMainTypeBtnComp";
import { HandBookItemData } from "../items/HandBookItemComp";
import { HandBookOriginalData, HandBook_Type, IHandBoolSelector } from "./IHandBoolSelector";

export class HandBookArtifactSelector implements IHandBoolSelector {
	desc: string = "神兵";

	handBookType: HandBook_Type = HandBook_Type.Toy;

	btnData: HandBookMainTypeBtnCompData = {
		text: "神兵",
		bg: 'handBook/ui/ui/tj_img_anniuan',
		bg_choose: 'handBook/ui/ui/tj_img_anniuliang',
		icon: 'handBook/ui/ui/tj_icon_wanju2',
		iconChoose: 'handBook/ui/ui/tj_icon_wanju',
		handBookType: HandBook_Type.Toy,
		noticeType: NoticeType.handBookArtifact
	};




	getAllInfo(): HandBookOriginalData[] {
		return HeroArtifactModule.Ins.heroArtifactBookConfig;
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
