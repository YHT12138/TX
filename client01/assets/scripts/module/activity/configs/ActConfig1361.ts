import { NoticeMgr } from "../../notice/NoticeMgr"
import { NoticeType } from "../../notice/NoticeType"
import { RegisterActConfig } from "../RegisterActConfig"
import { ActView1361 } from "../view/dragonBoatFestival/ActView1361"
import { ActConfig361 } from "./ActConfig361"


@RegisterActConfig(1361)
export class ActConfig1361 extends ActConfig361 {
    code = 1361
    view = ActView1361

    setNoticeTree = (code: number) => {
        if (code == 1361) {
            NoticeMgr.Ins.setChildType(NoticeType.RESETENTRANCE, NoticeType.ALL_ACTIVITY[code])
            NoticeMgr.Ins.setChildType(NoticeType.DRAGONFESTIVAL, NoticeType.RESETENTRANCE)
        }
    }


}