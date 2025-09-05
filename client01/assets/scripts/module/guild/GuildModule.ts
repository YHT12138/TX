import { UnlockMgr, UnlockMgrLockType } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { PlayerModule } from "../player/PlayerModule";
import { GuildModuleEventType } from "./types/GuildModuleEventType";
import { View } from "../../extension/view/compoment/View";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { MODULE_Common_Enum, UnlockType_Common_Enum } from "../../proxy/proto/CommonProto";
import { GuildBaseInfo_GameDef_S2C, GuildSkillCoreInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { Apply_Guild_S2C, EGuildOperationType_Guild_Enum, EGuildPositionType_Guild_Enum, EGuildUpdateType_Guild_Enum, GuildAvatarIconEx_Guild_S2C, GuildCondition_Guild_Enum, GuildDetail_Guild_S2C, GuildMember_Guild_S2C, GuildOperationR_Guild_S2C, GuildOperation_Guild_C2S, GuildUpdateP_Guild_S2C, PlayerGuild_Guild_S2C, SGuildActionLog_Guild_S2C } from "../../proxy/proto/GuildProto";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { GuildMainView } from "./GuildMainView";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { GuildApplicationView } from "./GuildApplicationView";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { GetGuildTranscriptDetailInfo_GuildTranscript_C2S, GuildTranscriptBossInfo_GuildTranscript_S2C, GuildTranscriptInfo_GuildTranscript_S2C } from "../../proxy/proto/GuildTranscriptProto";
import { GuildTranscriptProxy } from "../../proxy/proxy/GuildTranscriptProxy";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleModule } from "../battle/BattleModule";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { GuildTranscriptMainView } from "./GuildTranscriptMainView";
import { GuildSkillProxy } from "../../proxy/proxy/GuildSkillProxy";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { GuildSkillLO } from "../../config/GuildSkillLO";
import { HeroProfessionType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EntityGetWayType } from "../common/entites/types/EntityGetWayType";
import { WalletModule } from "../wallet/WalletModule";
import { GuildTranscriptLO } from "../../config/GuildTranscriptLO";
import { CommonModule } from "../common/CommonModule";
import { GuildCondType } from "./types/GuildType";
import { GuildIconLO } from "../../config/GuildIconLO";
import { GuildAvatarLO } from "../../config/GuildAvatarLO";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { ConstLO } from "../../config/ConstLO";
import { ActivityModule } from "../activity/ActivityModule";
import { Act365DataType } from "../activity/types/ActivityClientEnum";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";

@RefClass
@MVCRegister
export class GuildModule extends BaseModule<GuildModuleEventType> {
	public static readonly JuniorMaxType: number = 8;

	private static _instance: GuildModule;
	private constructor() {
		super();
	}

	public static get Ins() {
		if (!GuildModule._instance) {
			GuildModule._instance = new GuildModule();
		}
		return GuildModule._instance;
	}

