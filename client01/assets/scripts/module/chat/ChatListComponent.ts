import { BaseComponent } from "../../extension/components/BaseComponent";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { BroadcastLO } from "../../config/BroadcastLO";
import { ConstLO } from "../../config/ConstLO";
import { CHAT_CHANNEL } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { IChosenItemDataInfo } from "../../core/view/interfaces/IChosenItemDataInfo";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { EChatChannelType_Chat_Enum, EChatSendCheckType_Chat_Enum, GetChatList_Chat_C2S } from "../../proxy/proto/ChatProto";
import { ChatProxy } from "../../proxy/proxy/ChatProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { FriendModule } from "../friend/FriendModule";
import { PlayerModule } from "../player/PlayerModule";
import { ChatDataComponent } from "./ChatDataComponent";
import { ChatItemType } from "./ChatMainPanel";
import { ChatDataInfo, ChatModule } from "./ChatModule";
import { ChatModuleEventType } from "./types/ChatModuleEventType";

const { ccclass, property } = cc._decorator;

@ccclass
export class ChatListComponent extends BaseComponent {
    @property(cc.Node)
    public gp_msg: cc.Node = undefined;
    @property(cc.ScrollView)
    public sl_msg: cc.ScrollView = undefined;

    @property(cc.Node)
    public gp_other: cc.Node = undefined;
    @property(cc.Node)
    public gp_self: cc.Node = undefined;
    @property(cc.Node)
    public gp_system: cc.Node = undefined;

    @property(CommonButtonComponent)
    public btn_emoji: CommonButtonComponent = undefined;
    @property(ScrollerListComponent)
    public sl_emoji: ScrollerListComponent<IChosenItemDataInfo> = undefined;
    @property(GameButton)
    public img_emoji_bg: GameButton = undefined
    @property(cc.EditBox)
    public editBox_input: cc.EditBox = undefined;
    @property(CommonButtonComponent)
    public btn_send: CommonButtonComponent = undefined;

    public deleteWidth: number = 0;

    private otherPlayerItem: cc.Node
    private selfItem: cc.Node
    private systemItem: cc.Node
    private otherPlayerItemCache: cc.Node[] = []
    private selfItemCache: cc.Node[] = []
    private systemItemCache: cc.Node[] = []

    private _channel: EChatChannelType_Chat_Enum = CHAT_CHANNEL.EChatChannelTypeWorld
    private forceBottom = -1

    onLoad() {
        if (!this.otherPlayerItem) {
            //onEnable 在 onLoad之前
            this.otherPlayerItem = cc.instantiate(this.gp_other)
            this.gp_other.removeFromParent()

            this.selfItem = cc.instantiate(this.gp_self)
            this.gp_self.removeFromParent()

            this.systemItem = cc.instantiate(this.gp_system)
            this.gp_system.removeFromParent()
        }
        this.deleteWidth = 700 - this.node.width
    }

    start() {
        this.updateMsgs(this._channel)
    }

    onEnable() {
        this.initEmojiList()
        this.gp_msg.height = 0
        this.forceBottom = -1

        ChatModule.Ins.addListener(ChatModuleEventType.NewMsg, this.onNewMsgReceive, this)
        ChatModule.Ins.addListener(ChatModuleEventType.UpdateMessageList, this.onMsgListUpdate, this)

        this.btn_send && this.btn_send.addListener(BtnEventType.OnTouchTap, this.onSendBtnTap, this)
        this.btn_emoji && this.btn_emoji.addListener(BtnEventType.OnTouchTap, this.onEmojiBtnTap, this)
        this.img_emoji_bg && this.img_emoji_bg.addListener(BtnEventType.OnTouchTap, this.onEmojiBtnTap, this)

        this.sl_emoji && this.sl_emoji.addItemTouchEvent(this.onEmojiTap, this)

        this.gp_msg.on(cc.Node.EventType.SIZE_CHANGED, this.onContentSizeChange, this)

        if (this.otherPlayerItem) {
            //初始化完毕 可以刷新
            this.updateMsgs(this._channel)
        }
    }

