
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView3016 } from "../view/dragonBoatFestival/ActView3016";
import { ActConfig1016 } from "./ActConfig1016";

@RegisterActConfig(3016)
export class ActConfig3016 extends ActConfig1016 {
    code = 3016;
    view = ActView3016;

    setNoticeTree = (code: number) => {
		//端午节的
        if (code == 3016) {
            NoticeMgr.Ins.setChildType(NoticeType.DRAGONFESTIVAL, NoticeType.ALL_ACTIVITY[code])
        }
    }

}