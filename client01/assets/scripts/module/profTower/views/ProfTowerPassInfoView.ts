/*
 * @Author: yg
 * @Date: 2023/07/12
 * @Description: 职业塔通关信息界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { PassInfo_ProfPagoda_S2C } from "../../../proxy/proto/ProfPagodaProto";
import { ProfPagodaProxy } from "../../../proxy/proxy/ProfPagodaProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { ProfTowerModule } from "../ProfTowerModule";
import { IProfTowerPassInfoItemCompData, ProfTowerPassInfoItemComp } from "../items/ProfTowerPassInfoItemComp";
import { ProfTowerModuleEventType } from "../types/ProfTowerModuleEventType";

export interface IProfTowerPassInfoViewData {
	moduleId: MODULE_Common_Enum;
	rewardList: IEntityData[];
	stageId: number;
}

@RefClass
export class ProfTowerPassInfoView extends BasePanel {
	private info_list: ScrollerListComponent<IProfTowerPassInfoItemCompData> = undefined;
	private reward_list: ListView = undefined;
	private close_btn: CommonButtonComponent = undefined;

	public constructor() {
		super();
		this.skinName = "profTower/prefabs/profTowerPassInfoView";
	}

	public init(root: cc.Node): void {
		super.init(root);
		this.info_list = this.ResBase.getComponent("info_list", ScrollerListComponent);
		this.info_list.setItemComponent(ProfTowerPassInfoItemComp);
		this.reward_list = this.ResBase.getComponent("reward_list", ListView);
		this.reward_list.setItemComponent(BaseItem);
		this.close_btn = this.ResBase.getComponent("close_btn", CommonButtonComponent);
	}

	public initRunData(args?: IProfTowerPassInfoViewData): void {
		super.initRunData(args);

		ProfPagodaProxy.Ins.GetPassStageInfoRequest({ moduleId: args.moduleId, id: args.stageId }, []);
		this.reward_list.dataProvider = args.rewardList;
	}

	protected addEvents(): void {
		super.addEvents();
		this.close_btn.addListener(BtnEventType.OnTouchEnd, this.close, this);
		ProfTowerModule.Ins.addListener(ProfTowerModuleEventType.GetPassStageInfoRResponse, this._onGetPassStageInfoRResponseHandler, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this.close_btn.removeListener(BtnEventType.OnTouchEnd, this.close, this);
		ProfTowerModule.Ins.removeListener(ProfTowerModuleEventType.GetPassStageInfoRResponse, this._onGetPassStageInfoRResponseHandler, this);
	}

	public updateView(arg?: IProfTowerPassInfoViewData): void {
		super.updateView(arg);
	}

	private _onGetPassStageInfoRResponseHandler(target: ProfTowerModule, args: [List<PassInfo_ProfPagoda_S2C>]): void {
		let passList: List<PassInfo_ProfPagoda_S2C> = args[0];
		if (!passList) {
			this.info_list.dataProvider = [];
			return;
		}

		// 按战力升序排序
		passList.sort((pre, next) => {
			if (pre.battleDt != next.battleDt) {
				return pre.battleDt - next.battleDt;
			}


			let preFight = pre.battleRecord?.teams?.get(0)?.baseInfo?.fightCap ?? 0;
			let nextFight = next.battleRecord?.teams?.get(0)?.baseInfo?.fightCap ?? 0;
			return preFight - nextFight;
		});

		let data: IProfTowerPassInfoItemCompData[] = [];
		passList.forEach((passInfo, index: number) => {
			data.push({
				passInfo: passInfo,
				rank: index + 1,
			});
		});
		this.info_list.dataProvider = data;
	}
}