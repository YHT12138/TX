import { ListView } from "../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { HangUpLO } from "../../config/HangUpLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSpine } from "../../extension/game/GameSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BattleStatisticsView, IBattleStatisticsViewData } from "../battle/view/BattleStatisticsView";
import { BattleStrongWayItemVo } from "../battle/vos/BattleStrongWayItemVo";
import { BattleVo } from "../battle/vos/BattleVo";
import { HangupBattleResultRewardItem } from "./HangupBattleResultRewardItem";
import { HangUpModule } from "./HangUpModule";
import { HangupSectionPassView } from "./HangupSectionPassView";



@RefClass
export class HangupBattleResultView extends BasePanel {
	private _winNode!: cc.Node;
	private _loseNode!: cc.Node;
	private gp_reward!: cc.Node;
	private ScrollView_reward!: ScrollerListComponent<any>;
	private ScrollView_up!: ListView;
	private gp_strong!: cc.Node;
	private lb_cd!: cc.Label;
	private _battleVo?: BattleVo;

	constructor() {
		super();
		this.skinName = "hangup/prefabs/view/hangup_battle_result_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._winNode = this.ResBase.getNode("win") as cc.Node;
		this._loseNode = this.ResBase.getNode("lose") as cc.Node;
		this.gp_strong = this.ResBase.getNode("gp_strong") as cc.Node;


		this.gp_reward = this.ResBase.getNode("gp_reward");
		this.ScrollView_reward = this.ResBase.getComponent("ScrollView_reward", ScrollerListComponent);
		this.ScrollView_reward.setItemComponent(HangupBattleResultRewardItem);

		this.ScrollView_up = this.ResBase.getComponent("ScrollView_up", ListView) as ListView;
		this.lb_cd = this.ResBase.getComponent("lb_cd", cc.Label) as cc.Label;
	}

	//在此处初始化界面数据
	public initRunData(args) {
		//得把东西都还原到初始状态 不然再次打开会混乱
		this.ScrollView_reward.dataProvider = [];
		this.updateInfo(args)
	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	public addEvents() {
		// this.btn_statistics.addListener(BtnEventType.OnTouchEnd, this.showStatistics, this);
	}

	//移除监听 界面隐藏时就会调用
	public removeEvents() {
		// this.btn_statistics.removeListener(BtnEventType.OnTouchEnd, this.showStatistics, this);
	}


	private _countdownHandle: NodeJS.Timer = undefined;

	private _cd: number = 2;
	private _curSection: number = 0;
	public updateInfo(args: any) {

		let battleVo = args?.battleVo;
		if (battleVo) {
			this._battleVo = battleVo;
			let curSection = args.sectionID;
			let sectionInfo = HangUpLO.get(curSection);

			if (battleVo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
				this._loseNode.active = false;
				this.gp_strong.active = false;
				this.gp_reward.active = true;

				this._winNode.active = true;
				//let img2Sp = this._winNode.getChildByName("img2").getComponent(GameSpine);
				//let img1Sp = this._winNode.getChildByName("img1").getComponent(GameSpine);
				// let playimg2Ani = () => {
				// 	let skin = img2Sp.skeletonData.getRuntimeData().skins[0];
				// 	let att = skin.getAttachment(3, "fangshouchenggong");
				// 	if (att) {
				// 		att.color.a = 0;
				// 	}
				// 	img2Sp.play("ui_shengli_1_01", false, true)
				// 	img1Sp.play("ui_shengli_1_02", false, true)
				// };

				// if (img2Sp.isLoaded) {
				// 	playimg2Ani();
				// } else {
				// 	img2Sp.setLoadCompletedHandle(() => {
				// 		img2Sp.setLoadCompletedHandle(null);
				// 		playimg2Ani();
				// 	});
				// }

				let list = [];
				if (sectionInfo.passRewards) {
					list = sectionInfo.passRewards.entites.cloneJsList();
				}
				this.ScrollView_reward.dataProvider = list || [];
				if (!list || list.length <= 0) {
					this.gp_reward.active = false;
				}

				if (HangUpModule.Ins.isBossBattle(curSection, args.round)) {
					this._curSection = curSection
				}

				//战斗胜利
				AudioMgr.Ins.playSound(AudioConfig.Battle_Win);
			} else {
				this._winNode.active = false;
				// this._loseNode.getChildByName("img1").getComponent(GameSpine).play("ui_shibai_1_01", false, true)
				// this._loseNode.getChildByName("img2").getComponent(GameSpine).play("ui_shibai_1_02", false, true)
				this._loseNode.active = true;
				this.gp_strong.active = true;
				this.gp_reward.active = false;
				//战败
				this.ScrollView_up.dataProvider = this.getStrongWay();
				//战斗失败
				AudioMgr.Ins.playSound(AudioConfig.Battle_Fail);
			}

			this._cd = 2;
			this.lb_cd.string = i18n`${this._cd}秒后自动关闭`
			// 自动关闭相关
			this._countdownHandle = setInterval(() => {
				this._cd = this._cd - 1;
				if (this._cd < 0) {
					clearInterval(this._countdownHandle);
					this._countdownHandle = undefined
					this.close();
				} else {
					this.lb_cd.string = i18n`${this._cd}秒后自动关闭`
				}
			}, 1000);
		}
	}


	/**
	 * 获取变强途径数据
	 * @returns
	 */
	private getStrongWay(): BattleStrongWayItemVo[] {
		let config: BattleStrongWayItemVo[] = [
			{
				module: MODULE_Common_Enum.Hero,
				buttonData: {
					label: i18n("角色"),
					icon: "resources/ui/common/common_frame/icon_jspy.png",
				},
				clickFunc: () => {
					UIMgr.Ins.closeByLayerType(UILayerType.View, false);
					JumpMgr.Ins.jumpTo(MODULE_Common_Enum.Hero);
				},
			},
			{
				module: MODULE_Common_Enum.Equip,
				buttonData: {
					label: i18n("装备"),
					icon: "resources/ui/common/common_frame/icon_zbpy.png",
				},
				clickFunc: () => {
					UIMgr.Ins.closeByLayerType(UILayerType.View, false);
					JumpMgr.Ins.jumpTo(MODULE_Common_Enum.Equip);
				},
			},
		];

		let ret: BattleStrongWayItemVo[] = [];

		for (let index in config) {
			let c = config[index];
			if (UnlockMgr.Ins.checkPass(c.module, false)) {
				ret.push(c);
			}
		}
		return ret;
	}


	public showStatistics() {
		let viewData: IBattleStatisticsViewData = {
			battleVo: this._battleVo
		}
		UIMgr.Ins.open(BattleStatisticsView, UILayerType.View, viewData);

	}

	public onClose() {
		if (this._countdownHandle) {
			clearInterval(this._countdownHandle);
			this._countdownHandle = undefined;
		}
		super.onClose();
	}
}
