/*
 * @Author: yg
 * @Date: 2023/06/05
 * @Description: 堡垒战战场信息提示界面
 */

import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { PoolMgr } from "../../../extension/pool/PoolMgr";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressBattleEvent } from "../battle/types/GuildFortressBattleEvent";
import { GuildFortressBattleBroadcastShowInfoVo } from "../battle/vos/GuildFortressBattleBroadcastShowInfoVo";
import { GuildFortressPlayerItem } from "../items/GuildFortressPlayerItem";
import { GuildFortressBroadcastMsgSubView } from "./battleInfoTipsSubViews/GuildFortressBroadcastMsgSubView";


@RefClass
export class GuildFortressBattleInfoTipsView extends BaseView {
	private _killTipsGp: cc.Node;
    private _killTipsPlayerItem: GuildFortressPlayerItem;
    private _killTipsTxt: GameLabel;
	private _killTipsFireEffect: GameSpine;
    private _killTipsPlayerGuild: GameLabel;
    private _killTipsPlayerName: GameLabel;
    private _challengeTipsGp: cc.Node;
    private _challengeTipsEnemyItem: GuildFortressPlayerItem;
    private _challengeTipsMyselfItem: GuildFortressPlayerItem;
    private _challengeTipsEnemyTxt: GameLabel;
    private _shutDownTipsGp: cc.Node;
    private _shutDownTipsWinItem: GuildFortressPlayerItem;
    private _shutDownTipsLoseItem: GuildFortressPlayerItem;
    private _shutDownTipsFireEffect: GameSpine;
    private _shutDownTipsLoseEffect: GameSpine;
    private _shutDownTipsBigFireEffect: GameSpine;
    private _shutDownTipsWinItemPlayerName: GameLabel;
    private _shutDownTipsWinItemPlayerGuild: GameLabel;
    private _shutDownTipsLoseItemPlayerName: GameLabel;
    private _shutDownTipsLoseItemPlayerGuild: GameLabel;
    private _defeatTipsGp: cc.Node;
    private _defeatTipsWinItem: GuildFortressPlayerItem;
    private _defeatTipsLoseItem: GuildFortressPlayerItem;
    private _defeatTipsLoseEffect: GameSpine;
    private _defeatTipsWinItemPlayerName: GameLabel;
    private _defeatTipsWinItemPlayerGuild: GameLabel;
    private _defeatTipsLoseItemPlayerName: GameLabel;
    private _defeatTipsLoseItemPlayerGuild: GameLabel;
	private _broadcastMsgNode: cc.Node;
	private _broadcastMsgBg: cc.Node;
    private _broadcastMsgTypeTips: cc.RichText;

	private readonly ScaleTime: number = 0.3;

	private _challengeTipsMessageId: number;
    private _killTipsMessageId: number;
    private _shutDownTipsMessageId: number;
    private _defeatTipsMessageId: number;

