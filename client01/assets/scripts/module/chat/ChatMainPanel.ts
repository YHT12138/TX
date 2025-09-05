import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { ChatDataInfo, ChatModule } from "./ChatModule";
import { ChatModuleEventType } from "./types/ChatModuleEventType";
import { TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ChannelToText } from "../../core/constant/ClientEnum";
import { PlayerModule } from "../player/PlayerModule";
import { BroadcastLO } from "../../config/BroadcastLO";
import { FriendModule } from "../friend/FriendModule";
import { ConstLO } from "../../config/ConstLO";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ChatProxy } from "../../proxy/proxy/ChatProxy";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { ChatDataComponent } from "./ChatDataComponent";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { IChosenItemDataInfo } from "../../core/view/interfaces/IChosenItemDataInfo";
import { GameButton } from "../../extension/game/GameButton";
import { EChatChannelType_Chat_Enum, EChatSendCheckType_Chat_Enum } from "../../proxy/proto/ChatProto";
import { TimerManager } from "../../core/manager/TimerManager";
import { GameMgr } from "../../core/manager/GameMgr";

export const enum ChatItemType {
    Other = 1,
    Self = 2,
    System = 3,
    Time = 4,
}

@RefClass
export class ChatMainPanel extends BasePanel {
    private _tabBar: TabBarComponent;
    private _btn_emoji: CommonButtonComponent;
    private _editBox_input: cc.EditBox;
    private _btn_send: CommonButtonComponent;
    private _sl_msg: cc.ScrollView;
    private _gp_msg: cc.Node;
    private _gp_other: ChatDataComponent;
    private _gp_self: ChatDataComponent;
    private _gp_system: ChatDataComponent;
    private _gp_time: ChatDataComponent;
    private _img_emoji_bg: GameButton;
    private _sl_emoji: ScrollerListComponent<IChosenItemDataInfo>;
    private _btn_close: CommonButtonComponent;

    private _gp_private: cc.Node;
    private _list_privateTalkHeads: ScrollerListComponent<{
        chosen: Boolean,
        vo: { baseInfo: any, playerId: number },
        choseSource: string
    }>;
    private _lb_curPrivatePeople: cc.Label;
    private _btn_removePrivate: CommonButtonComponent;

    private otherPlayerItem: cc.Node
    private selfItem: cc.Node
    private systemItem: cc.Node
    private timeItem: cc.Node
    private otherPlayerItemCache: cc.Node[] = []
    private selfItemCache: cc.Node[] = []
    private systemItemCache: cc.Node[] = []
    private timeItemCache: cc.Node[] = []

    private curChannel = 0
    private curPrivateId = 0

    private forceBottom = -1
    public constructor() {
        super()
        this.skinName = `chat/chatMainPanel`
    }

