import { NoticeMgr } from "../../notice/NoticeMgr"
import { NoticeType } from "../../notice/NoticeType"
import { RegisterActConfig } from "../RegisterActConfig"
import { ActView3338 } from "../view/dragonBoatFestival/ActView3338"
import { ActConfig338 } from "./ActConfig338"


@RegisterActConfig(3338)
export class ActConfig3338 extends ActConfig338 {
    code = 3338
    view = ActView3338

    setNoticeTree = (code: number) => {
        if (code == 3338) {
            NoticeMgr.Ins.setChildType(NoticeType.RESETENTRANCE, NoticeType.ALL_ACTIVITY[code])
            NoticeMgr.Ins.setChildType(NoticeType.DRAGONFESTIVAL, NoticeType.RESETENTRANCE)
        }
    }


}