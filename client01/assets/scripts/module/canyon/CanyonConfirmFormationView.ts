import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { CanyonProxy } from "../../proxy/proxy/CanyonProxy";
import { EnterInto_Canyon_C2S } from "../../proxy/proto/CanyonProto";
import { CanyonModule } from "./CanyonModule";
import { CanyonEventType } from "./types/CanyonEventType";
import { CanyonBattleView } from "./CanyonBattleView";
import { GameButton } from "../../extension/game/GameButton";
import { CanyonBuffListView } from "./CanyonBuffListView";
import { CommonMainTeamFormationView, ICommonMainTeamFormationViewData } from "../common/view/CommonMainTeamFormationView";
import { Dictionary } from "../../extension/basecore/Dictionary";


@RefClass
export class CanyonConfirmFormationView extends CommonMainTeamFormationView {
	private _talentBtn: GameButton;

	private _isRequestChall: boolean = false;

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node): void {
		super.init(root);
		this._talentBtn = this.ResBase.getComponent("talentBtn", GameButton);
		this._talentBtn.node.active = true;
	}

	public addEvents(): void {
		super.addEvents();
		this._talentBtn.addListener(BtnEventType.OnTouchEnd, this._onTalentBtnTouchEndHandler, this);

		CanyonModule.Ins.addListener(CanyonEventType.ChallengeRResponse, this._onChallengeRResponseHandler, this);
		CanyonModule.Ins.addListener(CanyonEventType.CanyonHeroListPPush, this._onCanyonHeroListPPushHandler, this);
	}

	public removeEvents(): void {
		super.removeEvents();
		this._talentBtn.removeListener(BtnEventType.OnTouchEnd, this._onTalentBtnTouchEndHandler, this);

		CanyonModule.Ins.removeListener(CanyonEventType.ChallengeRResponse, this._onChallengeRResponseHandler, this);
		CanyonModule.Ins.removeListener(CanyonEventType.CanyonHeroListPPush, this._onCanyonHeroListPPushHandler, this);
	}

	public updateView(arg?: any): void {
        let parentParam: ICommonMainTeamFormationViewData = {
            confirmCb: this._confirmCb.bind(this),
        }
        super.updateView(parentParam);
    }

	/**
	 * 天赋(buff)
	 */
	private _onTalentBtnTouchEndHandler() {
		if (CanyonModule.Ins.buffList.length > 0) {
			UIMgr.Ins.open(CanyonBuffListView, UILayerType.View);
		} else {
			PopMgr.Ins.show(i18n("暂无相关增益天赋"));
		}
	}

	/**
	 * 发起挑战成功
	 */
	private _onChallengeRResponseHandler() {
		this._isRequestChall = false;
		CanyonModule.Ins.isFirstInBattle = true;
		if (!UIMgr.Ins.isOpenAndShowed(CanyonBattleView)) {
			UIMgr.Ins.open(CanyonBattleView, UILayerType.View);
		}
		this.close();
	}

	/**
	 * 锁定英雄成功
	 */
	private _onCanyonHeroListPPushHandler() {
		if (this._isRequestChall) {
			return;
		}
		this._isRequestChall = true;
		CanyonProxy.Ins.ChallengeRequest([]);
	}

	private _confirmCb(formation: Dictionary<number, string>): boolean {
		CanyonModule.Ins.clearHero();

		let c2s = new EnterInto_Canyon_C2S();
		c2s.formation = formation;
		CanyonProxy.Ins.EnterIntoRequest(c2s, []);

		return false;
	}

	protected onClose() {
		this._isRequestChall = false;
		super.onClose();
	}
}
