import { RefClass } from "../../extension/basecore/RefDecorator";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { FishTankModule } from "./FishTankModule";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { FishTankChooseFishItem } from "./components/FishTankChooseFishItem";
import { FishTankChooseFishItemVo } from "./vos/FishTankChooseFishItemVo";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { FishTankChangeFishViewVo } from "./vos/FishTankChangeFishViewVo";
import { List } from "../../extension/basecore/List";
import { Fish_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { FishingModule } from "../fishing/FishingModule";
import { FishLO } from "../../config/FishLO";
import { FishTypeLO } from "../../config/FishTypeLO";
import { BattleFormationModule } from "../battleFormation/BattleFormationModule";

@RefClass
export class FishTankChangeFishView extends BasePanel {
	private readonly ScrollViewHeight = [570, 785];

	private fish_list: ScrollerListComponent<FishTankChooseFishItemVo>;
	private backBtn: CommonButtonComponent;
	private cur_fishing_gp: cc.Node;
	private cur_fishing_lb: GameLabel;
	private cur_fishing_item: FishTankChooseFishItem;
	private my_fish_desc_lb: GameLabel;
	private my_fish_num_lb: GameLabel;
	private tip_lb: cc.Node;

	private _data: FishTankChangeFishViewVo = null;
	//
	private _module: FishTankModule = FishTankModule.Ins;

	constructor() {
		super();
		this.skinName = "fish_tank/prefabs/fish_tank_change_fish_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.fish_list = this.ResBase.getComponent("fish_list", ScrollerListComponent);
		this.fish_list.setItemComponent(FishTankChooseFishItem);
		this.backBtn = this.ResBase.getComponent("backBtn", CommonButtonComponent);
		this.cur_fishing_gp = this.ResBase.getNode("cur_fishing_gp");
		this.cur_fishing_lb = this.ResBase.getComponent("cur_fishing_lb", GameLabel);
		this.cur_fishing_item = this.ResBase.getComponent("cur_fishing_item", FishTankChooseFishItem);
		this.my_fish_num_lb = this.ResBase.getComponent("my_fish_num_lb", GameLabel);
		this.my_fish_desc_lb = this.ResBase.getComponent("my_fish_desc_lb", GameLabel);
		this.tip_lb = this.ResBase.getNode("tip_lb");
		this.tip_lb.active = false;
	}

	public initRunData(args: FishTankChangeFishViewVo) {
		super.initRunData(args);

		this._data = args
	}

	protected addEvents() {
		super.addEvents();
		this.backBtn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.backBtn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
	}

	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	public updateView(args: any): void {
		super.updateView(args);


		let curFishing: Fish_GameDef_S2C = null;
		if (this._data.teamId) {
			let uuidInfo = BattleFormationModule.Ins.getTeamHeroMainFishUuidsInfo(this._data.teamId, this._data.heroUuid);
			let uuids = uuidInfo.getValue(this._data.fishType);
			let targetUuid = uuids?.[this._data.pos];
			if (targetUuid) {
				curFishing = FishingModule.Ins.getFish(targetUuid);
			}
		}  else {
			let fishTankClientInfoS2C = this._module.getFishTankClientInfoByUuid(this._data.heroUuid);
			if (fishTankClientInfoS2C.fishInfos?.length > 0) {
				let curTypeFishInfos = fishTankClientInfoS2C.fishInfos.getValue(this._data.fishType)
				if (curTypeFishInfos?.fishInfo) {
					let fishInfo =  this._module.getFishByPos(this._data.pos, curTypeFishInfos.fishInfo);
					curFishing = FishingModule.Ins.getFish(fishInfo?.uuid);
				}
			}
		}
		
		// 当前穿戴的鱼
		let fishTypeCfg = FishTypeLO.get(this._data.fishType);
		if (curFishing) {
			this.cur_fishing_gp.active = true;
			this.fish_list.scrollerView.node.height = this.ScrollViewHeight[0];

			this.cur_fishing_lb.string = fishTypeCfg.name;

			let vo = new FishTankChooseFishItemVo();
			vo.fishS2C = curFishing;
			vo.heroUuid = this._data.heroUuid;
			vo.pos = this._data.pos;
			vo.onPos = true;
			vo.teamId = this._data.teamId;
			this.cur_fishing_item.data = vo;
		} else {
			this.cur_fishing_gp.active = false;
			this.fish_list.scrollerView.node.height = this.ScrollViewHeight[1];
		}

		// 背包中的鱼
		let dataProvider: FishTankChooseFishItemVo[] = [];

		let fishList: List<Fish_GameDef_S2C> = this._module.getFishByType(this._data.fishType);
		for (let i = 0, len = fishList.length; i < len; i++) {
			let fishS2C: Fish_GameDef_S2C = fishList.get(i);
			if (curFishing && curFishing.uuid == fishS2C.uuid) {
				continue;
			}
			if (this._data.teamId) {
				if (BattleFormationModule.Ins.getTeamFish(this._data.teamId, fishS2C.uuid)) continue;
			} else {
				if (this._module.isInFishTank(fishS2C.uuid)) continue;
			}

			let vo = new FishTankChooseFishItemVo();
			vo.fishS2C = fishS2C;
			vo.heroUuid = this._data.heroUuid;
			vo.pos = this._data.pos;
			vo.onPos = false;
			vo.teamId = this._data.teamId;
			dataProvider.push(vo);
		}		

		dataProvider.sort((fishA: FishTankChooseFishItemVo, fishB: FishTankChooseFishItemVo) => {
			let fishACfg = FishLO.get(fishA.fishS2C.code);
			let fishBCfg = FishLO.get(fishB.fishS2C.code);
			if (fishACfg.color != fishBCfg.color) {
				return fishBCfg.color - fishACfg.color;
			}
			if (fishA.fishS2C.size != fishB.fishS2C.size) {
				return fishB.fishS2C.size - fishA.fishS2C.size;
			}
			return 0;
		});

		this.fish_list.dataProvider = dataProvider;
		// this.my_fish_num_lb.string = `${dataProvider.length}/${this._module.fishTypeHighLimitMap.getValue(this._data.fishType)}`;
		this.my_fish_num_lb.string = `${dataProvider.length}`;
		this.my_fish_desc_lb.string = `拥有${fishTypeCfg.name}：`;
	}


	protected onClose() {
		super.onClose();
	}
}
