import { BaseItem } from "../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { UIMgr } from "../../core/manager/UIMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../extension/game/GameSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CanyonRewardType_Canyon_Enum, CanyonStatusType_Canyon_Enum, ReceiveRewards_Canyon_C2S } from "../../proxy/proto/CanyonProto";
import { CanyonProxy } from "../../proxy/proxy/CanyonProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { CanyonBattleView } from "./CanyonBattleView";
import { CanyonMainView } from "./CanyonMainView";
import { CanyonModule } from "./CanyonModule";
import { CanyonBattleResultViewVo } from "./vos/CanyonBattleResultViewVo";

@RefClass
export class CanyonBattleResultView extends BasePanel {
	private _winNode!: cc.Node;
	private gp_reward!: cc.Node;
	private ScrollView_reward!: ScrollerListComponent<IEntityData>;
	private pass_stage_tip_lb!: cc.Label;
	private confirm_btn: CommonButtonComponent;
	private reward_bg: cc.Node;
	// private lb_cd!: cc.Label;

	// private _countdownHandle: NodeJS.Timer = undefined;
	// private _cd: number = 2;

	// 界面是否关闭了
	private _isClose: boolean = false;

	constructor() {
		super();
		this.skinName = `canyon/prefabs/view/canyon_battle_result_view`;
	}

	public init(root: cc.Node) {
		super.init(root);
		this._winNode = this.ResBase.getNode("win") as cc.Node;
		this.pass_stage_tip_lb = this.ResBase.getComponent("pass_stage_tip_lb", cc.Label);
		this.confirm_btn = this.ResBase.getComponent("confirm_btn", CommonButtonComponent);
		this.gp_reward = this.ResBase.getNode("gp_reward");
		this.ScrollView_reward = this.ResBase.getComponent("ScrollView_reward", ScrollerListComponent);
		this.ScrollView_reward.setItemComponent(BaseItem);
		this.reward_bg = this.ResBase.getNode("reward_bg");

		// this.lb_cd = this.ResBase.getComponent("lb_cd", cc.Label) as cc.Label;
	}

	//在此处初始化界面数据
	public initRunData(args: CanyonBattleResultViewVo) {
		this._isClose = false;

		//得把东西都还原到初始状态 不然再次打开会混乱
		this.updateInfo(args);

		if (CanyonModule.Ins.stageInfo.status != CanyonStatusType_Canyon_Enum.Zero) {
			// 调完改接口会重置状态
			let c2s: ReceiveRewards_Canyon_C2S = new ReceiveRewards_Canyon_C2S();
			c2s.rewardType = CanyonRewardType_Canyon_Enum.Total;
			CanyonProxy.Ins.ReceiveRewardsRequest(c2s, [c2s]);
		}
	}

	public updateInfo(args: CanyonBattleResultViewVo) {
		let stageId = args.stageId;
		this.gp_reward.active = true;

		this._winNode.active = true;
		// let img2Sp = this._winNode.getChildByName("img2").getComponent(GameSpine);
		// let img1Sp = this._winNode.getChildByName("img1").getComponent(GameSpine);
		// let playimg2Ani = () => {
		// 	let skin = img2Sp.skeletonData.getRuntimeData().skins[0];
		// 	let att = skin.getAttachment(2, "胜利");
		// 	if (att) {
		// 		att.color.a = 0;
		// 	}

		// 	img2Sp.play("ui_shengli_1_01", false, true);
		// 	img1Sp.play("ui_shengli_1_02", true, true);
		// }

		// if (img2Sp.isLoaded) {
		// 	playimg2Ani();
		// } else {
		// 	img2Sp.setLoadCompletedHandle(() => {
		// 		img2Sp.setLoadCompletedHandle(null);
		// 		playimg2Ani();
		// 	});
		// }

		this.ScrollView_reward.dataProvider = args.reward?.getArray() ?? [];

		if (this.ScrollView_reward.dataProvider.length <= 0) {
			this.gp_reward.active = false;
		} else {
			this.gp_reward.active = true;

			if (this.ScrollView_reward.dataProvider.length > 6) {
				this.reward_bg.height = 246;
			} else {
				this.reward_bg.height = 140;
			}
		}

		this.pass_stage_tip_lb.string = i18n`恭喜你本轮通关${stageId}波`;

		//战斗胜利
		AudioMgr.Ins.playSound(AudioConfig.Battle_Win);

		// this._cd = 2;
		// this.lb_cd.string = `${this._cd}秒后自动关闭`;
		// // 自动关闭相关
		// this._countdownHandle = setInterval(() => {
		// 	this._cd = this._cd - 1;
		// 	if (this._cd < 0) {
		// 		clearInterval(this._countdownHandle);
		// 		this._countdownHandle = undefined;
		// 		this.close();
		// 	} else {
		// 		this.lb_cd.string = `${this._cd}秒后自动关闭`;
		// 	}
		// }, 1000);
	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	public addEvents() {
		this.confirm_btn.addListener(BtnEventType.OnTouchEnd, this._onComfirmBtnTouchEndHandler, this);
	}

	//移除监听 界面隐藏时就会调用
	public removeEvents() {
		this.confirm_btn.removeListener(BtnEventType.OnTouchEnd, this._onComfirmBtnTouchEndHandler, this);
	}

	private _onComfirmBtnTouchEndHandler() {
		this.close(true);
	}

	public onClose() {
		if (this._isClose) {
			return;
		}

		this._isClose = true;

		// if (this._countdownHandle) {
		// 	clearInterval(this._countdownHandle);
		// 	this._countdownHandle = undefined;
		// }
		if (UIMgr.Ins.isOpenAndShowed(CanyonBattleView)) {
			UIMgr.Ins.close(CanyonBattleView, true);
			UIMgr.Ins.open(CanyonMainView, UILayerType.FullScreen);
		}

		if (this.ScrollView_reward) {
			this.ScrollView_reward.dataProvider = [];
		}

		super.onClose();
	}
}
