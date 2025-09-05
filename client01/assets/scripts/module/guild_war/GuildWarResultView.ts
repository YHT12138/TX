import { BaseItem } from "../../component/ui/item/BaseItem";
import { ListView } from "../../component/ui/list/ListView";
import { ConstLO } from "../../config/ConstLO";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { Json } from "../../extension/basecore/Json";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EBattleResult_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GetMvpInfo_GuildWar_C2S } from "../../proxy/proto/GuildWarProto";
import { GuildWarProxy } from "../../proxy/proxy/GuildWarProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityActionType } from "../common/entites/types/EntityActionType";
import { CommonEffectUtils } from "../common/utils/CommonEffectUtils";
import { GuildBaseView } from "../guild/GuildBaseView";
import { PlayerHeadDataComponent } from "../player/PlayerHeadDataComponent";
import { GuildWarModule } from "./GuildWarModule";
import { GuildWarEventType } from "./types/GuildWarEventType";
import { GuildWarResultViewVo } from "./vos/GuildWarResultViewVo";

@RefClass
export class GuildWarResultView extends GuildBaseView {
	private black_bg_node: cc.Node;
	private content: cc.Node;
	private name_lb_l: cc.Label;
	private name_lb_r: cc.Label;
	private ScrollView_reward!: ListView;
	private _mask: cc.Node;
	private twList: List<cc.Tween> = new List<cc.Tween>();
	private _node_bg_root: cc.Node;
	private win_eff: GameSpine;
	private win_add_eff: GameSpine;
	private lose_eff: GameSpine;
	private lose_add_eff: GameSpine;
	private avatar_l: GameSprite;
	private avatar_bg_l: GameSprite;
	private avatar_r: GameSprite;
	private avatar_bg_r: GameSprite;
	private draw_img: cc.Node;
	private wenhao_img: cc.Node;
	private score_lb_l: cc.Label;
	private score_lb_r: cc.Label;
	private mvp_btn_l: CommonButtonComponent = undefined;
	private mvp_btn_r: CommonButtonComponent = undefined;
	private mvp_gp: cc.Node = undefined;
	private mvp_title: cc.Node;
	private mvp_none_item: cc.Node;
	private mvp_item: cc.Node;
	private maskPanel: cc.Node;