    onDisable() {
        this.recycleItems()
        this.gp_msg.height = 0

        ChatModule.Ins.removeListener(ChatModuleEventType.NewMsg, this.onNewMsgReceive, this)
        ChatModule.Ins.removeListener(ChatModuleEventType.UpdateMessageList, this.onMsgListUpdate, this)

        this.btn_send && this.btn_send.removeListener(BtnEventType.OnTouchTap, this.onSendBtnTap, this)
        this.btn_emoji && this.btn_emoji.removeListener(BtnEventType.OnTouchTap, this.onEmojiBtnTap, this)
        this.img_emoji_bg && this.img_emoji_bg.removeListener(BtnEventType.OnTouchTap, this.onEmojiBtnTap, this)

        this.sl_emoji && (this.sl_emoji.dataProvider = [])
        this.sl_emoji && this.sl_emoji.removeItemTouchEvent(this.onEmojiTap, this)

        this.gp_msg.off(cc.Node.EventType.SIZE_CHANGED, this.onContentSizeChange, this)
    }

    @property({ type: CHAT_CHANNEL, tooltip: "聊天频道", visible: true })
    set channel(channel: EChatChannelType_Chat_Enum) {
        this._channel = channel
        this.updateMsgs(this._channel)
    }
    get channel() {
        return this._channel
    }

    private onMsgListUpdate(source: any, data: any[]) {
        let c2sInfo: GetChatList_Chat_C2S = data[0];
        if (c2sInfo?.channelType == this._channel) {
            let list = ChatModule.Ins.getDataProvider(this._channel, 0)
            if (list.length > 0)
                this.updateMsgs(this._channel)
        }
    }

    private updateMsgs(channel: number) {
        this.sl_msg.scrollToTop()
        this.recycleItems()
        //不支持私聊
        let originList = ChatModule.Ins.GetMessageList(channel)
        let list = ChatModule.Ins.getDataProvider(channel, 0)
        this.forceBottom = 1
        if (originList.length == 0) {
            let c2s = { channelType: channel, msgId: 0 }
            ChatProxy.Ins.GetChatListRequest(c2s, [c2s])
        } else {
            list.forEach(e => {
                this.addOneMsg(e)
            })
        }
    }

    private recycleItems() {
        let children = this.gp_msg.children
        children.forEach(e => {
            let component = e.getComponent(ChatDataComponent)
            let type = component && component.data.type
            switch (type) {
                case ChatItemType.Other:
                    this.otherPlayerItemCache.push(e)
                    break
                case ChatItemType.Self:
                    this.selfItemCache.push(e)
                    break
                case ChatItemType.System:
                    this.systemItemCache.push(e)
                    break
            }
        })
        this.gp_msg.removeAllChildren()
    }

    public onNewMsgReceive(chatmodule: ChatModule, newMsg: ChatDataInfo[]) {
        if (newMsg && newMsg[0].info.channelType == this._channel) {
            let offect = this.sl_msg.getScrollOffset()
            if (offect.y != 0) {
                let height = this.gp_msg.height
                let min = height - this.sl_msg.node.height - 10
                let max = height - this.sl_msg.node.height + 10
                //如果在之前的最后一项的底端附近 则滚到底
                if (offect.y >= min && offect.y <= max) {
                    this.forceBottom = 1
                }
            }
            let maxMsgShow = parseInt(ConstLO.get("SystemMessageShowMax")?.constValue || "1")
            if (this.gp_msg.children.length > maxMsgShow - 1) {
                let item = this.gp_msg.children[0]
                item.removeFromParent()
                let component = item.getComponent(ChatDataComponent)
                let type = component && component.data.type
                switch (type) {
                    case ChatItemType.Other:
                        this.otherPlayerItemCache.push(item)
                        break
                    case ChatItemType.Self:
                        this.selfItemCache.push(item)
                        break
                    case ChatItemType.System:
                        this.systemItemCache.push(item)
                        break
                }
            }
            this.addOneMsg(newMsg[0])
        }
    }