	private _broadcastMsgStore: List<GuildFortressBroadcastMsgSubView> = new List<GuildFortressBroadcastMsgSubView>();
	private _broadcastMsgBgScaleTween: cc.Tween<cc.Node>;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressBattleInfoTipsView";
        this.isBlockInputEvents = false;
    }

    public init(root: cc.Node): void {
        super.init(root);
		this._killTipsGp = this.ResBase.getNode("killTipsGp");
        this._killTipsPlayerItem = this.ResBase.getComponent("killTipsPlayerItem", GuildFortressPlayerItem);
        this._killTipsTxt = this.ResBase.getComponent("killTipsTxt", GameLabel);
		this._killTipsFireEffect = this.ResBase.getComponent("killTipsFireEffect", GameSpine);
        this._killTipsPlayerGuild = this.ResBase.getComponent("killTipsPlayerGuild", GameLabel);
        this._killTipsPlayerName = this.ResBase.getComponent("killTipsPlayerName", GameLabel);
        this._challengeTipsGp = this.ResBase.getNode("challengeTipsGp");
        this._challengeTipsEnemyItem = this.ResBase.getComponent("challengeTipsEnemyItem", GuildFortressPlayerItem);
        this._challengeTipsMyselfItem = this.ResBase.getComponent("challengeTipsMyselfItem", GuildFortressPlayerItem);
        this._challengeTipsEnemyTxt = this.ResBase.getComponent("challengeTipsEnemyTxt", GameLabel);
        this._shutDownTipsGp = this.ResBase.getNode("shutDownTipsGp");
        this._shutDownTipsWinItem = this.ResBase.getComponent("shutDownTipsWinItem", GuildFortressPlayerItem);
        this._shutDownTipsLoseItem = this.ResBase.getComponent("shutDownTipsLoseItem", GuildFortressPlayerItem);
        this._shutDownTipsFireEffect = this.ResBase.getComponent("shutDownTipsFireEffect", GameSpine);
        this._shutDownTipsLoseEffect = this.ResBase.getComponent("shutDownTipsLoseEffect", GameSpine);
        this._shutDownTipsBigFireEffect = this.ResBase.getComponent("shutDownTipsBigFireEffect", GameSpine);
        this._shutDownTipsWinItemPlayerName = this.ResBase.getComponent("shutDownTipsWinItemPlayerName", GameLabel);
        this._shutDownTipsWinItemPlayerGuild = this.ResBase.getComponent("shutDownTipsWinItemPlayerGuild", GameLabel);
        this._shutDownTipsLoseItemPlayerName = this.ResBase.getComponent("shutDownTipsLoseItemPlayerName", GameLabel);
        this._shutDownTipsLoseItemPlayerGuild = this.ResBase.getComponent("shutDownTipsLoseItemPlayerGuild", GameLabel);
        this._defeatTipsGp = this.ResBase.getNode("defeatTipsGp");
        this._defeatTipsWinItem = this.ResBase.getComponent("defeatTipsWinItem", GuildFortressPlayerItem);
        this._defeatTipsLoseItem = this.ResBase.getComponent("defeatTipsLoseItem", GuildFortressPlayerItem);
        this._defeatTipsLoseEffect = this.ResBase.getComponent("defeatTipsLoseEffect", GameSpine);
        this._defeatTipsWinItemPlayerName = this.ResBase.getComponent("defeatTipsWinItemPlayerName", GameLabel);
        this._defeatTipsWinItemPlayerGuild = this.ResBase.getComponent("defeatTipsWinItemPlayerGuild", GameLabel);
        this._defeatTipsLoseItemPlayerName = this.ResBase.getComponent("defeatTipsLoseItemPlayerName", GameLabel);
        this._defeatTipsLoseItemPlayerGuild = this.ResBase.getComponent("defeatTipsLoseItemPlayerGuild", GameLabel);
        this._broadcastMsgTypeTips = this.ResBase.getComponent("broadcastMsgTypeTips", cc.RichText);

        this._broadcastMsgBg = this.ResBase.getNode("broadcastMsgBg");
		this._broadcastMsgNode = this.ResBase.getNode("broadcastMsg");
		this._broadcastMsgNode.active = false;
		this._broadcastMsgBg.scaleX = 0;
        this._broadcastMsgTypeTips.node.active = false;


		this._challengeTipsEnemyItem.showContinueKillState = true;
        this._challengeTipsMyselfItem.showContinueKillState = true;
        this._shutDownTipsWinItem.showContinueKillState = true;
        this._defeatTipsWinItem.showContinueKillState = true;
        this._defeatTipsLoseItem.showContinueKillState = true;
    }

    protected addEvents(): void {
        super.addEvents();
		GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.ChallengeShowInfoUpdate, this._updateChallengeTipsGp, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.ContinueKillShowInfoUpdate, this._updateKillTipsGp, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.ShutDownShowInfoUpdate, this._updateShutDownTipsGp, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.DefeatShowInfoUpdate, this._updateDefeatTipsGp, this);
		GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.BroadcastShowInfoUpdate, this._updateBroadcastTipsGp, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
		GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.ChallengeShowInfoUpdate, this._updateChallengeTipsGp, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.ContinueKillShowInfoUpdate, this._updateKillTipsGp, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.ShutDownShowInfoUpdate, this._updateShutDownTipsGp, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.DefeatShowInfoUpdate, this._updateDefeatTipsGp, this);
		GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.BroadcastShowInfoUpdate, this._updateBroadcastTipsGp, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

		this._updateChallengeTipsGp();
		this._updateKillTipsGp();
		this._updateShutDownTipsGp();
		this._updateDefeatTipsGp();
		this._updateBroadcastTipsGp();
    }

	private _updateChallengeTipsGp(): void {
        let showInfo = GuildFortressBattleMgr.Ins.challengeShowInfoList.get(0);
        if (showInfo) {
            this._challengeTipsGp.active = true;
            if (this._challengeTipsMessageId == showInfo.messageId) return;
            this._challengeTipsMessageId = showInfo.messageId;
            this._challengeTipsEnemyItem.data = { playerId: showInfo.challengeId };
            let myInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
            this._challengeTipsMyselfItem.data = { playerId: myInfo?.playerId };
            let enemyInfo = GuildFortressBattleMgr.Ins.getPlayerInfo(showInfo.challengeId);
            this._challengeTipsEnemyTxt.string = `[${enemyInfo?.serverId ?? 0}服]${enemyInfo?.playerName ?? ''}`;
        } else {
            this._challengeTipsGp.active = false;
        }
    }

    private _updateKillTipsGp(): void {
        let showInfo = GuildFortressBattleMgr.Ins.continueKillShowInfoList.get(0);
        if (showInfo) {
            this._killTipsGp.active = true;
            if (this._killTipsMessageId == showInfo.messageId) return;
            this._killTipsMessageId = showInfo.messageId;
            this._killTipsPlayerItem.data = { playerId: showInfo.playerId };
            this._killTipsTxt.string = `${showInfo.killNum}连杀`;
            this._killTipsFireEffect.play('ui_txh', true);
            this._showPlayNameAndGuild(showInfo.playerId, this._killTipsPlayerName, this._killTipsPlayerGuild);
        } else {
            this._killTipsGp.active = false;
        }
    }

    private _updateShutDownTipsGp(): void {
        let showInfo = GuildFortressBattleMgr.Ins.shutDownShowInfoList.get(0);
        if (showInfo) {
            this._shutDownTipsGp.active = true;
            if (this._shutDownTipsMessageId == showInfo.messageId) return;
            this._shutDownTipsMessageId = showInfo.messageId;
            this._shutDownTipsWinItem.data = { playerId: showInfo.winId };
            this._shutDownTipsLoseItem.data = { playerId: showInfo.loseId };
            this._shutDownTipsFireEffect.play('ui_txh', true);
            this._shutDownTipsLoseEffect.play('ui_zh', false, true);
            this._shutDownTipsBigFireEffect.play('ui_zjls', true);
            this._showPlayNameAndGuild(showInfo.winId, this._shutDownTipsWinItemPlayerName, this._shutDownTipsWinItemPlayerGuild);
            this._showPlayNameAndGuild(showInfo.loseId, this._shutDownTipsLoseItemPlayerName, this._shutDownTipsLoseItemPlayerGuild);
        } else {
            this._shutDownTipsGp.active = false;
        }
    }

	private _updateDefeatTipsGp(): void {
        let showInfo = GuildFortressBattleMgr.Ins.defeatShowInfoList.get(0);
        if (showInfo) {
            this._defeatTipsGp.active = true;
            if (this._defeatTipsMessageId == showInfo.messageId) return;
            this._defeatTipsMessageId = showInfo.messageId;
            this._defeatTipsWinItem.data = { playerId: showInfo.winId };
            this._defeatTipsLoseItem.data = { playerId: showInfo.loseId };
            this._defeatTipsLoseEffect.play('ui_zh', false, true);
            this._showPlayNameAndGuild(showInfo.winId, this._defeatTipsWinItemPlayerName, this._defeatTipsWinItemPlayerGuild);
            this._showPlayNameAndGuild(showInfo.loseId, this._defeatTipsLoseItemPlayerName, this._defeatTipsLoseItemPlayerGuild);
        } else {
            this._defeatTipsGp.active = false;
        }
    }

	private _updateBroadcastTipsGp(): void {
		if (this._broadcastMsgStore.length > 0) return;
		if (GuildFortressBattleMgr.Ins.broadcastInfoList.length <= 0) return;

		this._clearBroadcastMsgBgScaleTween();
		this._broadcastMsgBgScaleTween = cc.tween(this._broadcastMsgBg).to(this.ScaleTime, { scaleX: 1 }).call(this._onBroadcastBgScaleDone.bind(this)).start();
	}

    private _onBroadcastBgScaleDone(): void {
		this._clearBroadcastMsgBgScaleTween();
		this._showBroadcast();
	}

    private _showBroadcast(): void {
		let info: GuildFortressBattleBroadcastShowInfoVo = GuildFortressBattleMgr.Ins.broadcastInfoList.shift();
		if (info == null || this.root == null) {
			return;
		}

        this._broadcastMsgTypeTips.node.active = true;
        this._broadcastMsgTypeTips.string  = info.BroadcastTypeString;

		let elm = PoolMgr.Ins.impl(GuildFortressBroadcastMsgSubView);
		if (!elm.isInit) {
			elm.init(cc.instantiate(this._broadcastMsgNode));
		}

		if (elm.root.parent == null) {
			this.root.addChild(elm.root);
		}

		elm.root.active = true;
		elm.addListener(GuildFortressBattleEvent.BroadcastPopComplete, this._onBroadcastPopComplete, this);
		elm.play(info);

		this._broadcastMsgStore.add(elm);
	}

	private _onBroadcastPopComplete(target: GuildFortressBroadcastMsgSubView, args: any[]): void {
		this._broadcastMsgStore.remove(target);
		target.root.removeFromParent();
		PoolMgr.Ins.recover(target);

		let info = GuildFortressBattleMgr.Ins.broadcastInfoList;
		if (info?.length == 0 || this.root == null) {
            this._broadcastMsgTypeTips.node.active = false;
			this._clearBroadcastMsgBgScaleTween();
			this._broadcastMsgBgScaleTween = cc.tween(this._broadcastMsgBg)
				.to(this.ScaleTime, { scaleX: 0 })
				.call(() => {
					
				})
				.start();
		} else {
			this._updateBroadcastTipsGp();
		}
	}

	private _clearBroadcastMsgBgScaleTween(): void {
		if (this._broadcastMsgBgScaleTween) {
			this._broadcastMsgBgScaleTween.stop();
			this._broadcastMsgBgScaleTween = null;
		}
	}

    private _showPlayNameAndGuild(playerId: number, playerNameTxt: GameLabel, playerGuildTxt: GameLabel): void {
        let playerInfo = GuildFortressBattleMgr.Ins.getPlayerInfo(playerId);
        playerNameTxt.string = playerInfo?.playerName;
        let playerGuild = GuildFortressBattleMgr.Ins.getGuildInfo(playerInfo?.guildId);
        playerGuildTxt.string = `${playerGuild?.serverId}服[${playerGuild?.name}]`;
    }

	protected onClose(): void {
		super.onClose();
		
		if (this.isInit) {
			this._clearBroadcastMsgBgScaleTween();
			this._broadcastMsgBg.scaleX = 0;
            this._broadcastMsgTypeTips.node.active = false;
		}

		while (this._broadcastMsgStore.length > 0) {
			let target = this._broadcastMsgStore.pop();
			target.root.removeFromParent();
			PoolMgr.Ins.recover(target);
		}

        // 清除当前广播
        GuildFortressBattleMgr.Ins.broadcastInfoList.clear();
	}
}