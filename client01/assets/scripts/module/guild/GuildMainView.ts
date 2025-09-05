import { UIMgr } from "../../core/manager/UIMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBaseView } from "./GuildBaseView";
import { GuildManagerCenterView } from "./GuildManagerCenterView";
import { GuildModule } from "./GuildModule";
import { GuildTrainingCenterView } from "./GuildTrainingCenterView";
import { GuildModuleEventType } from "./types/GuildModuleEventType";
import { EGuildPositionType_Guild_Enum, GuildDetail_Guild_S2C, GuildWarStatus_Guild_Enum } from "../../proxy/proto/GuildProto";
import { GameSprite } from "../../extension/game/GameSprite";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { GuildLevelUpgradeLO } from "../../config/GuildLevelUpgradeLO";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { MainView } from "../main/MainView";
import { CommonModule } from "../common/CommonModule";
import { GuildTranscriptMainView } from "./GuildTranscriptMainView";
import { RoleSpine } from "../../extension/game/RoleSpine";
import { GuildTranscriptLO } from "../../config/GuildTranscriptLO";
import { HeroLO } from "../../config/HeroLO";
import { CreepLO } from "../../config/CreepLO";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { GuildTranscriptBossInfo_GuildTranscript_S2C, GuildTranscriptBossLifeInfo_GuildTranscript_S2C } from "../../proxy/proto/GuildTranscriptProto";
import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { GuildLogView } from "./GuildLogView";
import { WalletModule } from "../wallet/WalletModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { HeroModule } from "../hero/HeroModule";
import { GuildChatView } from "./GuildChatView";
import { resource } from "../../extension/resources/ResourceManager";
import { GuildWarAdvNoticeView } from "../guild_war/GuildWarAdvNoticeView";
import { GuildWarModule } from "../guild_war/GuildWarModule";
import { GuildWarMainView } from "../guild_war/GuildWarMainView";
import { GuildWarProxy } from "../../proxy/proxy/GuildWarProxy";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { GuildWarResultView } from "../guild_war/GuildWarResultView";
import { EBattleResult_Battle_Enum } from "../../proxy/proto/BattleProto";
import { GuildWarMain2View } from "../guild_war/GuildWarMain2View";
import { ToyTransformView } from "../toyTransform/ToyTransformView";
import { TransformMainView } from "../heroTransform/TransformMainView";
import { HeroTransformModule } from "../heroTransform/HeroTransformModule";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { PerformType } from "../../core/constant/ClientEnum";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { MagicalModule } from "../magical/MagicalModule";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameButton } from "../../extension/game/GameButton";
import { GuildRedEnvelopeView, IGuildRedEnvelopeViewData } from "./GuildRedEnvelopeView";
import { ActivityModule } from "../activity/ActivityModule";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { GuildFortressUtil } from "../guildFortress/utils/GuildFortressUtil";
import { GuildChatViewVo } from "./vos/GuildChatViewVo";
import { EChatChannelType_Chat_Enum } from "../../proxy/proto/ChatProto";

@RefClass
export class GuildMainView extends GuildBaseView {
	private _build_kxzx: CommonButtonComponent;
	private _build_xljd: CommonButtonComponent;
	private _build_hytx: CommonButtonComponent;
	private _build_ghz: CommonButtonComponent;
	private build_gsp: CommonButtonComponent;
	private _btnTransform: CommonButtonComponent;
	private _avatarBgImg: GameSprite;
	private _avatarIconImg: GameSprite;
	private _fightCap: cc.Label;
	private _guildName: cc.Label;
	private _guildLevel: cc.Label;
	private _memberNum: cc.Label;
	private _resourceBar: ResourceBarComponent;
	private back_btn: CommonButtonComponent;
	private boss_model: RoleSpine;
	private boss_name_lb: cc.Label;
	private blood_pro: commonProgressBar;
	private _guildFortressEntry: CommonButtonComponent;

	private node_war_1: cc.Node;
	private node_war_2: cc.Node;
	private node_war_3: cc.Node;
	private node_war_4: cc.Node;

	private _redEnvelopeBtn: GameButton;
	private _redEnvelopeNum: GameLabel;

	private _chatView: GuildChatView = undefined;
	private _chatViewPrefab: cc.Prefab = undefined;
	private _chatViewLoadId: number = -1;
	private _module: GuildModule = GuildModule.Ins;

