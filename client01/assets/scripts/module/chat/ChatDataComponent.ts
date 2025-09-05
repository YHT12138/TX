import { ListItemRenderComponent } from "../../component/ui/list/ListItemRenderComponent";
import { GameSprite } from "../../extension/game/GameSprite";
import { EChatChannelType_Chat_Enum } from "../../proxy/proto/ChatProto";
import { PlayerModule } from "../player/PlayerModule";
import { ChatDataInfo, ChatModule } from "./ChatModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class ChatDataComponent extends ListItemRenderComponent<ChatDataInfo> {
	@property(GameSprite)
	img_server?: GameSprite = undefined;
	@property(cc.Label)
	lb_server?: cc.Label = undefined;
	@property(cc.RichText)
	rt_content?: cc.RichText = undefined;
	@property(cc.Label)
	lb_name?: cc.Label = undefined;
	@property(GameSprite)
	img_bg?: GameSprite = undefined;

	isSelf = false;

	rt_maxWith = 400;
	deleteWidth = 0;

	//锚点 top
	private handleCaculatTopData = {
		img_server: { anchorY: 0.5, top: 2.5 },
		lb_server: { anchorY: 0.5, top: 0 },
		lb_name: { anchorY: 0.5, top: 0 },
		img_bg: { anchorY: 1, top: 30 },
	};

	onEnable() {
		this.rt_content?.node.on(cc.Node.EventType.SIZE_CHANGED, this.onContentChanged, this);
	}

	onDisable() {
		this.rt_content?.node.off(cc.Node.EventType.SIZE_CHANGED, this.onContentChanged, this);
	}

	onContentChanged() {
		let width = this.rt_content.node.width;
		let height = this.rt_content.node.height;
		if (this.rt_content) {
			let updateFunc = () => {
				//不会再变了
				this.img_bg && this.img_bg.node.width != width + 30 && (this.img_bg.node.width = width + 30);
				this.img_bg && this.img_bg.node.height != height + 15 && (this.img_bg.node.height = height + 15);

				if (this.data.info.channelType == EChatChannelType_Chat_Enum.EChatChannelTypeSystem) this.node.height != height - 1 && (this.node.height = height - 1);
				else this.node.height != height + 42 && (this.node.height = height + 42);
				this.caculatePos();
			};
			if (width >= this.rt_maxWith) {
				if (this.rt_content.maxWidth != this.rt_maxWith) this.rt_content.maxWidth = this.rt_maxWith;
				else {
					updateFunc();
				}
			} else if (this.rt_content.maxWidth != 0) {
				this.rt_content.maxWidth = 0;
			} else {
				updateFunc();
			}
		}
	}

	playerHeadData() {
		return { data: { baseInfo: this.data?.info.fromPlayer, heroList: undefined } };
	}

	dataChanged() {
		if (!this.data) return;
		super.dataChanged();
		if (this.data.info.fromPlayer && this.data.info.fromPlayer.playerId == PlayerModule.Ins.playerInfo.playerId) {
			this.isSelf = true;
		} else {
			this.isSelf = false;
		}

		switch (this.data.info.channelType) {
			case EChatChannelType_Chat_Enum.EChatChannelTypePrivate:
				this.rt_maxWith = 310 - this.deleteWidth;
				this.node.x = this.isSelf ? 0 : 110;

				this.img_server.node.active = true;
				this.lb_server.node.active = true;
				this.lb_name.node.x = this.isSelf ? 142 : -142;
				break;
			case EChatChannelType_Chat_Enum.EChatChannelTypeGuild:
			case EChatChannelType_Chat_Enum.SameServer:
				this.rt_maxWith = 400 - this.deleteWidth;

				if (this.deleteWidth) {
					this.node.x = this.isSelf ? -this.deleteWidth / 2 : this.deleteWidth / 2;
				} else {
					this.node.x = 0;
				}

				this.img_server.node.active = false;
				this.lb_server.node.active = false;
				this.lb_name.node.x = this.isSelf ? 205 : -205;
				break;
			case EChatChannelType_Chat_Enum.EChatChannelTypeWorld:
				this.rt_maxWith = 400 - this.deleteWidth;

				if (this.deleteWidth) {
					this.node.x = this.isSelf ? -this.deleteWidth / 2 : this.deleteWidth / 2;
				} else {
					this.node.x = 0;
				}

				this.img_server.node.active = true;
				this.lb_server.node.active = true;
				this.lb_name.node.x = this.isSelf ? 142 : -142;
				break;
			case EChatChannelType_Chat_Enum.EChatChannelTypeSystem:
				this.rt_maxWith = 600 - this.deleteWidth;
				if (this.deleteWidth) {
					this.node.x = this.isSelf ? -this.deleteWidth / 2 : this.deleteWidth / 2;
				} else {
					this.node.x = 0;
				}
				break;
		}

		if (this.rt_content) {
			this.rt_content.string = "";
			this.rt_content.maxWidth = 0;
			if (this.data.info.channelType == EChatChannelType_Chat_Enum.EChatChannelTypeSystem) this.rt_content.string = "          " + this.data.textFlow;
			else {
				this.rt_content.string = this.data.textFlow;
			}
		}

		if (this.lb_name) {
			this.lb_name.string = this.data.info.fromPlayer.name;
		}

		if (this.lb_server) {
			this.lb_server.string = `S${this.data.info.fromPlayer.serverId}`;
		}
	}

	/**
	 * @description: 约束多了太卡 手动计算
	 */
	caculatePos() {
		for (let key in this.handleCaculatTopData) {
			let component = this[key] as cc.Component;
			if (!component) continue;
			let node = component.node;
			let height = node.height;
			let anchorY = this.handleCaculatTopData[key].anchorY;
			let top = this.handleCaculatTopData[key].top;
			let y = this.node.height / 2 - top - (1 - anchorY) * height;
			node.y = y;
		}
		{
			let key = "rt_content";
			let component = this[key] as cc.Component;
			let node = component.node;
			let height = node.height;
			let anchorY = 1;
			let top = this.data.info.channelType == EChatChannelType_Chat_Enum.EChatChannelTypeSystem ? -4 : 35;
			let y = this.node.height / 2 - top - (1 - anchorY) * height;
			node.y = y;
		}
	}

	onLinkJump(event: cc.Event, params: string) {
		ChatModule.Ins.chatLinkJump(JSON.parse(params));
	}

	//主界面用
	contentTextFlowStyle2() {
		let reg = new RegExp("<color=.{6}>");
		return { string: this.data?.textFlow.replace(reg, "<color=ffffff>") };
	}

	nameTextFlowStyle2() {
		if (!this.data) return { string: "" };
		let text = "";
		if ((this.data.info.channelType === EChatChannelType_Chat_Enum.EChatChannelNewZone || this.data.info.channelType === EChatChannelType_Chat_Enum.EChatChannelTypePrivate) && this.data.info.fromPlayer) {
			text += `S${this.data.info.fromPlayer.serverId}  `;
		}
		if (this.data.info.fromPlayer && this.data.info.fromPlayer.name) {
			text += this.data.info.fromPlayer.name;
		}
		return { string: text };
	}

	channelTextFlow() {
		switch (this.data.info.channelType) {
			case EChatChannelType_Chat_Enum.EChatChannelTypeWorld:
				//不能用0x  会被认为带了 alpha属性
				return { string: i18n`[世界]`, color: new cc.Color().fromHEX("#34e652") };
			case EChatChannelType_Chat_Enum.SameServer:
				return { string: i18n`[同服]`, color: new cc.Color().fromHEX("#34e652") };
			case EChatChannelType_Chat_Enum.EChatChannelTypePrivate:
				return { string: i18n`[私聊]`, color: new cc.Color().fromHEX("#2bbafd") };
			case EChatChannelType_Chat_Enum.EChatChannelTypeGuild:
				return { string: i18n`[公会]`, color: new cc.Color().fromHEX("#fd8e2b") };
			case EChatChannelType_Chat_Enum.EChatChannelTypeSystem:
				return { string: i18n`[系统]`, color: new cc.Color().fromHEX("#ff0000") };
		}
	}
}