    public init(root: cc.Node) {
        super.init(root);
        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._btn_emoji = this.ResBase.getComponent("btn_emoji", CommonButtonComponent);
        this._editBox_input = this.ResBase.getComponent("editBox_input", cc.EditBox);
        this._btn_send = this.ResBase.getComponent("btn_send", CommonButtonComponent);
        this._sl_msg = this.ResBase.getComponent("sl_msg", cc.ScrollView);
        this._gp_msg = this.ResBase.getNode("gp_msg");
        this._gp_other = this.ResBase.getComponent("gp_other", ChatDataComponent);
        this._gp_self = this.ResBase.getComponent("gp_self", ChatDataComponent);
        this._gp_system = this.ResBase.getComponent("gp_system", ChatDataComponent);
        this._gp_time = this.ResBase.getComponent("gp_time", ChatDataComponent);
        this._img_emoji_bg = this.ResBase.getComponent("img_emoji_bg", GameButton);
        this._sl_emoji = this.ResBase.getComponent("sl_emoji", ScrollerListComponent);

        this._gp_private = this.ResBase.getNode("gp_private");
        this._list_privateTalkHeads = this.ResBase.getComponent("list_privateTalkHeads", ScrollerListComponent);
        this._lb_curPrivatePeople = this.ResBase.getComponent("lb_curPrivatePeople", cc.Label);
        this._btn_removePrivate = this.ResBase.getComponent("btn_removePrivate", CommonButtonComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

        this._tabBar.setData([{
            text: ChannelToText[EChatChannelType_Chat_Enum.EChatChannelTypeWorld],
            index: EChatChannelType_Chat_Enum.EChatChannelTypeWorld,
        }, {
            text: ChannelToText[EChatChannelType_Chat_Enum.SameServer],
            index: EChatChannelType_Chat_Enum.SameServer,
        }, {
            text: ChannelToText[EChatChannelType_Chat_Enum.EChatChannelTypePrivate],
            index: EChatChannelType_Chat_Enum.EChatChannelTypePrivate,
        }])
        // , {
        //     text: ChannelToText[EChatChannelType_Chat_Enum.EChatChannelTypeGuild],
        //     index: EChatChannelType_Chat_Enum.EChatChannelTypeGuild,
        // }

        this.otherPlayerItem = cc.instantiate(this._gp_other.node)
        this._gp_other.node.removeFromParent()
        this._gp_other.destroy()

        this.selfItem = cc.instantiate(this._gp_self.node)
        this._gp_self.node.removeFromParent()
        this._gp_self.node.destroy()

        this.systemItem = cc.instantiate(this._gp_system.node)
        this._gp_system.node.removeFromParent()
        this._gp_system.node.destroy()

        this.timeItem = cc.instantiate(this._gp_time.node)
        this._gp_time.node.removeFromParent()
        this._gp_time.node.destroy()
    }


    //在此处初始化界面数据
    public initRunData() {
        this._tabBar.setIndex(EChatChannelType_Chat_Enum.EChatChannelTypeWorld)
        this.curChannel = EChatChannelType_Chat_Enum.EChatChannelTypeWorld
        this.curPrivateId = 0
        this.forceBottom = -1
        this._gp_msg.height = 0
        this.initEmojiList()
    }

    public updateView(params?: { targetType: EChatChannelType_Chat_Enum, targetPlayerId?: number }) {
        if (params) {
            if (params.targetType == EChatChannelType_Chat_Enum.EChatChannelTypePrivate) {
                this.curPrivateId = params.targetPlayerId
                this.curChannel = EChatChannelType_Chat_Enum.EChatChannelTypePrivate
                this._tabBar.setIndex(EChatChannelType_Chat_Enum.EChatChannelTypePrivate)
                return
            }
        }

        let channel = this.curChannel
        if (channel == EChatChannelType_Chat_Enum.EChatChannelTypePrivate) {
            this._gp_private.active = true

            let list = ChatModule.Ins.GetPrivatePlayerList()
            let arr = list.map(e => {
                let baseInfo = ChatModule.Ins.getPlayerBaseInfo(e.playerId || 0)
                return {
                    chosen: !!(baseInfo && baseInfo.playerId == this.curPrivateId),
                    vo: { baseInfo: baseInfo, playerId: e.playerId },
                    choseSource: "ui/chat/liaotian_img_jiantou"
                }
            })
            if (!this.curPrivateId && arr.length > 0) {
                this.curPrivateId = arr.get(0).vo.baseInfo?.playerId || 0
                arr.get(0).chosen = true
            }
            this._list_privateTalkHeads.dataProvider = arr.getArray()
            if (!this.curPrivateId) {
                this._tabBar.setIndex(EChatChannelType_Chat_Enum.EChatChannelTypeWorld)
                // this.onChannelTap()
                PopMgr.Ins.show(i18n("没有私聊对象"))
                return
            } else {
                let baseInfo = ChatModule.Ins.getPlayerBaseInfo(this.curPrivateId || 0)
                if (baseInfo) {
                    //唯二入口都需要info 
                    this._lb_curPrivatePeople.string = i18n`正在与 ${baseInfo.name} 对话`
                }
            }

            let widget = this._gp_msg.getComponent(cc.Widget)
            widget.top = 17
            widget.updateAlignment()
        } else {
            this._gp_private.active = false

            let widget = this._gp_msg.getComponent(cc.Widget)
            widget.top = 7
            widget.updateAlignment()
        }

        this.updateMsgs(channel)
    }

    private onChannelTap(channel: EChatChannelType_Chat_Enum) {
        if (channel != this.curChannel || channel == EChatChannelType_Chat_Enum.EChatChannelTypePrivate) {
            this.curChannel = channel
            this.updateView()
        }
    }

    private updateMsgs(channel: number) {
        this._sl_msg.scrollToTop()
        this.recycleItems()
        let list = ChatModule.Ins.getDataProvider(channel, this.curPrivateId)
        this.forceBottom = 1
        let curDt = TimerManager.Ins.getServerTime()
        let curDay = Math.floor(curDt / 86400)
        let lastOneTime = ""
        list.forEach(e => {
            let newOneTime = this.getTimeStr(GameMgr.Ins.changeLocalTime(e.info.sendDt), curDay)
            if (newOneTime != lastOneTime) {
                lastOneTime = newOneTime
                this.addOneMsg({
                    info: {},
                    textFlow: newOneTime,
                    type: ChatItemType.Time
                })
            }
            this.addOneMsg(e)
        })
    }

    private getTimeStr(dt: number, curDay: number) {
        let day = Math.floor(dt / 86400)
        let ret = ""
        if (curDay - day > 2) {
            return i18n("3天前")
        } else if (curDay - day > 1) {
            ret = i18n("前天")
        } else if (curDay - day > 0) {
            ret = i18n("昨天")
        } else {
            ret = i18n("今天")
        }
        let date = new Date(dt * 1000)
        let h = date.getHours()
        let m = date.getMinutes()
        // let hStr = h < 10 ? `0${h}` : `${h}`
        let mStr = m < 10 ? `0${m}` : `${m}`
        return `${ret} ${h}:${mStr}`
    }


    private recycleItems() {
        let children = this._gp_msg.children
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
                case ChatItemType.Time:
                    this.timeItemCache.push(e)
                    break
            }
        })
        this._gp_msg.removeAllChildren()
    }

    public onNewMsgReceive(chatmodule: ChatModule, newMsg: ChatDataInfo[]) {
        if (newMsg && newMsg[0].info.channelType == this.curChannel) {
            let offect = this._sl_msg.getScrollOffset()
            if (offect.y != 0) {
                let height = this._gp_msg.height
                let min = height - this._sl_msg.node.height - 10
                let max = height - this._sl_msg.node.height + 10
                //如果在之前的最后一项的底端附近 则滚到底
                if (offect.y >= min && offect.y <= max) {
                    this.forceBottom = 1
                }
            }
            let maxMsgShow = parseInt(ConstLO.get("SystemMessageShowMax")?.constValue || "1")
            if (this._gp_msg.children.length > maxMsgShow - 1) {
                let item = this._gp_msg.children[0]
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
                    case ChatItemType.Time:
                        this.timeItemCache.push(item)
                        break
                }
            }

            let lastOne = this._gp_msg.children[this._gp_msg.children.length - 1]
            let lastOneTime = ""
            let curDt = TimerManager.Ins.getServerTime()
            let curDay = Math.floor(curDt / 86400)
            if (lastOne) {
                lastOneTime = this.getTimeStr(GameMgr.Ins.changeLocalTime(lastOne.getComponent(ChatDataComponent).data.info.sendDt), curDay)
            }
            let newOneTime = this.getTimeStr(GameMgr.Ins.changeLocalTime(newMsg[0].info.sendDt), curDay)
            if (newOneTime != lastOneTime) {
                lastOneTime = newOneTime
                this.addOneMsg({
                    info: {},
                    textFlow: newOneTime,
                    type: ChatItemType.Time
                })
            }

            this.addOneMsg(newMsg[0])
        }
    }

    private addOneMsg(data: ChatDataInfo) {
        let type = data.type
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
        node.getComponent(ChatDataComponent).data = data
        this._gp_msg.addChild(node)
    }

    private getOneItem(type: ChatItemType) {
        switch (type) {
            case ChatItemType.Other: {
                if (this.otherPlayerItemCache.length > 0) {
                    return this.otherPlayerItemCache.pop()
                } else {
                    let node = cc.instantiate(this.otherPlayerItem)
                    this.setRenderIndex(node, 8)
                    return node
                }
            }
            case ChatItemType.Self: {
                if (this.selfItemCache.length > 0) {
                    return this.selfItemCache.pop()
                } else {
                    let node = cc.instantiate(this.selfItem)
                    this.setRenderIndex(node, 8)
                    return node
                }
            }
            case ChatItemType.System: {
                if (this.systemItemCache.length > 0) {
                    return this.systemItemCache.pop()
                } else {
                    let node = cc.instantiate(this.systemItem)
                    this.setRenderIndex(node, 3)
                    return node
                }
            }
            case ChatItemType.Time: {
                if (this.timeItemCache.length > 0) {
                    return this.timeItemCache.pop()
                } else {
                    let node = cc.instantiate(this.timeItem)
                    this.setRenderIndex(node, 1)
                    return node
                }
            }
        }
    }

    private setRenderIndex(node: cc.Node, index: number) {
        //@ts-ignore
        node.renderIndex = index++
        node.children.forEach(e => {
            index = this.setRenderIndex(e, index)
        })
        return index
    }


    onSendBtnTap() {
        if (!this._editBox_input) return
        let text = this._editBox_input.string
        if (!text) {
            PopMgr.Ins.show(i18n("请输入内容"))
            return
        }
        this._editBox_input.string = ""
        ChatProxy.Ins.SendMessageRequest({
            channelType: this.curChannel,
            playerId: this.curPrivateId || 0,
            content: text,
            checkType: EChatSendCheckType_Chat_Enum.LevelAndLength
        }, [])
    }

    public show() {
        super.show()
        this.recycleItems()
        this._gp_msg.height = 0
        this.updateView()
    }

    public addEvents() {
        ChatModule.Ins.addListener(ChatModuleEventType.NewMsg, this.onNewMsgReceive, this)
        ChatModule.Ins.addListener(ChatModuleEventType.RemovePrivateTalk, this.onRemovePrivateTalk, this)
        this._tabBar.onItemSelectCallback = this.onChannelTap.bind(this)

        this._btn_send.addListener(BtnEventType.OnTouchTap, this.onSendBtnTap, this)
        this._btn_emoji.addListener(BtnEventType.OnTouchTap, this.onEmojiBtnTap, this)
        this._img_emoji_bg.addListener(BtnEventType.OnTouchTap, this.onEmojiBtnTap, this)

        this._sl_emoji.addItemTouchEvent(this.onEmojiTap, this)

        this._list_privateTalkHeads.addItemTouchEvent(this.onPrivateHeadTap, this)
        this._btn_removePrivate.addListener(BtnEventType.OnTouchTap, this.onBtnRemovePrivateTap, this)

        this._gp_msg.on(cc.Node.EventType.SIZE_CHANGED, this.onContentSizeChange, this)

        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close.bind(this), this)
    }

    public removeEvents() {
        ChatModule.Ins.removeListener(ChatModuleEventType.NewMsg, this.onNewMsgReceive, this)
        ChatModule.Ins.removeListener(ChatModuleEventType.RemovePrivateTalk, this.onRemovePrivateTalk, this)
        this._tabBar.onItemSelectCallback = undefined

        this._btn_send.removeListener(BtnEventType.OnTouchTap, this.onSendBtnTap, this)
        this._btn_emoji.removeListener(BtnEventType.OnTouchTap, this.onEmojiBtnTap, this)
        this._img_emoji_bg.removeListener(BtnEventType.OnTouchTap, this.onEmojiBtnTap, this)

        this._sl_emoji.dataProvider = []
        this._sl_emoji.removeItemTouchEvent(this.onEmojiTap, this)

        this._list_privateTalkHeads.removeItemTouchEvent(this.onPrivateHeadTap, this)
        this._btn_removePrivate.removeListener(BtnEventType.OnTouchTap, this.onBtnRemovePrivateTap, this)

        this._gp_msg.off(cc.Node.EventType.SIZE_CHANGED, this.onContentSizeChange, this)

        this._btn_close.clearListeners()
    }

    private onContentSizeChange() {
        this._sl_msg.stopAutoScroll()
        if (this.forceBottom > 0) {
            this.forceBottom--
        }
        if (this.forceBottom == 0) {
            let height = this._gp_msg.height
            let offect = height - this._sl_msg.node.height
            if (offect > 0) {
                this._sl_msg.scheduleOnce(this._sl_msg.scrollToBottom.bind(this._sl_msg))
                // this._sl_msg.scrollToOffset(new Vec2(0, offect))
            }
            this.forceBottom--
        }
    }

    private onPrivateHeadTap(args: any, index: number, data: any) {
        let id = data.vo.playerId
        if (id != this.curPrivateId) {
            this.curPrivateId = id
            this.updateView()
        }
    }
    private onBtnRemovePrivateTap() {
        ChatProxy.Ins.RemoveChatListRequest({ tPlayerId: this.curPrivateId }, [])
    }

    private onRemovePrivateTalk() {
        this.curPrivateId = 0
        this.updateView()
    }

    /*********表情相关 */
    initEmojiList() {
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
        this._sl_emoji.dataProvider = arr
    }

    onEmojiBtnTap() {
        this._img_emoji_bg.node.active = !this._img_emoji_bg.node.active
        this._sl_emoji.node.active = !this._sl_emoji.node.active
        if (this._sl_emoji.node.active)
            this.initEmojiList()
    }

    onEmojiTap(args: any, index: number, data: any) {
        let vo = data?.vo
        if (this._editBox_input) {
            this._editBox_input.string += `/${vo.text}`
        }
    }

}
