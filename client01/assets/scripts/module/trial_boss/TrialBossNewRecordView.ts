import { CreepLO } from "../../config/CreepLO";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { HeroLO } from "../../config/HeroLO";
import { ServerBossBossLO } from "../../config/ServerBossBossLO";
import { TrialBossBossLO } from "../../config/TrialBossBossLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSpine } from "../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { ProfBossModule } from "../profBoss/ProfBossModule";
import { ServerBossModule } from "../server_boss/ServerBossModule";
import { TrialBossChallSuccView } from "./TrialBossChallSuccView";
import { TrialBossModule } from "./TrialBossModule";
import { TrialBossChallSuccViewVo } from "./vos/TrialBossChallSuccViewVo";
import { TrialBossNewRecordViewVo } from "./vos/TrialBossNewRecordViewVo";

@RefClass
export class TrialBossNewRecordView extends BasePanel {
	private damage_lb: cc.Label;
	private model: GameSpine;
	private Yprent: cc.Node;
	private title: cc.Node;

	private _isClose: boolean = false;
	private _module: TrialBossModule = TrialBossModule.Ins;
	// 当前时间
	private _curDate: Date = new Date();
	// 当前开启的boss
	private _curBossCfg: TrialBossBossLO | ServerBossBossLO = undefined;
	// 玩法开启结算时间
	private _entranceTime = undefined;
	//
	private _params: TrialBossNewRecordViewVo;

	constructor() {
		super();
		this.skinName = "trial_boss/prefabs/view/trial_boss_new_record_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.damage_lb = this.ResBase.getComponent("damage_lb", cc.Label);
		this.model = this.ResBase.getComponent("model", GameSpine);
		this.Yprent = this.ResBase.getNode("Yprent");
		this.title = this.ResBase.getNode("title");

		this._entranceTime = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.TrialBoss).timeConfig);
	}

	public initRunData(args: TrialBossNewRecordViewVo) {
		super.initRunData(args);
		this._isClose = false;

		this._params = args;

		let heroCfg: HeroLO = null;
		if (this._params.module == MODULE_Common_Enum.TrialBoss) {
			// 初始化boss
			this._curDate.setTime(TimerManager.Ins.getServerTime(false) * 1000);
			let curDay = this._curDate.getDay() == 0 ? 7 : this._curDate.getDay();
			if (this._entranceTime[0][2].indexOf(curDay) > -1) {
				this._curBossCfg = TrialBossBossLO.get(curDay);
			}

			this.damage_lb.string = `${NumberFormatUtils.formatNumStyle1(this._module.info.maxHurt)}`;
		} else if (this._params.module == MODULE_Common_Enum.ServerBoss) {
			this._curBossCfg = ServerBossBossLO.get(ServerBossModule.Ins.bossInfo.code);

			this.damage_lb.string = `${NumberFormatUtils.formatNumStyle1(ServerBossModule.Ins.info.maxHurt)}`;
		} else if (this._params.module == MODULE_Common_Enum.ProfBoss) {
			let cfg = ProfBossModule.Ins.curDayCfg;
			if (cfg) {
				let bossIndex = ProfBossModule.Ins.curBossIndex;
				if (bossIndex) {
					let creepList: number[][][] = JSON.parse(cfg.creep);
					if (creepList[bossIndex - 1]) {
						let creepCode = creepList[bossIndex - 1][1][0];
						let creepCfg = CreepLO.get(creepCode);
						if (creepCfg) {
							heroCfg = HeroLO.get(creepCfg.heroId);
						}
					}
				}
			}

			this.damage_lb.string = `${NumberFormatUtils.formatNumStyle1(ProfBossModule.Ins.info?.damage ?? 0)}`;
		}

		if (this._params.module != MODULE_Common_Enum.ProfBoss) {
			for (let i = 1; i < 7; i++) {
				let creepCodeTmp = this._curBossCfg[`creep${i}`];
				if (creepCodeTmp) {
					let creepCodeTmpObj = JSON.parse(creepCodeTmp);
					let creepCfgTmp = CreepLO.get(creepCodeTmpObj[0]);
					if (creepCfgTmp) {
						heroCfg = HeroLO.get(creepCfgTmp.heroId);
						break;
					}
				}
			}
		}

		if (heroCfg) {
			
			let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroCfg.code) as HeroDataLoader;
			this.model.setLoadCompletedHandle(() => {
				this.model.play(ROLE_ACTION.DJ, true, true);
				this.model.setLoadCompletedHandle(null);
			});
			this.model.qualityLevel = 2;
			this.model.source = heroDataLoader.model;
			this.title.y = 1400
			this.Yprent.y = -300;
		}else{
			this.title.y = 400
			this.Yprent.y = -100;
		}
	}

	protected onClose(): void {
		super.onClose();

		if (this._isClose) {
			return;
		}

		this._isClose = true;

		let viewVo = new TrialBossChallSuccViewVo();
		viewVo.module = this._params.module;
		UIMgr.Ins.open(TrialBossChallSuccView, UILayerType.View, viewVo);
	}
}
