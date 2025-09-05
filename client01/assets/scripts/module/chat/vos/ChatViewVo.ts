import { EChatChannelType_Chat_Enum } from "../../../proxy/proto/ChatProto";

export class ChatViewVo {
    // 聊天的类型
    channelType: EChatChannelType_Chat_Enum;
    // 是否需要缓存当前聊天类型
    isCacheCurChannelType: boolean;
}