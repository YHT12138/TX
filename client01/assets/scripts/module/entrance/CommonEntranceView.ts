import { BaseView } from "../../core/view/compoment/BaseView";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { GetCommonRankR_Ranking_S2C, GetCommonRank_Ranking_C2S } from "../../proxy/proto/RankingProto";
import { BattleMgr } from "../battle/BattleMgr";
import { CommonModule } from "../common/CommonModule";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { RankModule } from "../rank/RankModule";
import { RankEventType } from "../rank/types/RankEventType";
import { CommonEntranceComponent } from "./CommonEntranceComponent";
import { EntranceToConfigType } from "./config/EntranceToConfig";
import { EntranceConfigInterface } from "./EntranceConfigInterface";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-10-28 16:58:44
 * @LastEditors: yf
 * @LastEditTime: 2022-05-18 15:58:24
 */
@RefClass
export class CommonEntranceView extends BaseView {
	private _gp_content: cc.Node;
	private _item: cc.Node;
	private title_lb: cc.Label;

	// 记录入口item
	private _itemStore: Dictionary<number, cc.Node> = new Dictionary<number, cc.Node>();
	// 配置信息
	private _params: EntranceToConfigType = undefined;

	public constructor() {
		super();
		this.skinName = `entrance/prefabs/view/commonEntranceView`;
		// this.alwaysCache = true;
		this.isPlayDefaultCloseSound = false;
	}

	public init(root: cc.Node) {
		super.init(root);
		this._gp_content = this.ResBase.getNode("gp_content");
		this._item = this.ResBase.getNode("item");
		this._item.removeFromParent();
		this.title_lb = this.ResBase.getComponent("title_lb", cc.Label);
		this._battleTypes.length = 0;
	}

	public initRunData(params: EntranceToConfigType) {
		this._params = params;
		// AudioMgr.Ins.playSound(AudioConfig.UI_Reward_Get);
		this.title_lb.string = i18n(this._params.titleStr);
		this._updateEntranceList();

		let isEmpty = this._battleTypes.length <= 0;
		if (isEmpty) {
			let entranceCfg = this._params.config as { [moduleID: number]: EntranceConfigInterface };
			// 添加入口 item项，有加入过的更新数据即可。
			for (let index in entranceCfg) {
				let cfgTmp: EntranceConfigInterface = entranceCfg[index];
				if (cfgTmp.isBlock && cfgTmp.isBlock()) {
					continue;
				}

				if (isEmpty) {
					if (cfgTmp.battleType && Array.isArray(cfgTmp.battleType)) {
						cfgTmp.battleType.forEach((battleType: EBattleType_Battle_Enum)=> {
							this._battleTypes.push(battleType);
						})
					} else if(cfgTmp.battleType) {
						this._battleTypes.push(cfgTmp.battleType);
					}
				}
			}
		}
	}

	private _battleTypes = [];

	private _updateEntranceList(): void {
		if (!this._params?.config) return;

		let entranceCfg = this._params.config as { [moduleID: number]: EntranceConfigInterface };
		let entranceArr = [];
		// 添加入口 item项，有加入过的更新数据即可。
		for (let index in entranceCfg) {
			let cfgTmp: EntranceConfigInterface = entranceCfg[index];
			if (cfgTmp.isBlock && cfgTmp.isBlock()) {
				continue;
			}

			entranceArr.push(cfgTmp);
		}

		// 排序
		entranceArr.sort((a: EntranceConfigInterface, b: EntranceConfigInterface) => {
			return a.priority - b.priority;
		});

		// 创建item
		entranceArr.forEach((cfgTmp: EntranceConfigInterface) => {
			let item = this._itemStore.getValue(cfgTmp.moduleId);
			if (!item) {
				item = cc.instantiate(this._item);
				this._itemStore.add(cfgTmp.moduleId, item);
				this._gp_content.addChild(item);
			}

			let component = item.getComponent(CommonEntranceComponent);
			component.setData(cfgTmp);
		});
	}

	private _sendBattle(isShow: boolean) {
		if (isShow) {
			for (let i = 0; i < this._battleTypes.length; i++) {
				let battleType = this._battleTypes[i];
				BattleMgr.Ins.onViewShow(battleType);
			}
		} else {
			for (let i = 0; i < this._battleTypes.length; i++) {
				let battleType = this._battleTypes[i];
				BattleMgr.Ins.onViewHide(battleType);
			}
		}
	}

	private _onGetRankListHandler(target: RankModule, args: any[]) {
		let c2s: GetCommonRank_Ranking_C2S = args[0];
		let s2c: GetCommonRankR_Ranking_S2C = args[1];

		// 需要排除拉排行榜失败的情况，否则 getOpenInfo 会持续调用接口
		if (!s2c.err) {
			this._updateEntranceList();
		}
	}

	addEvents() {
		RankModule.Ins.addListener(RankEventType.GetRankList, this._onGetRankListHandler, this);
		CommonModule.Ins.addListener(CommonModuleEventType.RefreshCommonEntranceView, this._updateEntranceList, this);
		this._sendBattle(true);
	}

	removeEvents() {
		RankModule.Ins.removeListener(RankEventType.GetRankList, this._onGetRankListHandler, this);
		CommonModule.Ins.removeListener(CommonModuleEventType.RefreshCommonEntranceView, this._updateEntranceList, this);
		this._sendBattle(false);
	}

	protected onClose(): void {
		super.onClose();
		this._params = undefined;
		this._battleTypes.length = 0;
		AudioMgr.Ins.playSound(AudioConfig.UI_Switch);
	}

	public destroy(): void {
		
		if(this._item){
			this._item.destroy();
		}
		if(this._itemStore){
			this._itemStore.clear();
		}
		super.destroy();
	}
}