    private addOneMsg(data: ChatDataInfo) {
        let type = 0
        if (data.info.channelType == EChatChannelType_Chat_Enum.EChatChannelTypeSystem) {
            type = ChatItemType.System
        } else if (data.info.fromPlayer) {
            if (data.info.fromPlayer.playerId == PlayerModule.Ins.playerInfo.playerId) {
                type = ChatItemType.Self
            } else {
                type = ChatItemType.Other
            }
        }
        let node = this.getOneItem(type)
        data.type = type
        let component = node.getComponent(ChatDataComponent)
        component.deleteWidth = this.deleteWidth
        component.data = data
        this.gp_msg.addChild(node)
    }

    private getOneItem(type: ChatItemType) {
        switch (type) {
            case ChatItemType.Other: {
                if (this.otherPlayerItemCache.length > 0) {
                    return this.otherPlayerItemCache.pop()
                } else {
                    let node = cc.instantiate(this.otherPlayerItem)
                    return node
                }
            }
            case ChatItemType.Self: {
                if (this.selfItemCache.length > 0) {
                    return this.selfItemCache.pop()
                } else {
                    let node = cc.instantiate(this.selfItem)
                    return node
                }
            }
            case ChatItemType.System: {
                if (this.systemItemCache.length > 0) {
                    return this.systemItemCache.pop()
                } else {
                    let node = cc.instantiate(this.systemItem)
                    return node
                }
            }
        }
    }


    onSendBtnTap() {
        if (!this.editBox_input) return
        let text = this.editBox_input.string
        if (!text) {
            PopMgr.Ins.show(i18n("请输入内容"))
            return
        }
        this.editBox_input.string = ""
        ChatProxy.Ins.SendMessageRequest({
            channelType: this._channel,
            // playerId: this.curPrivateId || 0,
            playerId: 0,
            content: text,
            checkType: EChatSendCheckType_Chat_Enum.LevelAndLength
        }, [])
    }

    sendMsg(msg: string) {
        ChatProxy.Ins.SendMessageRequest({
            channelType: this._channel,
            // playerId: this.curPrivateId || 0,
            playerId: 0,
            content: msg,
            checkType: EChatSendCheckType_Chat_Enum.LevelAndLength
        }, [])
    }

    private onContentSizeChange() {
        this.sl_msg.stopAutoScroll()
        if (this.forceBottom > 0) {
            this.forceBottom--
        }
        if (this.forceBottom == 0) {
            let height = this.gp_msg.height
            let offect = height - this.sl_msg.node.height
            if (offect > 0) {
                this.sl_msg.scheduleOnce(this.sl_msg.scrollToBottom.bind(this.sl_msg))
                // this._sl_msg.scrollToOffset(new Vec2(0, offect))
            }
            this.forceBottom--
        }
    }
    /*********表情相关 */
    initEmojiList() {
        if (!this.sl_emoji) return
        let arr = []
        for (let index = 1; index <= 100; index++) {
            let element = `${index}`
            if (index < 10) {
                element = "0" + element
            }
            if (index < 100) {
                element = "0" + element
            }
            arr.push({
                vo: { "text": element },
                "iconSource": `ui/chat/Emoji/Emoji.static_${element}`,
                chosen: false,
            })
        }
        this.sl_emoji.dataProvider = arr
    }

    onEmojiBtnTap() {
        this.img_emoji_bg.node.active = !this.img_emoji_bg.node.active
        this.sl_emoji.node.active = !this.sl_emoji.node.active
        if (this.sl_emoji.node.active)
            this.initEmojiList()
    }

    onEmojiTap(args: any, index: number, data: any) {
        let vo = data?.vo
        if (this.editBox_input) {
            this.editBox_input.string += `/${vo.text}`
        }
    }

}
