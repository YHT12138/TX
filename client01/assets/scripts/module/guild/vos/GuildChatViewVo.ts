import { EChatChannelType_Chat_Enum } from "../../../proxy/proto/ChatProto";
import { NoticeParams } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";

export class GuildChatViewVo {
    // 聊天的类型
    channel: EChatChannelType_Chat_Enum;
    // 是否需要右上角显示红点
    isNeedRp: boolean;
    // 红点类型
    noticeType?: number;
    // 红点配置
    noticeParams?: NoticeParams;
    // 是否需要缓存当前聊天类型
    isCacheCurChannelType: boolean;
}