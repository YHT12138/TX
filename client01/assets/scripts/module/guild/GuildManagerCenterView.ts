import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { GuildLevelUpgradeLO } from "../../config/GuildLevelUpgradeLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { MemberItemComp, MemberItemCompData } from "./component/MemberItemComp";
import { GuildApplicantListView } from "./GuildApplicantListView";
import { GuildModule } from "./GuildModule";
import { GuildUpdateNameView } from "./GuildUpdateNameView";
import { GuildUpdateNoticeView } from "./GuildUpdateNoticeView";
import { GuildUpdateRecruitmentView } from "./GuildUpdateRecruitmentView";
import { GuildModuleEventType } from "./types/GuildModuleEventType";
import { TimerManager } from "../../core/manager/TimerManager";
import { GuildOperation_Guild_C2S, EGuildOperationType_Guild_Enum, GuildDetail_Guild_S2C, EGuildPositionType_Guild_Enum, GuildMember_Guild_S2C } from "../../proxy/proto/GuildProto";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildLeaveView } from "./GuildLeaveView";
import { GuildTransferringView } from "./GuildTransferringView";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { GameSpine } from "../../extension/game/GameSpine";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GuildUpdateRecruitmentView2 } from "./GuildUpdateRecruitmentView2";
import { UnlockMgr } from "../../core/utils/UnlockMgr";

// interface RecruitmentTime {
// 	saveTime: number;
// }

/**
 * 管理中心界面
 */
@RefClass
export class GuildManagerCenterView extends GuildBasePanel {
	private _avatarBgImg: GameSprite;
	private _avatarIconImg: GameSprite;
	private _guildLevelLb: cc.Label;
	private _guildNameLb: cc.Label;
	private _changeGuildNameBtn: CommonButtonComponent;
	private guild_player_count_lb: cc.Label;
	// private _guildFightCapLb: cc.Label;
	private _guildDescLb: cc.Label;
	private _changeNoticeBtn: CommonButtonComponent;
	private _expProgressBar: commonProgressBar;
	private _guildMemberListView: ScrollerListComponent<MemberItemCompData>;
	private _btn_close: CommonButtonComponent;
	private _managementBtn: CommonButtonComponent;
	// private _recruitmentBtn: CommonButtonComponent;
	private _applicationBtn: CommonButtonComponent;
	private _quitBtn: CommonButtonComponent;
	private signInBtn: CommonButtonComponent;
	private _operateGp: cc.Node;
	private _operationBtn: cc.Node;
	private _maskPanel: cc.Node;
	private singInCountDownLb: cc.Label;
	private signIn_pro_eff: GameSpine;
	private signIn_btn_eff: GameSpine;
	private fly_eff01: GameSpine;
	private fly_eff02: GameSpine;
	private help_btn: CommonButtonComponent;

