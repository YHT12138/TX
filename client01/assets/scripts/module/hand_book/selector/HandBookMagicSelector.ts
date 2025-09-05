
import { HandBookItemData } from "../items/HandBookItemComp";
import { HandBookOriginalData, HandBook_Type, IHandBoolSelector } from "./IHandBoolSelector";
import { HandBookMainTypeBtnCompData } from "../HandBookMainTypeBtnComp";
import { MagicalModule } from "../../magical/MagicalModule";
import { NoticeType } from "../../notice/NoticeType";

export class HandBookMagicSelector implements IHandBoolSelector {
    desc: string = "宝物";


    handBookType: HandBook_Type = HandBook_Type.Magic

    btnData: HandBookMainTypeBtnCompData = {
        text: "宝物",
        bg: 'handBook/ui/ui/tj_img_anniuan',
        bg_choose: 'handBook/ui/ui/tj_img_anniuliang',
        icon: 'handBook/ui/ui/tj_icon_shenqi2',
        iconChoose: 'handBook/ui/ui/tj_icon_shenqi',
        handBookType: HandBook_Type.Magic,
        noticeType: NoticeType.handBookMagic
    };



    getAllInfo(): HandBookOriginalData[] {
        return MagicalModule.Ins.getMagicHandBookData()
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
