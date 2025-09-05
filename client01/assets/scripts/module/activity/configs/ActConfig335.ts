/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-11 15:31:02
 * @LastEditors: yf
 * @LastEditTime: 2023-09-06 14:34:39
 */
import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";

@RegisterActConfig(EActivityType_Activity_Enum.GameCommunityTask)
export class ActConfig335 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.GameCommunityTask;
    view = undefined;

    moduleInfo = {
        isOpen: (code: EActivityType_Activity_Enum) => {
            return SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareEntrance, false) || SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareEntranceCopy, false)
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            NoticeMgr.Ins.updateNotice(NoticeType.COMMUNITY_WELFARE_TASK)
            NoticeMgr.Ins.updateNotice(NoticeType.COMMUNITY_WELFARE_SIGN)
        },
    }
}