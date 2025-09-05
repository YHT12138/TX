import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameRichText } from "../../../extension/game/GameRichText";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { EChatChannelType_Chat_Enum } from "../../../proxy/proto/ChatProto";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { GuildChatItemCompVo } from "../vos/GuildChatItemCompVo";
import { HostType } from "../../../AgentConfig";
import { CHAT_JUBAO_TYPE } from "../../../core/constant/ClientEnum";
import { GameHttp } from "../../../core/http/GameHttp";
import { MsgUtils } from "../../../core/utils/MsgUtils";
import { Dictionary } from "../../../extension/basecore/Dictionary";

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildChatItemComp extends BaseComponent implements IListItem {
	index: number;
	renderOrders?: string[];
	isSelect?: boolean;

	@property(cc.Label)
	player_name_lb: cc.Label = undefined;

	@property(cc.Node)
	name_bg: cc.Node = undefined;

	@property(GameRichText)
	content_lb: GameRichText = undefined;

	@property(cc.Node)
	content_bg: cc.Node = undefined;

	@property(cc.Node)
	playerHead_node: cc.Node = undefined;

	@property(GameButton)
	btn_jubao: GameButton = undefined;

	@property(GameButton)
	touchArea: GameButton = undefined;

	private playerHead: PlayerHeadDataComponent = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildChatItemCompVo;
	public get data(): GuildChatItemCompVo {
		return this._data;
	}
	public set data(data: GuildChatItemCompVo) {
		this._data = data;
		this._dirty = true;
	}

	private playerHeadOriginX: number = 0;
	private contentOriginX: number = 0;
	private nameLbOriginX: number = 0;
	private nameBgOriginX: number = 0;
	private contentBgOriginX: number = 0;


	onLoad() {
		this.playerHead = this.playerHead_node.getComponent(PlayerHeadDataComponent);
		this.playerHeadOriginX = this.playerHead_node.parent.x;
		this.contentOriginX = this.content_lb.node.x;
		this.nameLbOriginX = this.player_name_lb.node.x;
		this.nameBgOriginX = this.name_bg.x;
		this.contentBgOriginX = this.content_bg.x;
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			let playerBaseInfo = this._data.chatData.info.fromPlayer;
			
			this.playerHead.data = playerBaseInfo;
			this.player_name_lb.string = playerBaseInfo.name;
			this.content_lb.string = this._data.chatData.textFlow;
			let touchEnable = this._data.chatData.info.channelType != EChatChannelType_Chat_Enum.EChatChannelTypeWorld;
			
			this.playerHead.clickHead = touchEnable;

			// 设置位置
			if (playerBaseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
				// 自己发的
				this.playerHead_node.parent.x = -this.playerHeadOriginX;

				this.content_lb.node.x = -this.contentOriginX;
				// this.content_lb.node.anchorX = 1;
				this.content_lb.horizontalAlign = cc.macro.TextAlignment.RIGHT;
				this.content_bg.x = -this.contentBgOriginX;
				this.content_bg.scaleX = -1;

				this.player_name_lb.node.x = -this.nameLbOriginX;
				this.player_name_lb.node.anchorX = 1;
				this.name_bg.x = -this.nameBgOriginX;
				this.name_bg.scaleX = -1;
				this.btn_jubao.node.x = -53;
			} else {
				// 别人发的
				this.playerHead_node.parent.x = this.playerHeadOriginX;

				this.content_lb.node.x = this.contentOriginX;
				// this.content_lb.node.anchorX = 0;
				this.content_lb.horizontalAlign = cc.macro.TextAlignment.LEFT;
				this.content_bg.x = this.contentBgOriginX;
				this.content_bg.scaleX = 1;

				this.player_name_lb.node.x = this.nameLbOriginX;
				this.player_name_lb.node.anchorX = 0;
				this.name_bg.x = this.nameBgOriginX;
				this.name_bg.scaleX = 1;
				this.btn_jubao.node.x = 53;
			}

			TimeMgr.Ins.callFew(() => {
				let allWidth = 0;
				(<any[]>(<any>this.content_lb)._labelSegments)?.forEach((privateNode: cc.PrivateNode) => {
					allWidth += privateNode.width;
				});
				if (allWidth > this.content_lb.maxWidth) {
					this.content_bg.height = 66;
					this.content_bg.width = 416;
				} else {
					this.content_bg.height = 38;
					this.content_bg.width = allWidth + 30;
				}
			});
		}
	}

	onContentClick(){
		this.btn_jubao.node.active = !this.btn_jubao.node.active;
	}


	onJubao(){

		if(!this.data || !this.data.chatData ){
			return 
		}

		let chatData = this.data.chatData;
		// console.log("举报",chatData);
		let argsDic = new Dictionary<string, string>();
		argsDic.add("action", "set_reportMsgApi");
		argsDic.add("from_id", `${chatData.info.fromPlayer.playerId}`);
		argsDic.add("from_name", `${chatData.info.fromPlayer.name}`);
		argsDic.add("type", CHAT_JUBAO_TYPE.Chat);
		argsDic.add("from_content", `${chatData.info.content}`);
		argsDic.add("report_id", `${PlayerModule.Ins.playerInfo.playerId}`);
		argsDic.add("report_name", `${PlayerModule.Ins.playerInfo.name}`);
		GameHttp.get(HostType.GameCenter, argsDic, this._jubaoCallback.bind(this));
	}

	private _jubaoCallback(error, context, b){
		if(!error){
			MsgUtils.Ins.addMidMsg("举报成功");
		this.btn_jubao.node.active = false;

		}else{
			MsgUtils.Ins.addMidMsg("举报失败");
		}
	}


	onEnable(){
		this.btn_jubao.node.active = false;
		this.btn_jubao.addListener(BtnEventType.OnTouchTap, this.onJubao, this);
		this.touchArea.addListener(BtnEventType.OnTouchTap, this.onContentClick, this);
	}

	onDisable(){
		this.btn_jubao.removeListener(BtnEventType.OnTouchTap, this.onJubao, this);
		this.touchArea.removeListener(BtnEventType.OnTouchTap, this.onContentClick, this);
	}

	onDestroy() {
		this.playerHead = undefined;
	}
}