	onEnterGame() {
		this.getGuildBaseInfo();

		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._onChallagenInfoUpdateHandler, this);

		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onActDataUpdate, this);

		// start 战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = this.openSeasonArenaMainView.bind(this);
		newBattleConfig.isModal = true;
		newBattleConfig.name = i18n("蝶屋boss");
		newBattleConfig.getCampFightCap = (camp) => {
			let cfg = this.getCurBossCfg();
			return cfg ? cfg.fightCapacity : 0;
		};
		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeGuildTranscript, newBattleConfig);
		// end

		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Guild, this.jumpToGuild);

		// 红点
		NoticeMgr.Ins.setChildType(NoticeType.GuildMain, [NoticeType.GuildManager, NoticeType.GuildBoss, NoticeType.GuildSkill, NoticeType.GuildRedEnvelope]);
		NoticeMgr.Ins.registerCB(NoticeType.GuildMain, this._checkGuildMainRp, this);
		NoticeMgr.Ins.setChildType(NoticeType.GuildManager, [NoticeType.GuildSignIn, NoticeType.GuildApply]);
		NoticeMgr.Ins.registerCB(NoticeType.GuildSignIn, this._checkGuildSignRP, this);
		NoticeMgr.Ins.registerCB(NoticeType.GuildApply, this._checkGuildApplyRP, this);
		NoticeMgr.Ins.registerCB(NoticeType.GuildBoss, this._checkGuildBossRP, this);
		NoticeMgr.Ins.setChildType(NoticeType.GuildSkill, [NoticeType.GuildWarriorSkill, NoticeType.GuildEnchanterSkill, NoticeType.GuildAssassinatorSkill, NoticeType.GuildPastorSkill, NoticeType.GuildAssistorSkill, NoticeType.GuildShooterSkill]);
		NoticeMgr.Ins.registerCB(NoticeType.GuildWarriorSkill, this._checkGuildWarriorSkillRP, this);
		NoticeMgr.Ins.registerCB(NoticeType.GuildEnchanterSkill, this._checkGuildEnchanterSkillRP, this);
		NoticeMgr.Ins.registerCB(NoticeType.GuildAssassinatorSkill, this._checkGuildAssassinatorSkillRP, this);
		NoticeMgr.Ins.registerCB(NoticeType.GuildPastorSkill, this._checkGuildPastorSkillRP, this);
		NoticeMgr.Ins.registerCB(NoticeType.GuildAssistorSkill, this._checkGuildAssistorSkillRP, this);
		NoticeMgr.Ins.registerCB(NoticeType.GuildShooterSkill, this._checkGuildShooterSkillRP, this);
		NoticeMgr.Ins.registerCB(NoticeType.GuildRedEnvelope, this._checkGuildRedEnvelopeRP, this);

		// 预处理蝶屋技能配置
		GuildSkillLO.store.getValues().forEach((conf: GuildSkillLO) => {
			let proDic = this.guildSkillCfg.getValue(conf.professionType);
			if (proDic) {
				let typeDic = proDic.getValue(conf.type);
				if (typeDic) {
					typeDic.add(conf.level, conf);
				} else {
					let typeDic = new Dictionary<number, GuildSkillLO>();
					typeDic.add(conf.level, conf);
					proDic.add(conf.type, typeDic);
				}
			} else {
				let typeDic = new Dictionary<number, GuildSkillLO>();
				typeDic.add(conf.level, conf);
				let proDic = new Dictionary<number, Dictionary<number, GuildSkillLO>>();
				proDic.add(conf.type, typeDic);
				this.guildSkillCfg.add(conf.professionType, proDic);
			}
		});

		// // 监听材料变化
		// this.guildSkillCfg
		// 	.getValueByIndex(0)
		// 	.getValueByIndex(0)
		// 	.getValueByIndex(0)
		// 	.costs.entites.forEach((loader: IEntityDataLoader) => {
		// 		WalletModule.Ins.addListener(loader.code, this._matUpdateHandler, this);
		// 	});

		// 改成监听公会币更新
		WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeDevote, this._matUpdateHandler, this);

		this._initNoticeStore();

		this.addListener(GuildModuleEventType.GetPlayerGuildRResponse, this._onGetPlayerGuildRResponseHandle, this);
	}

	onExitGame() {
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._onChallagenInfoUpdateHandler, this);
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.Guild, this.jumpToGuild);
		BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeGuildTranscript);

		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onActDataUpdate, this);

		NoticeMgr.Ins.removeCB(NoticeType.GuildSignIn);
		NoticeMgr.Ins.removeCB(NoticeType.GuildApply);
		NoticeMgr.Ins.removeCB(NoticeType.GuildBoss);
		NoticeMgr.Ins.removeCB(NoticeType.GuildWarriorSkill);
		NoticeMgr.Ins.removeCB(NoticeType.GuildEnchanterSkill);
		NoticeMgr.Ins.removeCB(NoticeType.GuildAssassinatorSkill);
		NoticeMgr.Ins.removeCB(NoticeType.GuildPastorSkill);
		NoticeMgr.Ins.removeCB(NoticeType.GuildAssistorSkill);
		NoticeMgr.Ins.removeCB(NoticeType.GuildShooterSkill);
		NoticeMgr.Ins.removeCB(NoticeType.GuildRedEnvelope);

		// 清除数据
		this.clearGuildCache();

		if (this.guildSkillCfg.length > 0) {
			// // 监听材料变化
			// this.guildSkillCfg
			// 	.getValueByIndex(0)
			// 	.getValueByIndex(0)
			// 	.getValueByIndex(0)
			// 	.costs.entites.forEach((loader: IEntityDataLoader) => {
			// 		WalletModule.Ins.removeListener(loader.code, this._matUpdateHandler, this);
			// 	});

			this.guildSkillCfg.clear();
		}

		// 改成监听公会币更新
		WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeDevote, this._matUpdateHandler, this);

		this.removeListener(GuildModuleEventType.GetPlayerGuildRResponse, this._onGetPlayerGuildRResponseHandle, this);
	}

	public clearGuildCache() {
		this.recordOpenView?.clear();
		this.skillList = this._skillList?.clear();
		this.resetNum = 0;
		this.guildInfo = this._guildInfo?.clear();
		this.playerGuild = undefined;
		this.playerGuildDetail = undefined;
		this._guildIdMap2myselfApplicationGuild?.clear();
		this.memberList = this._memberMap?.clear().getValues();
		this.applyList = this._applyList?.clear();
		this.logL?.clear();
		this.isFromChat = false;
		this._guildTranscriptInfo = undefined;
		this._guildTranscriptbossInfoStore?.clear();
		this._oldPlayerGuildInfo = undefined;
	}

	onLoad() {
		UnlockMgr.Ins.registerGetKeyFunc(UnlockMgrLockType.GuildLevel, this.getGuildLevel, this)
	}

	getGuildLevel() {
		if (!this.isJoinGuild()) {
			return -1
		}
		return this.playerGuildDetail?.guild?.level || 0
	}

	onUpdateData() {
		if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Guild, false).allow) {
			return;
		}
		GuildProxy.Ins.GetPlayerGuildRequest([]);
		this.isJoinGuild() && GuildTranscriptProxy.Ins.GetGuildTranscriptInfoRequest([]);
	}

	jumpToGuild() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
		if (GuildModule.Ins.isJoinGuild()) {
			UIMgr.Ins.open(GuildMainView, UILayerType.View);
		} else {
			UIMgr.Ins.open(GuildApplicationView, UILayerType.View);
		}
	}

	private _onActDataUpdate(source: any, args: any[]) {
		let code = args[0];
		if (this.redEnvelopeActCode == code) {
			NoticeMgr.Ins.updateNotice(NoticeType.GuildRedEnvelope);
		}
	}

	private _onGetPlayerGuildRResponseHandle() {
		if (this._oldPlayerGuildInfo && this._oldPlayerGuildInfo.position != EGuildPositionType_Guild_Enum.EGuildPositionTypeNone) {
			if (this.playerGuild?.position === EGuildPositionType_Guild_Enum.EGuildPositionTypeNone) {
				// 被踢出公会
				this.clearGuildCache();
				this.getGuildBaseInfo();
				this.dispatchEvent(GuildModuleEventType.GuildTickOut);
			}
		}
	}

	/**
	 * 打开世界boss主界面
	 */
	private openSeasonArenaMainView() {
		if (!UIMgr.Ins.isOpen(GuildTranscriptMainView)) {
			UIMgr.Ins.closeByLayerType(UILayerType.View);
			UIMgr.Ins.open(GuildTranscriptMainView, UILayerType.View);
		}
	}
	/**
	 * 挂机信息更新
	 * @param target
	 * @param args
	 */
	private _onChallagenInfoUpdateHandler(target: PlayerModule, args: any[]) {
		if (this._playerGuild) {
			return;
		}

		this.getGuildBaseInfo();
	}

	/**
	 * 技能升级消耗材料变化
	 */
	private _matUpdateHandler() {

		if (this._guildDevoteNum == 0) {
			this._guildDevoteNum = WalletModule.Ins.getCurrency(EPropertyType_Property_Enum.EPropertyTypeDevote);
			this._isGuildDevoteAdd = true;
			this.hasCloseGuildSkillView = false;
		} else {
			let curGuildDevoteNum = WalletModule.Ins.getCurrency(EPropertyType_Property_Enum.EPropertyTypeDevote);
			let guildDevoteNum = this._guildDevoteNum;
			this._guildDevoteNum = curGuildDevoteNum;
			if (curGuildDevoteNum <= guildDevoteNum) {
				if (this.hasCloseGuildSkillView) {
					// 原本是“已关闭”的状态，则不需要显示红点
					this._isGuildDevoteAdd = false;
				} else {
					// 原本是“未关闭”的状态，虽然货币减少，但是还是需要检测红点
					this._isGuildDevoteAdd = true; // 假装货币增加
				}
			} else {
				this._isGuildDevoteAdd = true; // 货币增加
				this.hasCloseGuildSkillView = false;
			}
		}

		this.skillRpCheck();
	}

	public skillRpCheck() {
		NoticeMgr.Ins.updateNotice(NoticeType.GuildWarriorSkill);
		NoticeMgr.Ins.updateNotice(NoticeType.GuildEnchanterSkill);
		NoticeMgr.Ins.updateNotice(NoticeType.GuildAssassinatorSkill);
		NoticeMgr.Ins.updateNotice(NoticeType.GuildPastorSkill);
		NoticeMgr.Ins.updateNotice(NoticeType.GuildAssistorSkill);
		NoticeMgr.Ins.updateNotice(NoticeType.GuildShooterSkill);
	}

	public updateGuildDevoteNum() {
		this._guildDevoteNum = WalletModule.Ins.getCurrency(EPropertyType_Property_Enum.EPropertyTypeDevote);
	}

	// 默认宣言库
	private _noticeStore: List<string> = new List<string>();

	/**
	 * 初始化宣言库
	 */
	private _initNoticeStore() {
		this._noticeStore.clear();
		this._noticeStore.add(i18n("请你不要再等待，不要再徘徊， 请加入我们的联盟！"));
		this._noticeStore.add(i18n("勇夺全服联盟第一，一起用双手成就自己的梦想。"))
		this._noticeStore.add(i18n("没有永恒的游戏，只有永恒的朋友。"))
	}

	/**
	 * 随机获取宣言
	 * @returns
	 */
	public getNoticeRandom(): string {
		return this._noticeStore.getRandom();
	}

	/**获取蝶屋基础信息 */
	public getGuildBaseInfo() {
		if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Guild, false).allow) {
			return;
		}

		GuildProxy.Ins.GetGuildListRequest([]);
		GuildProxy.Ins.GetApplyGuildRequest([]);
		GuildProxy.Ins.GetPlayerGuildRequest([]);
	}

	// 记录当前打开的界面
	public recordOpenView: List<View> = new List<View>();

	// 工会中的技能信息
	private _skillList: List<GuildSkillCoreInfo_GameDef_S2C> = new List<GuildSkillCoreInfo_GameDef_S2C>();
	public set skillList(skillList: List<GuildSkillCoreInfo_GameDef_S2C>) {
		skillList = skillList ?? new List<GuildSkillCoreInfo_GameDef_S2C>();

		skillList.forEach((info: GuildSkillCoreInfo_GameDef_S2C) => {
			info.skill = JSON.parse(info.skill);
		});
		this._skillList = skillList;

		// if (this._isGuildDevoteAdd) {
		// this.hasCloseGuildSkillView = false;
		this.skillRpCheck();
		// }
	}
	public get skillList(): List<GuildSkillCoreInfo_GameDef_S2C> {
		return this._skillList;
	}

	private _resetNum: number = 0;
	public set resetNum(resetNum: number) {
		this._resetNum = resetNum;
	}
	public get resetNum() {
		return this._resetNum;
	}

	private _redEnvelopeActCode: number;
	/**红包活动code */
	public get redEnvelopeActCode(): number {
		if (!this._redEnvelopeActCode) {
			this._redEnvelopeActCode = +ConstLO.get('RedWrapActivityCode').constValue;
		}
		return this._redEnvelopeActCode;
	}

	// 工会列表
	private _guildInfo: List<GuildBaseInfo_GameDef_S2C> = new List<GuildBaseInfo_GameDef_S2C>();
	public set guildInfo(guildInfo: List<GuildBaseInfo_GameDef_S2C>) {
		if (!guildInfo) {
			return;
		}

		// 剔除已经申请了的工会
		let i = 0;
		while (i < guildInfo.length) {
			if (this._guildIdMap2myselfApplicationGuild.contains(guildInfo.get(i).id)) {
				guildInfo.removeAt(i);
			} else {
				i++;
			}
		}

		this._guildInfo = guildInfo;
	}
	public get guildInfo(): List<GuildBaseInfo_GameDef_S2C> {
		if (0 === this._guildInfo.length) {
			GuildProxy.Ins.GetGuildListRequest([]);
		}
		return this._guildInfo;
	}
	// 个人在工会中的信息
	private _oldPlayerGuildInfo: PlayerGuild_Guild_S2C = undefined;
	private _playerGuild: PlayerGuild_Guild_S2C = undefined;
	public set playerGuild(playerGuild: PlayerGuild_Guild_S2C) {
		this._oldPlayerGuildInfo = this._playerGuild;
		this._playerGuild = playerGuild;

		if (this.isJoinGuild()) {
			GuildProxy.Ins.GetMemberListRequest([]);
			(!this._skillList || this._skillList.length == 0) && GuildSkillProxy.Ins.GetGuildSkillInfoRequest([]);
			!this._guildTranscriptInfo && GuildTranscriptProxy.Ins.GetGuildTranscriptInfoRequest([]);
			(!this.logL || this.logL.length == 0) && GuildProxy.Ins.GetGuildActionLogLRequest([]);
			GuildProxy.Ins.GetApplyListRequest([]);

			if (this.redEnvelopeActCode) {
				NoticeMgr.Ins.updateNotice(NoticeType.GuildRedEnvelope);
			}
		}

		this.dispatchEvent(GuildModuleEventType.GuildPlayerGuildUpdate);
	}
	public get playerGuild(): PlayerGuild_Guild_S2C {
		return this._playerGuild;
	}
	// 个人所处的工会的信息
	private _playerGuildDetail: GuildDetail_Guild_S2C = undefined;
	public set playerGuildDetail(guildDetail: GuildDetail_Guild_S2C) {
		this._playerGuildDetail = guildDetail;

		// test
		// this._playerGuildDetail.exIcons = new List<GuildAvatarIconEx_Guild_S2C>().add({
		// 	id: 11,
		// 	dt: TimerManager.Ins.getServerTime() + 24 * 3,
		// });

		// this._playerGuildDetail.exAvatars = new List<GuildAvatarIconEx_Guild_S2C>().add({
		// 	id: 1,
		// 	dt: TimerManager.Ins.getServerTime() + 24 * 5 + 60 * 40,
		// });

		if (this.isFromChat && guildDetail?.guild?.requireInfo?.agreeAll) {
			// 特殊处理，如果是在聊天中加入蝶屋并且蝶屋允许任何人加入，则直接跳入蝶屋界面
			this.isFromChat = false;
			UIMgr.Ins.closeByLayerType(UILayerType.View);
			this.jumpToGuild();
		}
		this.dispatchEvent(GuildModuleEventType.GuildDetailUpdate);
		NoticeMgr.Ins.updateNotice(NoticeType.GuildSignIn);
		NoticeMgr.Ins.updateNotice(NoticeType.GuildMain);

	}
	public get playerGuildDetail(): GuildDetail_Guild_S2C {
		return this._playerGuildDetail;
	}
	// 目前我的申请列表
	private _guildIdMap2myselfApplicationGuild: Dictionary<number, GuildBaseInfo_GameDef_S2C> = new Dictionary<number, GuildBaseInfo_GameDef_S2C>();
	public set myselfApplicationList(guildList: List<GuildBaseInfo_GameDef_S2C>) {
		guildList = guildList ?? new List<GuildBaseInfo_GameDef_S2C>();

		guildList.forEach((guildInfo: GuildBaseInfo_GameDef_S2C) => {
			this._guildIdMap2myselfApplicationGuild.add(guildInfo.id, guildInfo);
		});

		NoticeMgr.Ins.updateNotice(NoticeType.GuildMain);
	}
	public get myselfApplicationList() {
		return this._guildIdMap2myselfApplicationGuild.getValues();
	}
	// 蝶屋成员列表
	private _memberMap: Dictionary<number, GuildMember_Guild_S2C> = new Dictionary<number, GuildMember_Guild_S2C>();
	public get memberList() {
		return this._memberMap.getValues();
	}
	public set memberList(memberList: List<GuildMember_Guild_S2C>) {
		memberList = memberList ?? new List<GuildMember_Guild_S2C>();

		this._memberMap.clear();
		memberList.forEach((member: GuildMember_Guild_S2C) => {
			this._memberMap.add(member.baseInfo.playerId, member);
		});

		// 及时更新本人的职级
		if (this.playerGuild) {
			this.playerGuild.position = this._memberMap.getValue(PlayerModule.Ins.playerInfo.playerId)?.position ?? EGuildPositionType_Guild_Enum.EGuildPositionTypeNone;
		}

		this.dispatchEvent(GuildModuleEventType.MemberUpdate);
	}

	//获取申请的玩家列表
	private _applyList: List<Apply_Guild_S2C> = new List<Apply_Guild_S2C>();
	public get applyList() {
		return this._applyList;
	}
	public set applyList(applyList: List<Apply_Guild_S2C>) {
		this._applyList = applyList ?? new List<Apply_Guild_S2C>();

		NoticeMgr.Ins.updateNotice(NoticeType.GuildApply);
	}

	// 蝶屋日志
	public logL: List<SGuildActionLog_Guild_S2C> = new List<SGuildActionLog_Guild_S2C>();
	// 蝶屋技能配置（<职业type, <技能type, 技能配置>>）
	public guildSkillCfg: Dictionary<number, Dictionary<number, Dictionary<number, GuildSkillLO>>> = new Dictionary<number, Dictionary<number, Dictionary<number, GuildSkillLO>>>();
	// 是否从聊天中申请进入蝶屋
	private isFromChat: boolean = false;

	public getMemberByPlayerId(playerId: number) {
		return this._memberMap.getValue(playerId);
	}
	public removeMemberByPlayerId(playerId: number) {
		return this._memberMap.remove(playerId);
	}

	/**
	 * 是否加入蝶屋了
	 * true 代表加入
	 * false 代表未加入
	 * @returns
	 */
	public isJoinGuild() {
		return this._playerGuild && this._playerGuild.guildId != 0 && this._playerGuild.position != EGuildPositionType_Guild_Enum.EGuildPositionTypeNone;
	}

	/**
	 * 是否已经申请了
	 * @param guildId
	 * @returns
	 */
	public isApplied(guildId: number) {
		return this._guildIdMap2myselfApplicationGuild.contains(guildId);
	}

	/**
	 * 获取技能等级
	 * @param proType 职业
	 * @param skillType 技能类型
	 * @returns
	 */
	public getSkillLevel(proType: number, skillType: number): number {
		if (skillType < 1 || !this.skillList) {
			return 0;
		}
		for (let i = 0, len = this.skillList.length; i < len; i++) {
			let skillInfo = this.skillList.get(i);
			if (skillInfo.professionType == proType) {
				if (skillInfo.skill[skillType]) {
					return Number(skillInfo.skill[skillType]);
				} else {
					return 0;
				}
			}
		}
		return 0;
	}

	private _operationHandler: { [operateionType: number]: (args: any[]) => void } = {
		//任命副会长 = 1
		[EGuildOperationType_Guild_Enum.AppointVice]: (args: any[]) => {
			PopMgr.Ins.show(i18n("任命成功"));
			let memberInfo: GuildMember_Guild_S2C = args[1];
			// 修改成员职级
			this._changePosition(EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident, memberInfo);
		},
		//解除副会长 = 2
		[EGuildOperationType_Guild_Enum.RelieveVice]: (args: any[]) => {
			PopMgr.Ins.show(i18n("解除成功"));
			let memberInfo: GuildMember_Guild_S2C = args[1];
			// 修改成员职级
			this._changePosition(EGuildPositionType_Guild_Enum.EGuildPositionTypeOridinary, memberInfo);
		},
		//踢人 = 3
		[EGuildOperationType_Guild_Enum.TickOut]: (args: any[]) => {
			let memberInfo: GuildMember_Guild_S2C = args[1];
			// 在成员缓存中剔出被剔出的人
			let member = GuildModule.Ins.getMemberByPlayerId(memberInfo.baseInfo.playerId);
			if (null != member) {
				this.removeMemberByPlayerId(member.baseInfo.playerId);
			}
			this.dispatchEvent(GuildModuleEventType.GuildOperationTickOut);
		},
		//转让蝶屋 = 4
		[EGuildOperationType_Guild_Enum.Transfer]: (args: any[]) => {
			PopMgr.Ins.show(i18n("蝶屋转让成功"));
			let memberInfo: GuildMember_Guild_S2C = args[1];
			// 修改成员职级
			this._changePosition(EGuildPositionType_Guild_Enum.EGuildPositionTypePresident, memberInfo);
		},
		//退出蝶屋 = 5
		[EGuildOperationType_Guild_Enum.Quit]: (args: any[]) => {
			PopMgr.Ins.show(i18n("退出成功"));
			this.dispatchEvent(GuildModuleEventType.GuildOperationQuit);
		},
		//申请加入蝶屋 = 6
		[EGuildOperationType_Guild_Enum.Join]: (args: any[]) => {
			let guild: GuildBaseInfo_GameDef_S2C = args[1];
			// 是否从聊天中申请进入蝶屋
			this.isFromChat = args[2] || false;

			for (let i = 0, len = this.guildInfo.length; i < len; i++) {
				let infoTmp = this.guildInfo.get(i);
				if (infoTmp.id == guild.id) {
					this.guildInfo.removeAt(i);
					break;
				}
			}

			this._guildIdMap2myselfApplicationGuild.add(guild.id, guild);
			this.dispatchEvent(GuildModuleEventType.GuildOperationJoin);
			NoticeMgr.Ins.updateNotice(NoticeType.GuildMain);
		},
		//取消申请 = 7
		[EGuildOperationType_Guild_Enum.CancelJoin]: (args: any[]) => {
			let guild: GuildBaseInfo_GameDef_S2C = args[1];
			let removeGuild = this._guildIdMap2myselfApplicationGuild.remove(guild.id);
			if (removeGuild) {
				this.guildInfo.add(removeGuild);
				this.dispatchEvent(GuildModuleEventType.GuildOperationCancelJoin);
			}
			NoticeMgr.Ins.updateNotice(NoticeType.GuildMain);
		},
		//同意申请 = 8
		[EGuildOperationType_Guild_Enum.AgreeJoin]: (args: any[]) => {
			let apply: Apply_Guild_S2C = args[1];
			this.applyList.remove(apply);
			GuildProxy.Ins.GetMemberListRequest([]);
			this.dispatchEvent(GuildModuleEventType.GuildOperationAgreeJoin);
		},
		//全部同意 = 9
		[EGuildOperationType_Guild_Enum.AgreeAll]: () => {
			this.applyList.clear();
			GuildProxy.Ins.GetMemberListRequest([]);
			this.dispatchEvent(GuildModuleEventType.GuildOperationAgreeAll);
		},
		//拒绝申请 = 10
		[EGuildOperationType_Guild_Enum.RejectJoin]: (args: any[]) => {
			let apply: Apply_Guild_S2C = args[1];
			this.applyList.remove(apply);
			this.dispatchEvent(GuildModuleEventType.GuildOperationRejectJoin);
		},
		//全部拒绝 = 11
		[EGuildOperationType_Guild_Enum.RejectAll]: () => {
			this.applyList.clear();
			this.dispatchEvent(GuildModuleEventType.GuildOperationRejectAll);
		},
		//取消全部申请 = 12
		[EGuildOperationType_Guild_Enum.CancelAll]: (args: any[]) => { },
		//任命长老 = 13
		[EGuildOperationType_Guild_Enum.AppointPresbyter]: (args: any[]) => {
			PopMgr.Ins.show(i18n("任命成功"));
			let memberInfo: GuildMember_Guild_S2C = args[1];
			// 修改成员职级
			this._changePosition(EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter, memberInfo);
		},
		//解除长老 = 14
		[EGuildOperationType_Guild_Enum.RelievePresbyter]: (args: any[]) => {
			PopMgr.Ins.show(i18n("解除成功"));
			let memberInfo: GuildMember_Guild_S2C = args[1];
			// 修改成员职级
			this._changePosition(EGuildPositionType_Guild_Enum.EGuildPositionTypeOridinary, memberInfo);
		},
	};

	/**
	 * 修改成员职级
	 * @param position 职级
	 * @param memberInfo 成员信息
	 */
	private _changePosition(position: EGuildPositionType_Guild_Enum, memberInfo: GuildMember_Guild_S2C) {
		let member = GuildModule.Ins.getMemberByPlayerId(memberInfo.baseInfo.playerId);
		if (null != member) {
			member.position = position;
		}
	}

	/**
	 * 蝶屋操作回调
	 * @param s2c 回调数据
	 * @param args [c2s: GuildOperation_Guild_C2S, guild: GuildBaseInfo_GameDef_S2C, apply: Apply_Guild_S2C]
	 */
	public operationHandle(s2c: GuildOperationR_Guild_S2C, args: any[]) {
		let c2s: GuildOperation_Guild_C2S = args[0];
		if (s2c.playerGuild) {
			this.playerGuild = s2c.playerGuild;
		}
		if (s2c.guildDetail) {
			this.playerGuildDetail = s2c.guildDetail;
		}
		this._operationHandler[c2s.operationType](args);
	}

	/**
	 * 蝶屋更新回调
	 * @param s2c
	 * @param args
	 */
	public guildUpdate(s2c: GuildUpdateP_Guild_S2C, args: any[]) {
		switch (s2c.updateType) {
			//基本信息更新 = 1
			case EGuildUpdateType_Guild_Enum.Base: {
				this.getGuildBaseInfo();
				break;
			}
			//成员变化 = 2
			case EGuildUpdateType_Guild_Enum.Member: {
				if (this.playerGuild?.position != EGuildPositionType_Guild_Enum.EGuildPositionTypeNone) {
					GuildProxy.Ins.GetMemberListRequest([]);
					this.myselfApplicationList = null;
				}
				break;
			}
			//申请列表 = 3
			case EGuildUpdateType_Guild_Enum.Apply: {
				if (this.playerGuild?.position != EGuildPositionType_Guild_Enum.EGuildPositionTypeNone) {
					GuildProxy.Ins.GetApplyListRequest([]);
				}
				break;
			}
			//职位变化 = 4
			case EGuildUpdateType_Guild_Enum.Position: {
				this.getGuildBaseInfo();
				PopMgr.Ins.show(i18n("职级改变"));
				break;
			}
		}
	}

	///////////////////////////////// 蝶屋副本 ////////////////////////////////////
	// 蝶屋副本基础数据
	private _guildTranscriptInfo: GuildTranscriptInfo_GuildTranscript_S2C = undefined;
	// 蝶屋副本详细数据
	private _guildTranscriptbossInfoStore: Dictionary<number, GuildTranscriptBossInfo_GuildTranscript_S2C> = new Dictionary<number, GuildTranscriptBossInfo_GuildTranscript_S2C>();

	public set guildTranscriptInfo(guildTranscriptInfo: GuildTranscriptInfo_GuildTranscript_S2C) {
		if (!guildTranscriptInfo) {
			return;
		}

		this._guildTranscriptInfo = guildTranscriptInfo;

		if (this._guildTranscriptInfo.killedId == 0) {
			this.fetchGuildTranscriptDate(1, null);
		} else {
			let cfg = GuildTranscriptLO.get(this._guildTranscriptInfo.killedId);
			if (cfg?.nextId) {
				if (!this._guildTranscriptbossInfoStore.contains(cfg.nextId)) {
					this.fetchGuildTranscriptDate(cfg.nextId, null);
				}
			}
		}

		this.dispatchEvent(GuildModuleEventType.GuildTranscriptInfoUpdate);
	}

	public get guildTranscriptInfo() {
		return this._guildTranscriptInfo;
	}

	public set guildTranscriptBossInfo(guildTranscriptbossInfo: GuildTranscriptBossInfo_GuildTranscript_S2C) {
		if (guildTranscriptbossInfo) {
			if (this._guildTranscriptbossInfoStore.contains(guildTranscriptbossInfo.sectionId)) {
				this._guildTranscriptbossInfoStore.overlay(guildTranscriptbossInfo.sectionId, guildTranscriptbossInfo);
			} else {
				this._guildTranscriptbossInfoStore.add(guildTranscriptbossInfo.sectionId, guildTranscriptbossInfo);
			}
		} else {
			this._guildTranscriptbossInfoStore.clear();
		}

		this.dispatchEvent(GuildModuleEventType.GuildTranscriptBossInfoUpdate);
		NoticeMgr.Ins.updateNotice(NoticeType.GuildBoss);
	}

	public getAllGuildTranscriptBossInfo() {
		return this._guildTranscriptbossInfoStore;
	}

	public getGuildTranscriptBossInfoById(id: number, getCallBack: (bossInfo: GuildTranscriptBossInfo_GuildTranscript_S2C | null) => void) {
		if (this._guildTranscriptbossInfoStore?.contains(id)) {
			getCallBack(this._guildTranscriptbossInfoStore.getValue(id));
		} else {
			this.fetchGuildTranscriptDate(id, getCallBack);
		}
	}

	/**
	 * 获取当前要挑战的boss
	 * 没有则返回null
	 * @returns
	 */
	public getCurBossCfg(): GuildTranscriptLO | null {
		if (this.isLastBossKilled()) {
			return null;
		}

		if (this.guildTranscriptInfo.killedId == 0) {
			return GuildTranscriptLO.get(this.guildTranscriptInfo.killedId + 1);
		}

		let killedCfg: GuildTranscriptLO = GuildTranscriptLO.get(this.guildTranscriptInfo.killedId);
		if (!killedCfg || !killedCfg.nextId) {
			return null;
		}

		let curCfg: GuildTranscriptLO = GuildTranscriptLO.get(killedCfg.nextId);
		return curCfg;
	}

	/**
	 * 最后一个boss是否被击杀
	 * @returns
	 */
	public isLastBossKilled() {
		let lastBossCfg = GuildTranscriptLO.store.getValueByIndex(GuildTranscriptLO.store.length - 1);
		return lastBossCfg.id == this.guildTranscriptInfo.killedId;
	}

	/**
	 * 拉取公会boss详情数据
	 * @param id
	 * @param getCallBack
	 */
	public fetchGuildTranscriptDate(id: number, getCallBack: (bossInfo: GuildTranscriptBossInfo_GuildTranscript_S2C | null) => void) {
		let c2s: GetGuildTranscriptDetailInfo_GuildTranscript_C2S = new GetGuildTranscriptDetailInfo_GuildTranscript_C2S();
		c2s.id = id;
		GuildTranscriptProxy.Ins.GetGuildTranscriptDetailInfoRequest(c2s, [getCallBack]);
	}

	/**获取红包剩余可领取份数 */
	public getRedEnvelopeNum(): number {
		let num = 0;
		if (this.redEnvelopeActCode) {
			let data: Act365DataType = ActivityModule.Ins.getData(this.redEnvelopeActCode);
			let max = data?.redWrapMax ?? 0;
			let cur = data?.redWrapNum ?? 0;
			num = Math.max(max - cur, 0);
		}
		return num;
	}

	/**获取当前红包玩家ID */
	public getRedEnvelopePlayerId(): number {
		let platerId = 0;
		if (this.redEnvelopeActCode) {
			let data: Act365DataType = ActivityModule.Ins.getData(this.redEnvelopeActCode);
			platerId = data.playerId ?? 0;
		}
		return platerId;
	}

	//////////////////////////////////////////////////////////////////////////////

	///////////////////////////////// 蝶屋红点检测 ////////////////////////////////////
	/**
	 * 其他红点条件
	 * @returns
	 */
	private _checkGuildMainRp() {
		return !this.isJoinGuild() && this._guildIdMap2myselfApplicationGuild.length <= 0;
	}

	/**
	 * 签到红点
	 * @returns
	 */
	private _checkGuildSignRP() {
		return this.isJoinGuild() && this.playerGuild && this.playerGuild.hDevoteTimes <= 0;
	}
	/**
	 * 工会申请加入红点
	 * @returns
	 */
	private _checkGuildApplyRP() {
		return this.isJoinGuild() && this._playerGuild.position >= EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter && this._applyList && this._applyList.length > 0;
	}

	/**
	 * 蝶屋boss红点
	 */
	private _checkGuildBossRP() {
		if (!this._guildTranscriptInfo) {
			return false;
		}

		let curGuildTranscriptCfg = GuildTranscriptLO.get(this._guildTranscriptInfo.killedId);
		if (!curGuildTranscriptCfg || curGuildTranscriptCfg.nextId == 0) {
			return false;
		}

		return this.isJoinGuild() && this.guildTranscriptInfo && this.guildTranscriptInfo.num > 0 && this.guildTranscriptInfo.purchasedNum <= 0;
	}

	/**
	 * 蝶屋战士技能红点
	 */
	private _checkGuildWarriorSkillRP() {
		return this._checkSkillRPByType(HeroProfessionType_Hero_Enum.Warrior);
	}

	/**
	 * 蝶屋坦克技能红点
	 */
	private _checkGuildEnchanterSkillRP() {
		return this._checkSkillRPByType(HeroProfessionType_Hero_Enum.Enchanter);
	}

	/**
	 * 蝶屋刺客技能红点
	 */
	private _checkGuildAssassinatorSkillRP() {
		return this._checkSkillRPByType(HeroProfessionType_Hero_Enum.Assassinator);
	}

	/**
	 * 蝶屋法师技能红点
	 */
	private _checkGuildPastorSkillRP() {
		return this._checkSkillRPByType(HeroProfessionType_Hero_Enum.Pastor);
	}

	/**
	 * 蝶屋辅助技能红点
	 */
	private _checkGuildAssistorSkillRP() {
		return this._checkSkillRPByType(HeroProfessionType_Hero_Enum.Assistor);
	}

	/**
	 * 蝶屋射手技能红点
	 */
	private _checkGuildShooterSkillRP() {
		return this._checkSkillRPByType(HeroProfessionType_Hero_Enum.Shooter);
	}

	/**
	 * 蝶屋红包红点
	 */
	private _checkGuildRedEnvelopeRP() {
		if (this.isJoinGuild()) {
			return this.getRedEnvelopeNum() > 0;
		}
		return false;
	}

	// 是否有关闭公会技能界面
	public hasCloseGuildSkillView: boolean = false;
	// 公会币数量
	private _guildDevoteNum: number = 0;
	// 公会币数量是否增加
	private _isGuildDevoteAdd: boolean = true;

	private _checkSkillRPByType(proType: HeroProfessionType_Hero_Enum) {
		if (!this.skillList || !this.isJoinGuild()) {
			return false;
		}

		if (this.hasCloseGuildSkillView) {
			return false;
		}

		if (!this._isGuildDevoteAdd) {
			return false;
		}

		let cfgDicTmp01: Dictionary<number, Dictionary<number, GuildSkillLO>> = this.guildSkillCfg.getValue(proType);

		for (let i = 0, len = cfgDicTmp01.length; i < len; i++) {
			let cfgDicTmp02: Dictionary<number, GuildSkillLO> = cfgDicTmp01.getValueByIndex(i);
			let type = cfgDicTmp02.getValue(1).type;



			let curLevel = this.getSkillLevel(proType, cfgDicTmp02.getValue(1).type);
			let nextCfg = cfgDicTmp02.getValue(curLevel + 1);

			if (nextCfg) {
				if (type > GuildModule.JuniorMaxType) {
					let isCanActive = this.checkCondition(proType, type, nextCfg.level);
					if (isCanActive && this.checkEnough(nextCfg)) {
						return true;
					}
				} else if (this.checkEnough(nextCfg)) {
					return true;
				}
			}
		}

		return false;
	}

	/**检查对应公会技能是否满足升级条件，这里不检查消耗 */
	public checkCondition(proType: HeroProfessionType_Hero_Enum, skillType: number, curLevel: number): boolean {
		let cfg = this.guildSkillCfg
			.getValue(proType)
			.getValue(skillType)
			.getValue(curLevel);

		if (cfg) {
			let isEnough = true;
			// 条件1和条件2必须都满足
			if (cfg.condition || cfg.condition2) {
				if (cfg.condition) {
					// 条件1，且的关系
					let condition: number[] = JSON.parse(cfg.condition);
					for (let i = 0, len = condition.length; i < len; i++) {
						let cond = condition[i];
						let curLevel = this.getSkillLevel(proType, cond[0]);
						if (curLevel < cond[1]) {
							isEnough = false;
							break;
						}
					}
				}

				if (isEnough && cfg.condition2) {
					// 条件2，或的关系
					isEnough = false;
					let condition: number[] = JSON.parse(cfg.condition2);
					for (let i = 0, len = condition.length; i < len; i++) {
						let cond = condition[i];
						let curLevel = this.getSkillLevel(proType, cond[0]);
						if (curLevel >= cond[1]) {
							isEnough = true;
							break;
						}
					}
				}
			}

			return isEnough;
		}
		return false;
	}

	/**
	 * 检测等级消耗配置是否足够
	 * @param skillCfg
	 * @param showGetWay
	 * @param getWayType
	 * @returns
	 */
	public checkEnough(skillCfg: GuildSkillLO, showGetWay: boolean = false, getWayType = EntityGetWayType.Text): boolean {
		if (!skillCfg) {
			return;
		}

		let costArr: Array<Array<number>> = [];
		for (let i = 0, len = skillCfg.costs.entites.length; i < len; i++) {
			let loader: IEntityDataLoader = skillCfg.costs.entites.get(i);
			costArr.push([loader.type, loader.code, loader.num]);
		}

		return EntityDataLoader.Ins.checkEnough(costArr, showGetWay, getWayType);
	}

	/**
	 * 检测公会旗帜是否可以使用
	 * @param cond
	 * @param checkCb
	 */
	public checkGuildAvatarUnlock(cfg: GuildIconLO | GuildAvatarLO): GuildCondType | null {
		if (!cfg) {
			return;
		}

		let cond = JSON.parse(cfg.condition);

		let res: GuildCondType = {
			isUnlock: false,
			tip: "",
			dt: 0,
		};

		if (!cond || cond.length == 0 || cond[0] == 0) {
			res.isUnlock = true;
			res.tip = i18n("无");
			res.dt = 0;
			return res;
		}

		switch (cond[0]) {
			case GuildCondition_Guild_Enum.GuildWarRank: {
				res.tip = i18n`冠军联赛巅峰赛区蝶屋第${cond[1]}名`;

				if (cfg instanceof GuildAvatarLO) {
					for (let i = 0, len = this._playerGuildDetail?.exAvatars?.length || 0; i < len; i++) {
						let avatarInfo = this._playerGuildDetail.exAvatars.get(i);
						if (cfg.id == avatarInfo.id) {
							res.isUnlock = true;
							res.dt = avatarInfo.dt;
							break;
						}
					}
				} else {
					for (let i = 0, len = this._playerGuildDetail?.exIcons?.length || 0; i < len; i++) {
						let iconInfo = this._playerGuildDetail.exIcons.get(i);
						if (cfg.id == iconInfo.id) {
							res.isUnlock = true;
							res.dt = iconInfo.dt;
							break;
						}
					}
				}

				break;
			}
		}

		return res;
	}
}
