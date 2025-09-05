import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { SeasonArenaProxy } from "../../proxy/proxy/SeasonArenaProxy";
import { SeasonArenaBattleRecordItem } from "./components/SeasonArenaBattleRecordItem";
import { SeasonArenaModule } from "./SeasonArenaModule";
import { SeasonArenaType } from "./types/SeasonArenaType";
import { SeasonArenaBattleRecordItemVo } from "./vos/SeasonArenaBattleRecordItemVo";

@RefClass
export class SeasonArenaBattleRecordView extends BasePanel {
	private player_info_list: ScrollerListComponent<SeasonArenaBattleRecordItemVo>;

	private _module: SeasonArenaModule = SeasonArenaModule.Ins;

	constructor() {
		super();
		this.skinName = "season_arena/prefabs/view/season_arena_battle_record_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.player_info_list = this.ResBase.getComponent("player_info_list", ScrollerListComponent);
		this.player_info_list.setItemComponent(SeasonArenaBattleRecordItem);
	}

	public initRunData() {
		super.initRunData();
		this._updateChalList();
	}

	protected addEvents() {
		super.addEvents();

		SeasonArenaModule.Ins.addListener(SeasonArenaType.RecordsUpdate, this._onRecordsUpdateHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();

		SeasonArenaModule.Ins.removeListener(SeasonArenaType.RecordsUpdate, this._onRecordsUpdateHandler, this);
	}

	/**
	 * 刷新列表回调
	 */
	private _onRecordsUpdateHandler() {
		this._updateChalList();
	}

	public updateView(args?: any) {
		super.updateView(args);
	}

	/**
	 * 从服务端拉取排名信息并更新列表
	 */
	private _updateChalList() {
		if (this._module.records) {
			this.player_info_list.dataProvider = this._module.records.getArray();
		} else {
			SeasonArenaProxy.Ins.GetBattleRecordRequest([]);
		}
	}

	protected onClose(): void {
		super.onClose();
	}
}