	private _module: GuildModule = GuildModule.Ins;

	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildManagerCenterView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._avatarBgImg = this.ResBase.getComponent("avatarBgImg", GameSprite);
		this._avatarIconImg = this.ResBase.getComponent("avatarIconImg", GameSprite);
		this._guildNameLb = this.ResBase.getComponent("guildNameLb", cc.Label);
		this._changeGuildNameBtn = this.ResBase.getComponent("changeGuildNameBtn", CommonButtonComponent);
		this.guild_player_count_lb = this.ResBase.getComponent("guild_player_count_lb", cc.Label);
		// this._guildFightCapLb = this.ResBase.getComponent("guildFightCapLb", cc.Label);
		this._guildDescLb = this.ResBase.getComponent("guildDescLb", cc.Label);
		this._changeNoticeBtn = this.ResBase.getComponent("changeNoticeBtn", CommonButtonComponent);
		this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this._managementBtn = this.ResBase.getComponent("managementBtn", CommonButtonComponent);
		// this._recruitmentBtn = this.ResBase.getComponent("recruitmentBtn", CommonButtonComponent);
		this._applicationBtn = this.ResBase.getComponent("applicationBtn", CommonButtonComponent);
		this.signInBtn = this.ResBase.getComponent("signInBtn", CommonButtonComponent);
		this._quitBtn = this.ResBase.getComponent("quitBtn", CommonButtonComponent);
		this._expProgressBar = this.ResBase.getComponent("contributionProgressBar", commonProgressBar);
		this._guildLevelLb = this.ResBase.getComponent("guildLevelLb", cc.Label);
		this._guildMemberListView = this.ResBase.getComponent("guildMemberListView", ScrollerListComponent);
		this._guildMemberListView.setItemComponent(MemberItemComp);
		this._operateGp = this.ResBase.getNode("operateGp");
		this._operateGp.active = false;
		this._maskPanel = this.ResBase.getNode("maskPanel");
		this._maskPanel.active = false;
		this._operationBtn = this.ResBase.getNode("operationBtn");
		this._operationBtn.getComponent(cc.BlockInputEvents).enabled = false;
		this._operationBtn.removeFromParent();
		this.singInCountDownLb = this.ResBase.getComponent("singInCountDownLb", cc.Label);
		this.signIn_pro_eff = this.ResBase.getComponent("signIn_pro_eff", GameSpine);
		this.signIn_btn_eff = this.ResBase.getComponent("signIn_btn_eff", GameSpine);
		this.fly_eff01 = this.ResBase.getComponent("fly_eff01", GameSpine);
		this.fly_eff02 = this.ResBase.getComponent("fly_eff02", GameSpine);
		this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
	}

	protected addEvents() {
		super.addEvents();
		this._changeGuildNameBtn.addListener(BtnEventType.OnTouchEnd, this._onChangeGuildNameBtnTouchEndHandle, this);
		this._changeNoticeBtn.addListener(BtnEventType.OnTouchEnd, this._onChangeNoticeBtnTouchEndHandle, this);
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandle, this);
		this._managementBtn.addListener(BtnEventType.OnTouchEnd, this._onManagementBtnTouchEndHandle, this);
		// this._recruitmentBtn.addListener(BtnEventType.OnTouchEnd, this._onRecruitmentBtnTouchEndHandle, this);
		this._applicationBtn.addListener(BtnEventType.OnTouchEnd, this._onApplicationBtnTouchEndHandle, this);
		this._quitBtn.addListener(BtnEventType.OnTouchEnd, this._onQuitBtnTouchEndHandle, this);
		this.signInBtn.addListener(BtnEventType.OnTouchEnd, this._onSignInBtnTouchEndHandle, this);
		this._maskPanel.on(cc.Node.EventType.TOUCH_END, this._onMaskPanelTouchEndHandle, this);
		this._operateGp.on(cc.Node.EventType.TOUCH_END, this._onOperateGpTouchEndHandle, this);
		this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);

		this._module.addListener(GuildModuleEventType.GetMemberListRResponse, this._onGetMemberListRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.SetNoticeRResponse, this._onSetNoticeRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.ChangeNameRResponse, this._onChangeNameRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.GetPlayerGuildRResponse, this._onGetPlayerGuildRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.GuildDetailUpdate, this._updateGuildDescInfo, this);
		this._module.addListener(GuildModuleEventType.SelectGuildMemberOperateBtn, this._OnSelectGuildMemberOperateBtnHandler, this);
		this._module.addListener(GuildModuleEventType.GuildDevoteRResponse, this._OnGuildDevoteRResponseHandler, this);

		this.singInCountDownLb.string = TimerManager.Ins.getFormatBySecond1(TimerManager.Ins.getLeftTime([24, 0, 0]));
		this._singInCountDown = TimeMgr.Ins.callInterval(1, () => {
			this.singInCountDownLb.string = TimerManager.Ins.getFormatBySecond1(TimerManager.Ins.getLeftTime([24, 0, 0]));
		});

		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildSignIn, this.signInBtn.node, { scale: 1, x: 32, y: 37 });
		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildApply, this._applicationBtn.node, { scale: 1, x: 32, y: 37 });
	}

	protected removeEvents() {
		super.removeEvents();
		this._changeGuildNameBtn.removeListener(BtnEventType.OnTouchEnd, this._onChangeGuildNameBtnTouchEndHandle, this);
		this._changeNoticeBtn.removeListener(BtnEventType.OnTouchEnd, this._onChangeNoticeBtnTouchEndHandle, this);
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandle, this);
		this._managementBtn.removeListener(BtnEventType.OnTouchEnd, this._onManagementBtnTouchEndHandle, this);
		// this._recruitmentBtn.removeListener(BtnEventType.OnTouchEnd, this._onRecruitmentBtnTouchEndHandle, this);
		this._applicationBtn.removeListener(BtnEventType.OnTouchEnd, this._onApplicationBtnTouchEndHandle, this);
		this._quitBtn.removeListener(BtnEventType.OnTouchEnd, this._onQuitBtnTouchEndHandle, this);
		this.signInBtn.removeListener(BtnEventType.OnTouchEnd, this._onSignInBtnTouchEndHandle, this);
		this._maskPanel.off(cc.Node.EventType.TOUCH_END, this._onMaskPanelTouchEndHandle, this);
		this._operateGp.off(cc.Node.EventType.TOUCH_END, this._onOperateGpTouchEndHandle, this);
		this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);

		this._module.removeListener(GuildModuleEventType.GetMemberListRResponse, this._onGetMemberListRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.SetNoticeRResponse, this._onSetNoticeRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.ChangeNameRResponse, this._onChangeNameRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.GetPlayerGuildRResponse, this._onGetPlayerGuildRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.GuildDetailUpdate, this._updateGuildDescInfo, this);
		this._module.removeListener(GuildModuleEventType.SelectGuildMemberOperateBtn, this._OnSelectGuildMemberOperateBtnHandler, this);
		this._module.removeListener(GuildModuleEventType.GuildDevoteRResponse, this._OnGuildDevoteRResponseHandler, this);

		TimeMgr.Ins.remove(this._singInCountDown);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildSignIn);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildApply);
	}

	/**返回 */
	private _onBackBtnTouchEndHandle() {
		this.close();
	}

	// 打开修改蝶屋名字界面
	private _onChangeGuildNameBtnTouchEndHandle() {
		UIMgr.Ins.open(GuildUpdateNameView, UILayerType.View);
	}

	// 打开修改公告界面
	private _onChangeNoticeBtnTouchEndHandle() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.GuildNotice, true).allow)
			UIMgr.Ins.open(GuildUpdateNoticeView, UILayerType.View);
	}

	// 打开管理界面
	private _onManagementBtnTouchEndHandle() {
		// UIMgr.Ins.open(GuildUpdateRecruitmentView, UILayerType.View);
		UIMgr.Ins.open(GuildUpdateRecruitmentView2, UILayerType.View);
	}

	// // 招募
	// private _onRecruitmentBtnTouchEndHandle() {
	// 	let lastcd_str = UserCacheMgr.Ins.getData<RecruitmentTime>("GuildInviteTime");
	// 	let lastcd = lastcd_str ? lastcd_str.saveTime : 0;
	// 	let cur = TimerManager.Ins.getServerTime();
	// 	let cd = parseInt(ConstLO.get("GuildInviteCD").constValue);
	// 	if (lastcd + cd <= cur) {
	// 		let inviteContent = this._module.playerGuildDetail.guild.inviteContent;

	// 		let c2s: SendMessage_Chat_C2S = new SendMessage_Chat_C2S();
	// 		c2s.channelType = EChatChannelType_Chat_Enum.SameServer;
	// 		c2s.playerId = 0; // 零表示全体
	// 		c2s.content = `%s${inviteContent}%s`;
	// 		c2s.checkType = EChatSendCheckType_Chat_Enum.None;
	// 		c2s.params = JSON.stringify([
	// 			[EChatJumpType_Chat_Enum.ShowInfo, this._module.playerGuildDetail.guild.name, this._module.playerGuild.guildId, EEntityType_Common_Enum.EEntityTypeGuild],
	// 			[EChatJumpType_Chat_Enum.JumpModule, ">>申请加入", this._module.playerGuild.guildId, MODULE_Common_Enum.GuildHall],
	// 		]);
	// 		ChatProxy.Ins.SendMessageRequest(c2s, []);
	// 	} else {
	// 		PopMgr.Ins.show(`邀请信息每${cd / 60}分钟可发送一次，暂时无法发送`);
	// 	}
	// }

	// 打开申请界面
	private _onApplicationBtnTouchEndHandle() {
		UIMgr.Ins.open(GuildApplicantListView, UILayerType.View);
	}

	// 退出蝶屋
	private _onQuitBtnTouchEndHandle() {
		// let array = new Array();
		// array.push({ text: `退出蝶屋`, style: { size: 28 } });
		// array.push({ text: `\n（退出蝶屋就不影响个人获得的蝶屋币）`, style: { size: 24 } });
		// array.push({ text: `\n1.退出蝶屋将清空您在本蝶屋的历时活跃度`, style: { size: 24 } });
		// array.push({ text: `\n2.退出蝶屋后1小时内无法加入/ 创建新的蝶屋`, style: { size: 24 } });
		// array.push({ text: `\n3.退出蝶屋后若该蝶屋无剩余成员将自动解锁`, style: { size: 24 } });
		// array.push({ text: `\n4.退出蝶屋后将有可能当天无法参加蝶屋相关副本/活动`, style: { size: 24 } });
		// array.push({ text: `\n5.退出蝶屋后将训练基地的技能将会失效，从新加入/创建生效`, style: { size: 24 } });
		// UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
		// 	commonTips: array,
		// 	clickCB: (ret: { type: number }) => {
		// 		if (ret.type) {
		// 			let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
		// 			c2s.operationType = EGuildOperationType_Guild_Enum.Quit;
		// 			c2s.id = this._module.playerGuildDetail.guild.id;
		// 			GuildProxy.Ins.GuildOperationRequest(c2s, []);
		// 		}
		// 	},
		// });

		UIMgr.Ins.open(GuildLeaveView, UILayerType.View);
	}

	/**
	 * 签到
	 */
	private _onSignInBtnTouchEndHandle() {
		if (this._module.playerGuild.hDevoteTimes > 0) {
			PopMgr.Ins.show(i18n("今日您已进行过签到，明天再来吧！"));
			return;
		}

		// 签到成功，播放特效
		let playSignInEff = () => {
			this.signIn_btn_eff.play(this.signIn_btn_eff.animation, false, true);
			this.signIn_btn_eff.setCompleteListener(() => {
				this.signIn_btn_eff.setCompleteListener(null);
				this.signIn_btn_eff.node.active = false;
			});
		}
		this.signIn_btn_eff.node.active = true;
		if (this.signIn_btn_eff.isLoaded) {
			playSignInEff();
		} else {
			this.signIn_btn_eff.setLoadCompletedHandle(() => {
				this.signIn_btn_eff.setLoadCompletedHandle(null);
				playSignInEff();
			});
		}


		let flyCb = () => {
			let playSignProEff = () => {
				this.signIn_pro_eff.setCompleteListener(() => {
					this.signIn_pro_eff.setCompleteListener(null);
					this.signIn_pro_eff.node.active = false;
					GuildProxy.Ins.GuildDevoteRequest([]);
				});
				this.signIn_pro_eff.play(this.signIn_pro_eff.animation, false, true);
			}
			this.signIn_pro_eff.node.active = true;
			if (this.signIn_pro_eff.isLoaded) {
				playSignProEff();
			} else {
				this.signIn_pro_eff.setLoadCompletedHandle(() => {
					this.signIn_pro_eff.setLoadCompletedHandle(null);
					playSignProEff();
				});
			}
		};

		if (this._module.playerGuild.position >= EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter) {
			let playFly2Eff = () => {
				this.fly_eff02.play(this.fly_eff02.animation, false, true);
				this.fly_eff02.setCompleteListener(() => {
					this.fly_eff02.node.active = false;
					this.fly_eff02.setCompleteListener(null);

					flyCb();
				});
			}
			this.fly_eff02.node.active = true;
			if (this.fly_eff02.isLoaded) {
				playFly2Eff();
			} else {
				this.fly_eff02.setLoadCompletedHandle(() => {
					this.fly_eff02.setLoadCompletedHandle(null);
					playFly2Eff();
				});
			}
		} else {
			let platFly1Fff = () => {
				this.fly_eff01.play(this.fly_eff01.animation, false, true);
				this.fly_eff01.setCompleteListener(() => {
					this.fly_eff01.node.active = false;
					this.fly_eff01.setCompleteListener(null);

					flyCb();
				});
			}
			this.fly_eff01.node.active = true;
			if (this.fly_eff01.isLoaded) {
				platFly1Fff();
			} else {
				this.fly_eff01.setLoadCompletedHandle(() => {
					this.fly_eff01.setLoadCompletedHandle(null);
					platFly1Fff();
				});
			}
		}
	}

	// 触摸点击层，关闭操作框
	private _onMaskPanelTouchEndHandle() {
		this.switchOperationGp(false);
	}

	private _onOperateGpTouchEndHandle(e: cc.Event.EventTouch) {
		let touchIndex: number = this._operateGp.children.indexOf(e.target);
		if (touchIndex != -1) {
			this.switchOperationGp(false);

			let data = this._curSelectMemberItem.data;
			let type = this._operationTypeList[touchIndex];

			if (type === EGuildOperationType_Guild_Enum.Transfer) {
				// let array = new Array();
				// array.push({ text: `转让蝶屋`, style: { size: 28 } });
				// array.push({ text: `\n确认将蝶屋装让给${data.baseInfo.name}吗？`, style: { size: 24 } });
				// array.push({ text: `\n（转让会长后自动降职为成员）`, style: { size: 24 } });
				// UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
				// 	commonTips: array,
				// 	clickCB: (ret: { type: number }) => {
				// 		if (ret.type) {
				// 			let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
				// 			c2s.operationType = type;
				// 			c2s.id = data.baseInfo.playerId;
				// 			GuildProxy.Ins.GuildOperationRequest(c2s, [c2s, data]);
				// 		}
				// 	},
				// });

				UIMgr.Ins.open(GuildTransferringView, UILayerType.View, data);
			} else {
				let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
				c2s.operationType = type;
				c2s.id = data.baseInfo.playerId;
				GuildProxy.Ins.GuildOperationRequest(c2s, [c2s, data]);
			}
		}
	}

	private _onGetMemberListRResponseHandle() {
		this._updateMemberList();
	}

	private _onGetPlayerGuildRResponseHandle() {
		this._updateBtn();
	}

	/**
	 * 设置蝶屋公告回调
	 */
	private _onSetNoticeRResponseHandle() {
		if (!this._module.playerGuildDetail) {
			return;
		}
		let guildDetail: GuildDetail_Guild_S2C = this._module.playerGuildDetail;
		let guild = guildDetail.guild;
		this._setGuildDesc(guild.notice);
	}

	/**
	 * 设置名字回调
	 */
	private _onChangeNameRResponseHandle() {
		if (!this._module.playerGuildDetail) {
			return;
		}
		let guildDetail: GuildDetail_Guild_S2C = this._module.playerGuildDetail;
		let guild = guildDetail.guild;
		this._guildNameLb.string = guild.name;
	}

	/**
	 * 玩法说明界面
	 */
	private _onHelpBtnTouchEndHandler() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.Guild,
			worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.PopTip, vo);
	}

	public initRunData() {
		super.initRunData();

		this._isClose = false;

		GuildProxy.Ins.GetMemberListRequest([]);
		this._updateMemberList();
		this._updateGuildDescInfo();
		this._updateBtn();

		this.signIn_pro_eff.node.active = false;
		this.signIn_btn_eff.node.active = false;
		this.fly_eff01.node.active = false;
		this.fly_eff02.node.active = false;

		UIUtils.setGrey(this.signInBtn.node, this._module.playerGuild.hDevoteTimes > 0);
		this.singInCountDownLb.node.active = this._module.playerGuild.hDevoteTimes > 0;
	}

	private _updateBtn() {
		// 修改公告、名字按钮
		this._changeNoticeBtn.node.active = false;
		this._changeGuildNameBtn.node.active = false;
		if (this._module.playerGuild.position >= EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident) {
			this._changeNoticeBtn.node.active = true;
			this._changeGuildNameBtn.node.active = true;
		}
		// 申请按钮，招募按钮
		this._applicationBtn.node.active = false;
		// this._recruitmentBtn.node.active = false;
		this._managementBtn.node.active = false;
		if (this._module.playerGuild.position >= EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter) {
			this._applicationBtn.node.active = true;
			// this._recruitmentBtn.node.active = true;
			this._managementBtn.node.active = true;
		}
	}

	/**
	 * 更新顶部蝶屋描述信息
	 */
	private _updateGuildDescInfo() {
		if (!this._module.playerGuildDetail) {
			return;
		}
		let guildDetail: GuildDetail_Guild_S2C = this._module.playerGuildDetail;

		let guild = guildDetail.guild;
		let guildCurLevelUpgradeConf: GuildLevelUpgradeLO = GuildLevelUpgradeLO.get(guild.level);
		this._guildLevelLb.string = guild.level + "";
		this._guildNameLb.string = guild.name + "";
		this.guild_player_count_lb.string = `${guild.num}/${guildCurLevelUpgradeConf.mLimit}`;
		// this._guildFightCapLb.string = guild.fightCap + "";
		this._setGuildDesc(guild.notice);
		this._avatarIconImg.source = guild.avatar ? `guild/ui/guild/${guild.avatar}` : "guild/ui/guild/gonghui_img_qizi1";
		this._avatarBgImg.source = guild.icon ? `guild/ui/guild/${guild.icon}` : "guild/ui/guild/gonghui_img_tuan1";

		let exp = guildDetail.exp;
		this._expProgressBar.maxValue = guildCurLevelUpgradeConf.exp;
		this._expProgressBar.curValue = exp;
	}

	private _setGuildDesc(notice: string) {
		if (notice == "" || notice == null) {
			notice = i18n("这个蝶屋长很懒什么都没留下。");
		}
		this._guildDescLb.string = notice;
	}

	// 记录操作按钮的类型，index为按钮的index
	private _operationTypeList: number[] = [];
	// 当前操作的成员
	private _curSelectMemberItem: MemberItemComp;

	private OperationName = {
		[EGuildOperationType_Guild_Enum.Transfer]: "转让蝶屋长",
		[EGuildOperationType_Guild_Enum.AppointVice]: "任命副屋长",
		[EGuildOperationType_Guild_Enum.RelieveVice]: "降为成员", // 解除副屋长
		[EGuildOperationType_Guild_Enum.AppointPresbyter]: "任命长老",
		[EGuildOperationType_Guild_Enum.RelievePresbyter]: "降为成员", // 解除长老
		[EGuildOperationType_Guild_Enum.TickOut]: "踢出蝶屋",
	};

	/**
	 * 操作成员
	 * @param target
	 * @param args
	 */
	private _OnSelectGuildMemberOperateBtnHandler(target: GuildModule, args: any[]) {
		this._curSelectMemberItem = null;

		this._curSelectMemberItem = args[0];
		if (!this._operateGp.active) {
			this._operationTypeList.length = 0;

			let data = this._curSelectMemberItem.data;
			switch (this._module.playerGuild.position) {
				// 我是会长
				case EGuildPositionType_Guild_Enum.EGuildPositionTypePresident: {
					if (data.position == EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident) {
						// 点击对象是副会长
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.Transfer);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.AppointPresbyter);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.RelieveVice);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.TickOut);
					} else if (data.position == EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter) {
						// 点击对象是长老
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.Transfer);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.AppointVice);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.RelievePresbyter);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.TickOut);
					} else if (data.position == EGuildPositionType_Guild_Enum.EGuildPositionTypeOridinary) {
						// 点击对象是普通成员
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.Transfer);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.AppointVice);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.AppointPresbyter);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.TickOut);
					}
					break;
				}
				// 我是副会长
				case EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident: {
					if (data.position >= EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident) {
						// 点击对象是会长、副会长
						PopMgr.Ins.show(i18n("你无权限进行此操作"));
						return;
					} else if (data.position == EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter) {
						// 点击对象是长老
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.RelievePresbyter);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.TickOut);
					} else if (data.position == EGuildPositionType_Guild_Enum.EGuildPositionTypeOridinary) {
						// 点击对象是普通成员
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.AppointPresbyter);
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.TickOut);
					}
					break;
				}
				// 我是长老
				case EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter: {
					if (data.position >= EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter) {
						// 点击对象是会长、副会长、长老
						PopMgr.Ins.show(i18n("你无权限进行此操作"));
						return;
					} else if (data.position == EGuildPositionType_Guild_Enum.EGuildPositionTypeOridinary) {
						// 点击对象是普通成员
						this._operationTypeList.push(EGuildOperationType_Guild_Enum.TickOut);
					}
					break;
				}
			}

			this._operateGp.removeAllChildren();
			this._operationTypeList.forEach((type: number) => {
				let btn = cc.instantiate(this._operationBtn);
				let btnComp = btn.getComponent(CommonButtonComponent);
				btnComp.label.string = i18n(this.OperationName[type]);
				btn.active = true;
				this._operateGp.addChild(btn);
			});
			this.switchOperationGp(true);
		} else {
			this.switchOperationGp(false);
		}
	}

	private _singInCountDown: number = -1;
	private _OnGuildDevoteRResponseHandler() {
		UIUtils.setGrey(this.signInBtn.node, this._module.playerGuild.hDevoteTimes > 0);
		this.singInCountDownLb.node.active = this._module.playerGuild.hDevoteTimes > 0;
	}

	private switchOperationGp(show: boolean) {
		if (show) {
			// 显示操作框时。将点击层、操作框 add到根节点，
			this._maskPanel.active = true;
			this._operateGp.active = true;

			let posInSrc = this.root.convertToNodeSpaceAR(this._curSelectMemberItem.node.convertToWorldSpaceAR(this._curSelectMemberItem.openOperationBtn.node.position));
			// posInSrc.x -= this._curSelectMemberItem.openOperationBtn.node.width / 4 + this._operateGp.width / 2;
			// posInSrc.y -= this._curSelectMemberItem.openOperationBtn.node.height / 4;
			// this._operateGp.position = posInSrc;

			posInSrc.y -= 30;
			this._operateGp.y = posInSrc.y;
		} else {
			// 隐藏操作框时。将点击层、操作框 add到本节点
			this._maskPanel.active = false;
			this._operateGp.active = false;
		}
	}

	/**
	 * 更新列表
	 */
	private _updateMemberList() {
		this._guildMemberListView.dataProvider = this._module.memberList
			.sort((guild01: GuildMember_Guild_S2C, guild02: GuildMember_Guild_S2C) => {
				if (guild01.baseInfo.offlineTime == 0 && guild02.baseInfo.offlineTime == 0) {
					if (guild02.position != guild01.position) {
						return guild02.position - guild01.position;
					} else {
						return guild02.baseInfo.fightCap - guild01.baseInfo.fightCap;
					}
				} else if (guild01.baseInfo.offlineTime == 0 && guild02.baseInfo.offlineTime != 0) {
					return -1;
				} else if (guild01.baseInfo.offlineTime != 0 && guild02.baseInfo.offlineTime == 0) {
					return 1;
				} else {
					return guild02.baseInfo.offlineTime - guild01.baseInfo.offlineTime;
				}
			})
			.getArray();
	}

	private _isClose: boolean = false;

	protected onClose() {
		super.onClose();
		if (this._isClose) {
			return;
		}
		this._isClose = true;

		if (this.signIn_btn_eff) {
			this.signIn_btn_eff.setCompleteListener(null);
			this.signIn_pro_eff.setCompleteListener(null);
		}

		if (this.fly_eff01) {
			this.fly_eff01.setCompleteListener(null);
		}

		if (this.fly_eff02) {
			this.fly_eff02.setCompleteListener(null);
		}
	}
}
