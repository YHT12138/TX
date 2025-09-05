import { BaseItem } from "../../component/ui/item/BaseItem";
import { ListView } from "../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { BaseView } from "../../core/view/compoment/BaseView";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { ChampionInfo_Champion_S2C, GetPassStageInfo_Champion_C2S, PassInfo_Champion_S2C } from "../../proxy/proto/ChampionProto";
import { ChampionProxy } from "../../proxy/proxy/ChampionProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { ChampionModule } from "./ChampionModule";
import { ChampionPassInfoItemComp, IChampionPassInfoItemCompData } from "./items/ChampionPassInfoItemComp";
import { ChampionModuleEventType } from "./types/ChampionModuleEventType";

export interface IChampionPassInfoViewData {
	// 奖励
	rewardList: IEntityData[];
	championStageId: number;
}

@RefClass
export class ChampionPassInfoView extends BasePanel {
	private info_list: ScrollerListComponent<IChampionPassInfoItemCompData> = undefined;
	private reward_list: ListView = undefined;
	private close_btn: CommonButtonComponent = undefined;

	public constructor() {
		super();
		this.skinName = "champion/prefabs/championPassInfoView";
	}

	public init(root: cc.Node): void {
		super.init(root);
		this.info_list = this.ResBase.getComponent("info_list", ScrollerListComponent);
		this.info_list.setItemComponent(ChampionPassInfoItemComp);
		this.reward_list = this.ResBase.getComponent("reward_list", ListView);
		this.reward_list.setItemComponent(BaseItem);
		this.close_btn = this.ResBase.getComponent("close_btn", CommonButtonComponent);
	}

	public initRunData(args?: IChampionPassInfoViewData) {
		super.initRunData(args);

		let c2s: GetPassStageInfo_Champion_C2S = new GetPassStageInfo_Champion_C2S();
		c2s.id = args.championStageId;
		ChampionProxy.Ins.GetPassStageInfoRequest(c2s, []);
		this.reward_list.dataProvider = args.rewardList;
	}

	protected addEvents(): void {
		super.addEvents();
		this.close_btn.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandler, this);
		ChampionModule.Ins.addListener(ChampionModuleEventType.GetPassStageInfoRResponse, this._onGetPassStageInfoRResponseHandler, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this.close_btn.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandler, this);
		ChampionModule.Ins.removeListener(ChampionModuleEventType.GetPassStageInfoRResponse, this._onGetPassStageInfoRResponseHandler, this);
	}

	/**
	 * 关闭界面
	 */
	private _onCloseBtnTouchEndHandler() {
		this.close();
	}

	/**
	 * 拉取挑战信息成功回调
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onGetPassStageInfoRResponseHandler(target: ChampionModule, args: [List<PassInfo_Champion_S2C>]) {
		let passList: List<PassInfo_Champion_S2C> = args[0];
		if (!passList) {
			this.info_list.dataProvider = [];
			return;
		}

		// 按战力升序排序
		passList.sort((pre: PassInfo_Champion_S2C, next: PassInfo_Champion_S2C) => {
			let preFight = pre.battleRecord?.teams?.get(0)?.baseInfo?.fightCap ?? 0;
			let nextFight = next.battleRecord?.teams?.get(0)?.baseInfo?.fightCap ?? 0;
			return preFight - nextFight;
		});

		let data: IChampionPassInfoItemCompData[] = [];
		passList.forEach((passInfo: PassInfo_Champion_S2C, index: number) => {
			data.push({
				passInfo: passInfo,
				rank: index + 1,
			});
		});
		this.info_list.dataProvider = data;
	}

	public updateView(params?: IChampionPassInfoViewData): void {
		super.updateView(params);
	}
}
