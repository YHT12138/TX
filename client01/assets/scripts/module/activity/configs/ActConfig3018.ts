

import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView3018 } from "../view/dragonBoatFestival/ActView3018";

import { ActConfig18 } from "./ActConfig18";


@RegisterActConfig(3018)
export class ActConfig3018 extends ActConfig18 {
    code = 3018
    view = ActView3018

    setNoticeTree = (code: number) => {
        if (code == 3018) {
            NoticeMgr.Ins.setChildType(NoticeType.DRAGONFESTIVAL, NoticeType.ALL_ACTIVITY[code])
        }
    }


}