	private _roleSpine_left: RoleSpine;
	private _roleSpine_mid: RoleSpine;

	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildMainView";
		this.isOpaque = true;
	}

	public init(root: cc.Node) {
		super.init(root);
		this._build_kxzx = this.ResBase.getComponent("build_kxzx", CommonButtonComponent);
		this._build_xljd = this.ResBase.getComponent("build_xljd", CommonButtonComponent);
		this._build_hytx = this.ResBase.getComponent("build_hytx", CommonButtonComponent);
		this._build_ghz = this.ResBase.getComponent("build_ghz", CommonButtonComponent);
		this.build_gsp = this.ResBase.getComponent("build_gsp", CommonButtonComponent);
		this._btnTransform = this.ResBase.getComponent("btnTransform", CommonButtonComponent);
		this._avatarBgImg = this.ResBase.getComponent("avatarBgImg", GameSprite);
		this._avatarIconImg = this.ResBase.getComponent("avatarIconImg", GameSprite);
		this._fightCap = this.ResBase.getComponent("fightCap", cc.Label);
		this._guildName = this.ResBase.getComponent("guildName", cc.Label);
		this._guildLevel = this.ResBase.getComponent("guildLevel", cc.Label);
		this._memberNum = this.ResBase.getComponent("memberNum", cc.Label);
		this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.boss_model = this.ResBase.getComponent("boss_model", RoleSpine);
		this.boss_name_lb = this.ResBase.getComponent("boss_name_lb", cc.Label);
		this.blood_pro = this.ResBase.getComponent("blood_pro", commonProgressBar);
		this._guildFortressEntry = this.ResBase.getComponent("guildFortressEntry", CommonButtonComponent);

		this.node_war_1 = this.ResBase.getNode("node_war_1");
		this.node_war_2 = this.ResBase.getNode("node_war_2");
		this.node_war_3 = this.ResBase.getNode("node_war_3");
		this.node_war_4 = this.ResBase.getNode("node_war_4");

		this._redEnvelopeBtn = this.ResBase.getComponent("redEnvelopeBtn", GameButton);
		this._redEnvelopeNum = this.ResBase.getComponent("redEnvelopeNum", GameLabel);

		this._roleSpine_left = this.ResBase.getComponent("roleSpine_left", RoleSpine);
		this._roleSpine_mid = this.ResBase.getComponent("roleSpine_mid", RoleSpine);
		this._roleSpine_left.source = "model/LHLXNH_01/LHLXNH_01";
		this._roleSpine_mid.source = "model/ZHUJUE_01/ZHUJUE_01";

		this._chatView = new GuildChatView();
		this._chatViewLoadId = resource.ResourceManager.sInstance.load("chat/prefabs/view/guildChatView", cc.Prefab, (err: Error, data: cc.Prefab) => {
			this._chatViewLoadId = -1;
			if (err) {
				this.logWarning("聊天界面加载失败");
				return;
			}

			this._chatViewPrefab = data;
			resource.ResourceManager.sInstance.cacheAsset(this._chatViewPrefab);
			let chatNode = cc.instantiate(this._chatViewPrefab);
			this.root.addChild(chatNode);
			this._chatView.init(chatNode);
			let vo: GuildChatViewVo = {
				channel: EChatChannelType_Chat_Enum.EChatChannelTypeGuild,
				isNeedRp: false,
				isCacheCurChannelType: false,
			} 
			this._chatView.initRunData(vo);
			this._chatView.show();
		});
	}

	public initRunData() {
		super.initRunData();
		this._updateBossInfo();
		this._updateTopBar();
		this._updateRedEnvelope();
		this._updateGuildFortress();

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.GuildWar, false).allow) {
			GuildWarProxy.Ins.GetGuildWarInfoRequest([]);
			GuildWarProxy.Ins.GetAllRoundStatusDtRequest([]);
			let curPhaseInfo = GuildWarModule.Ins.getCurPhaseInfo();
			if (GuildWarModule.Ins.isGameStart() && GuildWarModule.Ins.isAchieve() && GuildWarModule.Ins.zoneInfo.id > 0 && curPhaseInfo.status > GuildWarStatus_Guild_Enum.ZoneMatch) {
				GuildWarProxy.Ins.GetBattleListRequest([]);
				GuildWarProxy.Ins.GetBattleRecordRequest([]);
			}
		}

		if (SDKMgr.Ins.getPerformConfig(PerformType.isiOSShenhe, 0) == 1) {
			this._btnTransform.node.active = false;
			this.node_war_1.active = false;
			this.node_war_2.active = false;
			this.node_war_3.active = false;
			this.node_war_4.active = false;
			this._build_ghz.node.active = false;
		} else {
			if (HeroArtifactModule.Ins.checkIsOpenTransform() || MagicalModule.Ins.checkIsOpenTransform() || HeroTransformModule.Ins.checkIsOpenTransform()) {
				this._btnTransform.node.active = true;
			} else {
				this._btnTransform.node.active = false;
			}
		}

		this._module.updateGuildDevoteNum();

		//屏蔽蝶屋冠军赛，选拔战
		// this._guildFortressEntry.node.active = false;
		// this.node_war_1.active = false;
		// this.node_war_2.active = false;
		// this.node_war_3.active = false;
		// this.node_war_4.active = false;
		// this._build_ghz.node.active = false;
	}

	protected addEvents() {
		super.addEvents();
		this._build_kxzx.addListener(BtnEventType.OnTouchEnd, this._onBuildKxzxTouchEndHandle, this);
		this._build_xljd.addListener(BtnEventType.OnTouchEnd, this._onBuildxljdTouchEndHandle, this);
		this._build_hytx.addListener(BtnEventType.OnTouchEnd, this._onBuildHytxTouchEndHandle, this);
		this._build_ghz.addListener(BtnEventType.OnTouchEnd, this._onBuildGhzTouchEndHandle, this);
		this.build_gsp.addListener(BtnEventType.OnTouchEnd, this._onBuildGspTouchEndHandle, this);
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this._btnTransform.addListener(BtnEventType.OnTouchEnd, this._onClickTransformBtn, this);
		this._redEnvelopeBtn.addListener(BtnEventType.OnTouchEnd, this._onClickRedEnvelopeBtn, this);
		this._guildFortressEntry.addListener(BtnEventType.OnTouchEnd, this._onClickGuildFortressEntry, this);

		// this._module.addListener(GuildModuleEventType.GuildOperationTickOut, this._onGuildOperationTickOutHandler, this);
		// this._module.addListener(GuildModuleEventType.GuildOperationQuit, this._onGuildOperationTickOutHandler, this);
		this._module.addListener(GuildModuleEventType.GuildTickOut, this._onGuildOperationTickOutHandler, this);
		GuildModule.Ins.addListener(GuildModuleEventType.GuildTranscriptInfoUpdate, this._onGuildTranscriptInfoUpdateHandler, this);
		GuildModule.Ins.addListener(GuildModuleEventType.GuildTranscriptBossInfoUpdate, this._onGuildTranscriptBossInfoUpdateHandler, this);
		GuildModule.Ins.addListener(GuildModuleEventType.GuildDetailUpdate, this._onGuildDetailUpdateHandler, this);

		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onActDataUpdate, this);

		WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeDevote, this._onDevateUpdateHandler, this);

		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildSkill, this._build_xljd.node, { scale: 1, x: -50, y: 80 });
		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildBoss, this._build_hytx.node, { scale: 1, x: 126, y: -119 });
		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildManager, this._build_kxzx.node, { scale: 1, x: -50, y: 80 });
		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildWar, this._build_ghz.node, { scale: 1, x: 30, y: 30 });
		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildTransformEntrance, this._btnTransform.node, { scale: 1, x: 50, y: 80 });
		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildRedEnvelope, this._redEnvelopeBtn.node, { scale: 1, x: 50, y: 50 });
		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildFortress, this._guildFortressEntry.node, { scale: 1, x: 30, y: 30 });

		if (this._chatView.isInit) {
			this._chatView.show();
		}
	}

	protected removeEvents() {
		super.removeEvents();
		this._build_kxzx.removeListener(BtnEventType.OnTouchEnd, this._onBuildKxzxTouchEndHandle, this);
		this._build_xljd.removeListener(BtnEventType.OnTouchEnd, this._onBuildxljdTouchEndHandle, this);
		this._build_hytx.removeListener(BtnEventType.OnTouchEnd, this._onBuildHytxTouchEndHandle, this);
		this._build_ghz.removeListener(BtnEventType.OnTouchEnd, this._onBuildGhzTouchEndHandle, this);
		this.build_gsp.removeListener(BtnEventType.OnTouchEnd, this._onBuildGspTouchEndHandle, this);
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this._btnTransform.removeListener(BtnEventType.OnTouchEnd, this._onClickTransformBtn, this);
		this._redEnvelopeBtn.removeListener(BtnEventType.OnTouchEnd, this._onClickRedEnvelopeBtn, this);
		this._guildFortressEntry.removeListener(BtnEventType.OnTouchEnd, this._onClickGuildFortressEntry, this);

		// this._module.removeListener(GuildModuleEventType.GuildOperationTickOut, this._onGuildOperationTickOutHandler, this);
		// this._module.removeListener(GuildModuleEventType.GuildOperationQuit, this._onGuildOperationTickOutHandler, this);
		this._module.removeListener(GuildModuleEventType.GuildTickOut, this._onGuildOperationTickOutHandler, this);
		GuildModule.Ins.removeListener(GuildModuleEventType.GuildTranscriptInfoUpdate, this._onGuildTranscriptInfoUpdateHandler, this);
		GuildModule.Ins.removeListener(GuildModuleEventType.GuildTranscriptBossInfoUpdate, this._onGuildTranscriptBossInfoUpdateHandler, this);
		GuildModule.Ins.removeListener(GuildModuleEventType.GuildDetailUpdate, this._onGuildDetailUpdateHandler, this);

		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onActDataUpdate, this);

		WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeDevote, this._onDevateUpdateHandler, this);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildSkill);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildBoss);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildManager);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildWar);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildTransformEntrance);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildRedEnvelope);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildFortress);

		if (this._chatView?.isInit) {
			this._chatView.hide();
		}
	}

	private _onBuildKxzxTouchEndHandle() {
		UIMgr.Ins.open(GuildManagerCenterView, UILayerType.View);
	}

	// 修炼中心
	private _onBuildxljdTouchEndHandle() {
		UIMgr.Ins.open(GuildTrainingCenterView, UILayerType.View);
	}

	// 副本
	private _onBuildHytxTouchEndHandle() {
		UIMgr.Ins.open(GuildTranscriptMainView, UILayerType.View);
	}

	// 公会战
	private _onBuildGhzTouchEndHandle() {
		if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.GuildWar).allow) {
			return;
		}

		let curPhaseInfo = GuildWarModule.Ins.getCurPhaseInfo();
		if (GuildWarModule.Ins.isGameStart() && GuildWarModule.Ins.isAchieve() && GuildWarModule.Ins.zoneInfo.id > 0 && curPhaseInfo.status > GuildWarStatus_Guild_Enum.ZoneMatch) {
			// UIMgr.Ins.open(GuildWarMainView, UILayerType.View);
			UIMgr.Ins.open(GuildWarMain2View, UILayerType.View);
		} else {
			UIMgr.Ins.open(GuildWarAdvNoticeView, UILayerType.View);
		}
	}

	// 告示牌
	private _onBuildGspTouchEndHandle() {
		UIMgr.Ins.open(GuildLogView, UILayerType.View);
	}

	/**
	 * 返回按钮
	 */
	private _onBackBtnTouchEndHandler() {
		this.close();
		UIMgr.Ins.open(MainView, UILayerType.Menu);
	}

	/** 风物志/队员特训 */
	private _onClickTransformBtn() {
		UIMgr.Ins.open(TransformMainView, UILayerType.View);
	}

	private _onClickRedEnvelopeBtn(): void {
		let actCode = GuildModule.Ins.redEnvelopeActCode;
		if (!actCode) return;

		let playerId = GuildModule.Ins.getRedEnvelopePlayerId();
		if (!playerId) return;

		let param: IGuildRedEnvelopeViewData = {
			playerId: playerId,
			actCode: actCode
		};
		UIMgr.Ins.open(GuildRedEnvelopeView, UILayerType.View, param);
	}

	private _onClickGuildFortressEntry(): void {
		JumpMgr.Ins.jumpTo(GuildFortressUtil.ModuleId);
	}

	private _onGuildTranscriptInfoUpdateHandler() {
		this._updateBossInfo();
	}

	private _onGuildTranscriptBossInfoUpdateHandler() {
		this._updateBossInfo();
	}

	private _onGuildDetailUpdateHandler() {
		this._updateTopBar();
	}

	private _onDevateUpdateHandler() {
		this._resourceBar.setData({
			data: [[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDevote, false]],
		});
	}

	private _onActDataUpdate(source: any, args: any[]) {
        let code = args[0];
		if (GuildModule.Ins.redEnvelopeActCode == code) {
			this._updateRedEnvelope();
		}
    }

	/**
	 * 被踢出群
	 * @param target
	 * @param args
	 */
	private _onGuildOperationTickOutHandler(target: GuildModule, args: any[]) {
		this.closeAllView();

		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
		UIMgr.Ins.open(MainView, UILayerType.Menu);
	}

	public updateView(args: any) {
		super.updateView(args);
	}

	private _updateBossInfo() {
		if (!this._module?.guildTranscriptInfo) {
			return;
		}

		// 找到当前展示的boss
		let curCfg: GuildTranscriptLO = this._module.isLastBossKilled() ? GuildTranscriptLO.store.getValueByIndex(GuildTranscriptLO.store.length - 1) : this._module.getCurBossCfg();
		let heroCfg: HeroLO = null;
		for (let i = 1; i < 7 && curCfg; i++) {
			let creepStr = curCfg["creep" + i];
			if (creepStr) {
				creepStr = JSON.parse(creepStr);
				if (CreepLO.get(creepStr[0])) {
					heroCfg = HeroLO.get(CreepLO.get(creepStr[0]).heroId);
				}
			}
		}

		if (!heroCfg) {
			return;
		}

		let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroCfg.code) as HeroDataLoader;
		this.boss_model.source = heroDataLoader.model;
		this.boss_name_lb.string = HeroModule.Ins.getHeroNameFromLo(heroCfg);

		this.blood_pro.node.active = true;
		if (this._module.isLastBossKilled()) {
			this.blood_pro.node.active = false;
		}

		GuildModule.Ins.getGuildTranscriptBossInfoById(curCfg.id, (bossInfo: GuildTranscriptBossInfo_GuildTranscript_S2C) => {
			let curLife = 0;
			let maxLife = 0;
			bossInfo?.bossLifeInfo?.forEach((creepInfo: GuildTranscriptBossLifeInfo_GuildTranscript_S2C) => {
				curLife += creepInfo.curLife;
				maxLife += creepInfo.maxLife;
			});

			this.blood_pro.init(curLife, maxLife);
		});
	}

	private _updateTopBar() {
		if (!this._module.playerGuildDetail) {
			return;
		}
		let guildDetail: GuildDetail_Guild_S2C = this._module.playerGuildDetail;
		let guild = guildDetail.guild;

		this._avatarIconImg.source = guild.avatar ? `guild/ui/guild/${guild.avatar}` : "guild/ui/guild/gonghui_img_qizi1";
		this._avatarBgImg.source = guild.icon ? `guild/ui/guild/${guild.icon}` : "guild/ui/guild/gonghui_img_tuan1";

		this._fightCap.string = i18n`战力：${NumberFormatUtils.formatNumStyle1(guild.fightCap)}`;
		this._guildName.string = guild.name;

		this._guildLevel.string = `Lv.${guild.level}`;

		let guildCurLevelUpgradeConf: GuildLevelUpgradeLO = GuildLevelUpgradeLO.get(guild.level);
		this._memberNum.string = `${guild.num}/${guildCurLevelUpgradeConf.mLimit}`;
		this._resourceBar.setData({
			data: [[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDevote, false]],
		});
	}

	private _updateRedEnvelope(): void {
		let redEnvelopeNum = GuildModule.Ins.getRedEnvelopeNum();
		this._redEnvelopeBtn.node.active = redEnvelopeNum > 0;
		this._redEnvelopeNum.string = i18n`可领取:${redEnvelopeNum}份`;
	}

	private _updateGuildFortress(): void {
		this._guildFortressEntry.node.active = GuildFortressUtil.isUnlock();
	}

	protected onClose() {

		if (this._chatViewLoadId > 0) {
			resource.ResourceManager.sInstance.stopLoad(this._chatViewLoadId);
			this._chatViewLoadId = -1;
		}

		super.onClose();
	}

	public destroy() {
		if (this._chatView?.isInit) {
			this._chatView.dispose();
		}

		super.destroy();
	}
}
