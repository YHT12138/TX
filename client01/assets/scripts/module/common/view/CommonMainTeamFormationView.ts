/*
 * @Author: yg
 * @Date: 2023/06/27
 * @Description: 通用主队布阵界面，带确定按钮，用于一些需要在进入玩法前改变主队英雄的模块
 */

import { HeroLO } from "../../../config/HeroLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { HeroPutDownType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { HeroModule } from "../../hero/HeroModule";
import { IFormationHeroInfo } from "../../hero/items/HeroFormationChangePosItemComp";
import { IHeroFormationViewHeroItemComponentData } from "../../hero/items/HeroFormationViewHeroItemComponent";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { HeroRebornPutDownPanel, IHeroRebornPutDownPanelData } from "../../hero/views/HeroRebornPutDownPanel";
import { HeroSelectView, IHeroSelectViewData } from "../../hero/views/HeroSelectView";
import { CommonSimpleFormationView, ICommonSimpleFormationViewData } from "./CommonSimpleFormationView";

export interface ICommonMainTeamFormationViewData {
	/**点击确定按钮的回调，返回是否立即关闭界面 */
	confirmCb?: (formation: Dictionary<number, string>) => boolean;
}

@RefClass
export class CommonMainTeamFormationView extends CommonSimpleFormationView {
	private _data: ICommonMainTeamFormationViewData;

	public init(root: cc.Node): void {
		this._useFormationLocalData = false;
		super.init(root);
	}

	protected addEvents(): void {
		super.addEvents();
		HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this._onHeroListUpdate, this);

		HeroModule.Ins.addListener(EHeroEventType.NormalPutDown, this._onNormalPutDown, this);
		HeroModule.Ins.addListener(EHeroEventType.RebornPutDown, this._onRebornPutDown, this);
		HeroModule.Ins.addListener(EHeroEventType.ChangePutDown, this._onChangePutDown, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this._onHeroListUpdate, this);

		HeroModule.Ins.removeListener(EHeroEventType.NormalPutDown, this._onNormalPutDown, this);
		HeroModule.Ins.removeListener(EHeroEventType.RebornPutDown, this._onRebornPutDown, this);
		HeroModule.Ins.removeListener(EHeroEventType.ChangePutDown, this._onChangePutDown, this);
	}

	public updateView(arg?: ICommonMainTeamFormationViewData): void {
		this._data = arg;

		let heroList = HeroModule.Ins.heroList.getArray();
		let parentParam: ICommonSimpleFormationViewData = {
			confirmCb: arg?.confirmCb,
			heroList: heroList,
			sortHeroList: true,
			getUuid2PosMap: this._getUuid2PosMap.bind(this),
		}
		super.updateView(parentParam);
	}

	protected _getHeroInfo(uuid: string): IFormationHeroInfo {
		// 拿最新的英雄信息
		let hero = HeroModule.Ins.getHero(uuid);
		let config = HeroLO.get(hero.code)
		let profession = config.profession
		if (config.isVoidHero && hero.boundHeroUuid) {
			let bindHero = HeroModule.Ins.getHero(hero.boundHeroUuid)
			if (bindHero) {
				profession = HeroLO.get(bindHero.code).profession
			}
		}
		return { code: hero.code, level: hero.level, sectionLevel: hero.sectionLevel, dermaCode: hero.dermaCode, transformLevel: hero.transformLevel, profession: profession };
	}

	protected _getShowHeroList(): IHeroFormationViewHeroItemComponentData[] {
		let dataList = super._getShowHeroList();
		// 拿最新的英雄信息
		dataList.forEach((data) => {
			let oldHeroData = data.hero;
			let newHeroData = { type: oldHeroData.type, code: oldHeroData.code, uuid: oldHeroData.uuid };
			data.hero = newHeroData;
		})
		return dataList;
	}

	private _getUuid2PosMap(): { [uuid: string]: number } {
		return HeroModule.Ins.getUuid2BattlePosMap();
	}

	protected _tryPutOnHero(uuid: string): void {
		super._tryPutOnHero(uuid, 0)
	}

	protected _tryPutDownHero(uuid: string): void {
		if (HeroUtils.isCanLosslessPutDownHero()) {
			let param: IHeroSelectViewData = {
				originUuid: uuid,
			};
			UIMgr.Ins.open(HeroSelectView, UILayerType.View, param);
		} else if (HeroUtils.isCanRebornPutDownHero(uuid)) {
			if (HeroModule.Ins.onPosCount > 1) {
				let param: IHeroRebornPutDownPanelData = {
					heroUuid: uuid,
				};
				UIMgr.Ins.open(HeroRebornPutDownPanel, UILayerType.View, param);
			} else {
				PopMgr.Ins.show(i18n("不能下阵所有队士"));
			}
		} else {
			this._onNormalPutDown(HeroModule.Ins, [uuid]);
		}
	}

	protected _onSwapHero(): void {
		let curFormationState = this._formationComp.getCurFormationState();
		HeroProxy.Ins.HeroChangeFormationRequest({ formation: curFormationState.formation }, []);
	}

	protected _onPutOnHero(uuid: string): void {
		HeroProxy.Ins.HeroPutOnRequest({ uuid: uuid }, []);
	}

	protected _onPutDownHero(uuid: string, extParam: { type: HeroPutDownType_Hero_Enum; replaceHeroUuid?: string }): void {
		HeroProxy.Ins.HeroPutDownRequest({ uuid: uuid, type: extParam.type, newUuid: extParam.replaceHeroUuid }, [
			() => {
				// 无损换将会更新英雄信息，这里要刷新下模型
				this._formationComp.updateModels();
			},
		]);
	}

	private _onHeroListUpdate(): void {
		this._formationComp.updateUuid2BattlePosMap(this._getUuid2PosMap());
		this._updateHeroList();
	}

	private _onNormalPutDown(target: HeroModule, args: any[]): void {
		let putDownUuid = args[0];
		this._formationComp.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType_Hero_Enum.Normal });
	}

	private _onRebornPutDown(target: HeroModule, args: any[]): void {
		let putDownUuid = args[0];
		this._formationComp.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType_Hero_Enum.Rollback });
	}

	private _onChangePutDown(target: HeroModule, args: any[]): void {
		let putDownUuid = args[0];
		let newUuid = args[1];
		this._formationComp.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType_Hero_Enum.Change, replaceHeroUuid: newUuid });
	}
}