	private _starTween: List<cc.Tween> = new List<cc.Tween>();
	private _timeId: number = -1;
	private _params: GuildWarResultViewVo = null;

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_result_view";
		this.ignoreWidgetTopAdjust = true;
		this.ignoreWidgetBottomAdjust = true;
	}

	public init(root: cc.Node) {
		super.init(root);
		this.black_bg_node = this.ResBase.getNode("black_bg_node");
		this.content = this.ResBase.getNode("content");
		this.name_lb_l = this.ResBase.getComponent("name_lb_l", cc.Label);
		this.name_lb_r = this.ResBase.getComponent("name_lb_r", cc.Label);
		this.avatar_l = this.ResBase.getComponent("avatar_l", GameSprite);
		this.avatar_bg_l = this.ResBase.getComponent("avatar_bg_l", GameSprite);
		this.avatar_r = this.ResBase.getComponent("avatar_r", GameSprite);
		this.avatar_bg_r = this.ResBase.getComponent("avatar_bg_r", GameSprite);

		this.ScrollView_reward = this.ResBase.getComponent("ScrollView_reward", ListView);
		this.ScrollView_reward.setItemComponent(BaseItem);

		this._mask = this.ResBase.getNode("mask");

		this._node_bg_root = this.ResBase.getNode("node_bg_root");
		this.win_eff = this.ResBase.getComponent("win_eff", GameSpine);
		this.win_add_eff = this.ResBase.getComponent("win_add_eff", GameSpine);
		this.lose_eff = this.ResBase.getComponent("lose_eff", GameSpine);
		this.lose_add_eff = this.ResBase.getComponent("lose_add_eff", GameSpine);

		let base_reward_item = this.ResBase.getComponent("base_reward_item", BaseItem);
		base_reward_item.touchEnable = true;
		base_reward_item.actionType = EntityActionType.Detial;

		this.draw_img = this.ResBase.getNode("draw_img");
		this.wenhao_img = this.ResBase.getNode("wenhao_img");

		this.score_lb_l = this.ResBase.getComponent("score_lb_l", cc.Label);
		this.score_lb_r = this.ResBase.getComponent("score_lb_r", cc.Label);

		this.mvp_btn_l = this.ResBase.getComponent("mvp_btn_l", CommonButtonComponent);
		this.mvp_btn_r = this.ResBase.getComponent("mvp_btn_r", CommonButtonComponent);
		this.mvp_gp = this.ResBase.getNode("mvp_gp");
		this.mvp_gp.active = true;
		this.mvp_gp.opacity = 0;
		this.mvp_none_item = this.ResBase.getNode("mvp_none_item");
		this.mvp_none_item.active = true;
		this.mvp_none_item.removeFromParent();
		this.mvp_item = this.ResBase.getNode("mvp_item");
		this.mvp_item.active = true;
		this.mvp_item.removeFromParent();
		this.mvp_title = this.ResBase.getNode("mvp_title");
		this.mvp_title.active = true;
		this.mvp_title.removeFromParent();
		this.maskPanel = this.ResBase.getNode("maskPanel");
		this.maskPanel.active = false;
		let CanvasSize = cc.view.getCanvasSize();
		this.maskPanel.width = CanvasSize.width;
		this.maskPanel.height = CanvasSize.height;
	}

	//在此处初始化界面数据
	public initRunData(args: GuildWarResultViewVo) {
		super.initRunData(args);

		this._params = args;

		this.avatar_bg_l.source = `guild/ui/guild/${args.myGuild.icon}` || "";
		this.avatar_l.source = `guild/ui/guild/${args.myGuild.avatar}` || "";
		this.name_lb_l.string = args.myGuild.name;
		this.score_lb_l.string = args.score[0] + "";
		this.score_lb_r.string = args.score[1] + "";

		if (args.enemyGuild) {
			this.avatar_bg_r.node.opacity = 255;
			this.avatar_r.node.opacity = 255;
			this.avatar_bg_r.source = `guild/ui/guild/${args.enemyGuild?.icon}` || "";
			this.avatar_r.source = `guild/ui/guild/${args.enemyGuild?.avatar}` || "";
			this.name_lb_r.string = args.enemyGuild?.name || "";

			this.wenhao_img.opacity = 0;
		} else {
			this.avatar_bg_r.node.opacity = 0;
			this.avatar_r.node.opacity = 0;
			this.name_lb_r.string = i18n("轮空");

			this.wenhao_img.opacity = 255;
		}

		let list: IEntityData[] = [];
		let rewards: number[][] = null;

		this.win_eff.node.opacity = 0;
		this.win_add_eff.node.opacity = 0;
		this.lose_eff.node.opacity = 0;
		this.lose_add_eff.node.opacity = 0;
		this.draw_img.opacity = 0;
		switch (args.result) {
			case EBattleResult_Battle_Enum.EBattleResultWin: {
				rewards = Json.parse(ConstLO.get("GuildWarWinRewards").constValue);
				AudioMgr.Ins.playSound(AudioConfig.Battle_Win);
				this.win_eff.node.opacity = 255;
				this.win_add_eff.node.opacity = 255;
				break;
			}
			case EBattleResult_Battle_Enum.EBattleResultDraw: {
				rewards = Json.parse(ConstLO.get("GuildWarDrawRewards").constValue);
				AudioMgr.Ins.playSound(AudioConfig.Battle_Win);
				// this.draw_img.opacity = 255;
				break;
			}
			case EBattleResult_Battle_Enum.EBattleResultLose: {
				rewards = Json.parse(ConstLO.get("GuildWarLoseRewards").constValue);
				AudioMgr.Ins.playSound(AudioConfig.Battle_Fail);
				this.lose_eff.node.opacity = 255;
				this.lose_add_eff.node.opacity = 255;
				break;
			}
		}

		rewards?.forEach((reward: number[]) => {
			list.push({ type: reward[0], code: reward[1], num: reward[2] });
		});

		let GuildWarBreakRewards = Json.parse(ConstLO.get("GuildWarBreakRewards").constValue)[args.breakRouteNum - 1];
		GuildWarBreakRewards?.forEach((reward: number[]) => {
			list.push({ type: reward[0], code: reward[1], num: reward[2] });
		});

		this.ScrollView_reward.dataProvider = list || [];
	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	public addEvents() {
		this.black_bg_node.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this.onBackClick, this);
		this.mvp_btn_l.addListener(BtnEventType.OnTouchEnd, this._onMvpBtnLTouchEndHandler, this);
		this.mvp_btn_r.addListener(BtnEventType.OnTouchEnd, this._onMvpBtnRTouchEndHandler, this);
		GuildWarModule.Ins.addListener(GuildWarEventType.MvpInfoUpdate, this._showMvpPanel, this);
		this.maskPanel.on(cc.Node.EventType.TOUCH_END, this._onMaskPanelTouchEndHandle, this);
	}

	//移除监听 界面隐藏时就会调用
	public removeEvents() {
		this.black_bg_node.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this.onBackClick, this);
		this.mvp_btn_l.removeListener(BtnEventType.OnTouchEnd, this._onMvpBtnLTouchEndHandler, this);
		this.mvp_btn_r.removeListener(BtnEventType.OnTouchEnd, this._onMvpBtnRTouchEndHandler, this);
		GuildWarModule.Ins.removeListener(GuildWarEventType.MvpInfoUpdate, this._showMvpPanel, this);
		this.maskPanel.off(cc.Node.EventType.TOUCH_END, this._onMaskPanelTouchEndHandle, this);
	}

	private onBackClick() {
		this.close(true);
	}

	private _mvpGpLocalPos: cc.Vec3 = null;
	private _curMVPShowRound: number = 0;
	private _curMVPShowGuild: number = 0;

	private _onMvpBtnLTouchEndHandler() {
		if (!this._params) {
			return;
		}

		let c2s: GetMvpInfo_GuildWar_C2S = new GetMvpInfo_GuildWar_C2S();
		c2s.guildId = this._params.myGuild.id;
		c2s.round = this._params.round;

		this._curMVPShowRound = c2s.round;
		this._curMVPShowGuild = c2s.guildId;

		this._mvpGpLocalPos = this.root.convertToNodeSpaceAR(this.mvp_btn_l.node.convertToWorldSpaceAR(cc.Vec3.ZERO));

		let mvpInfo = GuildWarModule.Ins.getMvpInfoByRound(c2s.round, c2s.guildId);
		if (mvpInfo) {
			this._showMvpPanel(GuildWarModule.Ins, [c2s.round, c2s.guildId, mvpInfo]);
		} else {
			GuildWarProxy.Ins.GetMvpInfoRequest(c2s, [c2s]);
		}
	}

	private _onMvpBtnRTouchEndHandler() {
		if (!this._params) {
			return;
		}

		let c2s: GetMvpInfo_GuildWar_C2S = new GetMvpInfo_GuildWar_C2S();
		c2s.guildId = this._params.enemyGuild.id;
		c2s.round = this._params.round;

		this._curMVPShowRound = c2s.round;
		this._curMVPShowGuild = c2s.guildId;

		this._mvpGpLocalPos = this.root.convertToNodeSpaceAR(this.mvp_btn_r.node.convertToWorldSpaceAR(cc.Vec3.ZERO));

		let mvpInfo = GuildWarModule.Ins.getMvpInfoByRound(c2s.round, c2s.guildId);
		if (mvpInfo) {
			this._showMvpPanel(GuildWarModule.Ins, [c2s.round, c2s.guildId, mvpInfo]);
		} else {
			GuildWarProxy.Ins.GetMvpInfoRequest(c2s, [c2s]);
		}
	}

	/**
	 * 打开mvp面板
	 * @param target
	 * @param args
	 */
	private _showMvpPanel(target: GuildWarModule, args: [number, number, List<BaseInfo_GameDef_S2C>]) {
		let round = args[0];
		let guildId = args[1];
		if (this._curMVPShowRound != round || this._curMVPShowGuild != guildId) {
			return;
		}

		if (this._mvpGpLocalPos.x > 0) {
			this.mvp_gp.x = this._mvpGpLocalPos.x - 190;
		} else {
			this.mvp_gp.x = this._mvpGpLocalPos.x + 190;
		}
		this.mvp_gp.y = this._mvpGpLocalPos.y;
		this.mvp_gp.opacity = 255;

		if (this.mvp_title.parent) {
			this.mvp_title.removeFromParent();
		}

		this.mvp_gp.destroyAllChildren();

		this.maskPanel.active = true;

		let baseInfo = args[2];
		if (baseInfo?.length > 0) {
			baseInfo.forEach((info: BaseInfo_GameDef_S2C) => {
				let item = cc.instantiate(this.mvp_item);
				item.getChildByName("playerName").getComponent(cc.Label).string = info.name;
				item.getChildByName("player_node").getChildByName("playerHead").getComponent(PlayerHeadDataComponent).data = info;
				this.mvp_gp.addChild(item);
			});
		} else {
			let emptyItem = cc.instantiate(this.mvp_none_item);
			this.mvp_gp.addChild(emptyItem);
		}

		this.mvp_gp.insertChild(this.mvp_title, 0);
	}

	// 触摸点击层，关闭操作框
	private _onMaskPanelTouchEndHandle() {
		this.mvp_gp.opacity = 0;
		this.maskPanel.active = false;
	}

	public updateView(args) {
		// 延迟更新位置
		this._timeId = TimeMgr.Ins.callFew(() => {
			this.content.getComponent(cc.Layout).updateLayout();
			this._timeId = TimeMgr.Ins.callFew(() => {
				this._timeId = -1;

				// 以 this.content.height * 1/2 为居中点
				/**
				 * 当 content 显示时，以 this.content.height * 1/2 为居中点
				 * 当 content 隐藏且 gp_strong 显示时，this.gp_strong.height * 1/2 为居中点
				 * 当 content 和 gp_strong 同时隐藏时，以 某个固定值 为居中点
				 */
				let centerY = 0;

				let isContentShow = false;
				let isStrongShow = false;

				for (let i = 0, len = this.content.children.length; i < len; i++) {
					let chi = this.content.children[i];
					if (chi.active) {
						isContentShow = true;
						break;
					}
				}

				this.content.active = false;

				if (isContentShow) {
					this.content.active = true;
					centerY = this.content.height / 2;
					this._mask.y = centerY;
					this._node_bg_root.y = centerY + 160;
				} else if (isStrongShow) {
					this._mask.y = centerY;
					this._node_bg_root.y = centerY + 220;
				} else {
					// 固定值
					centerY = -120;
					this._mask.y = centerY;
					this._node_bg_root.y = 120;
				}

				this.playMask();
			});
		});
	}

	/**
	 * 播放内容展示动画
	 */
	public playMask() {
		while (this.twList.length > 0) {
			this.twList.shift().stop();
		}

		if (this._params.result == EBattleResult_Battle_Enum.EBattleResultWin) {
			let playWinEff = () => {
				this.win_eff.setCompleteListener(() => {
					this.win_eff.setCompleteListener(null);

					if (this.win_add_eff.isLoaded) {
						this.win_add_eff.play(this.win_add_eff.animation, true, true);
					} else {
						this.win_add_eff.setLoadCompletedHandle(() => {
							this.win_add_eff.setLoadCompletedHandle(null);
							this.win_add_eff.play(this.win_add_eff.animation, true, true);
						});
					}
				});

				CommonEffectUtils.setDagongwanchengShowBone(this.win_eff, "GuildWarResultView");

				this.win_eff.play(this.win_eff.animation, false, true);
			}

			if (this.win_eff.isLoaded) {
				playWinEff();
			} else {
				this.win_eff.setLoadCompletedHandle(() => {
					this.win_eff.setLoadCompletedHandle(null);
					playWinEff();
				});
			}

		} else if (this._params.result == EBattleResult_Battle_Enum.EBattleResultLose) {
			let playLoseEff = () => {
				this.lose_eff.setCompleteListener(() => {
					this.lose_eff.setCompleteListener(null);
					this.lose_add_eff.play(this.lose_add_eff.animation, true, true);
				});
				this.lose_eff.play(this.lose_eff.animation, false, true);
			}

			if (this.lose_eff.isLoaded) {
				playLoseEff();
			} else {
				this.lose_eff.setLoadCompletedHandle(() => {
					this.lose_eff.setLoadCompletedHandle(null);
					playLoseEff();
				});
			}
		} else {
			let drawTw = cc
				.tween(this.draw_img)
				.set({ opacity: 0, scale: 0 })
				.to(0.4, { opacity: 255, scale: 1 }, { easing: cc.easing.backInOut })
				.call(() => {
					this.twList.remove(drawTw);
				})
				.start();
			this.twList.add(drawTw);
		}

		let maskTw = cc
			.tween(this._mask)
			.set({ scaleY: 0 })
			.delay(0.2)
			.to(0.3, { scaleY: 1 })
			.call(() => {
				this.twList.remove(maskTw);
			})
			.start();
		this.twList.add(maskTw);
	}

	private _clearStarTw() {
		while (this._starTween?.length) {
			this._starTween.shift().stop();
		}
	}

	public onClose() {
		this._clearStarTw();

		if (this._timeId > 0) {
			TimeMgr.Ins.remove(this._timeId);
		}

		while (this.twList.length > 0) {
			this.twList.shift().stop();
		}

		super.onClose();
	}
}
