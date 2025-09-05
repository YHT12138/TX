import { RefClass } from "../../extension/basecore/RefDecorator";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { FishTankModule } from "./FishTankModule";
import { FishTankUpInfoItemVo } from "./vos/FishTankUpInfoItemVo";
import { FishTankUpInfoItem } from "./components/FishTankUpInfoItem";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { FishingBoxUpgradeLO } from "../../config/FishingBoxUpgradeLO";
import { FishTypeLO } from "../../config/FishTypeLO";
import { FishTankUpgradeResultViewVo } from "./vos/FishTankUpgradeResultViewVo";
import { GameSpine } from "../../extension/game/GameSpine";
import { CommonEffectUtils } from "../common/utils/CommonEffectUtils";

@RefClass
export class FishTankUpgradeResultView extends BasePanel {
	private fish_up_info_list: ScrollerListComponent<FishTankUpInfoItemVo>;
	private win_eff: GameSpine;
	private fullLevel_img: cc.Node;

	private _data: FishTankUpgradeResultViewVo = null;
	//
	private _module: FishTankModule = FishTankModule.Ins;

	constructor() {
		super();
		this.skinName = "fish_tank/prefabs/fish_tank_upgrade_result_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.fish_up_info_list = this.ResBase.getComponent("fish_up_info_list", ScrollerListComponent);
		this.fish_up_info_list.setItemComponent(FishTankUpInfoItem);
		this.win_eff = this.ResBase.getComponent("win_eff", GameSpine);
		this.fullLevel_img = this.ResBase.getNode("fullLevel_img");
	}

	public initRunData(args: FishTankUpgradeResultViewVo) {
		super.initRunData(args);
		this._data = args;

		if (this.win_eff.isLoaded) {
			CommonEffectUtils.setDagongwanchengShowBone(this.win_eff, "FishTankUpgradeResultView");
			this.win_eff.play(this.win_eff.animation, false, true);
		} else {
			this.win_eff.setLoadCompletedHandle(() => {
				this.win_eff.setLoadCompletedHandle(null);
				CommonEffectUtils.setDagongwanchengShowBone(this.win_eff, "FishTankUpgradeResultView");
				this.win_eff.play(this.win_eff.animation, false, true);
			});
		}

		this._updateUpList();
	}

	protected addEvents() {
		super.addEvents();
	}

	protected removeEvents() {
		super.removeEvents();
	}

	/**
	  * 更新升级信息
	  */
	private _updateUpList() {
		let dataProvider: FishTankUpInfoItemVo[] = [];
		let curLevelUpgradeCfg = FishingBoxUpgradeLO.get(this._data.level);
		let nextLevelUpgradeCfg = FishingBoxUpgradeLO.get(curLevelUpgradeCfg.nextLevel);
		let vo1 = new FishTankUpInfoItemVo();
		vo1.index = 0;
		vo1.str1 = i18n("当前");
		vo1.str2 = i18n(curLevelUpgradeCfg.level + "级");
		vo1.str3 = nextLevelUpgradeCfg ? i18n(nextLevelUpgradeCfg.level + "级") : "";
		vo1.isStr2Right = nextLevelUpgradeCfg ? false : true;
		dataProvider.push(vo1);

		(<any[]>curLevelUpgradeCfg.fishCfg).forEach((info: number[], index: number) => {
			let type = info[0];
			let num = info[1];
			let typeCfg = FishTypeLO.get(type);

			let vo = new FishTankUpInfoItemVo();
			vo.index = index + 1;
			vo.str1 = typeCfg.name;
			vo.str2 = i18n(num + "条");
			vo.isStr2Right = nextLevelUpgradeCfg ? false : true;
			dataProvider.push(vo);
		});

		this.fullLevel_img.active = false;
		if (nextLevelUpgradeCfg) {
			(<any[]>nextLevelUpgradeCfg.fishCfg).forEach((info: number[], index: number) => {
				let num = info[1];

				let vo = dataProvider[index + 1];
				vo.str3 = i18n(num + "条");
			});
		} else {
			this.fullLevel_img.active = true;
		}
		
		if (curLevelUpgradeCfg.attributeBonuses) {
			let vo2 = new FishTankUpInfoItemVo();
			vo2.index = 0;
			vo2.str1 = i18n("置物坊内生物");
			vo2.str2 = i18n`全属性+${curLevelUpgradeCfg.attributeBonuses / 10000}%`;
			vo2.str3 = nextLevelUpgradeCfg ? i18n`全属性+${nextLevelUpgradeCfg.attributeBonuses / 10000}%` : "";
			vo2.isStr2Right = nextLevelUpgradeCfg ? false : true;
			dataProvider.push(vo2);
		}


		this.fish_up_info_list.dataProvider = dataProvider;
	}

	protected onClose() {
		super.onClose();
	}
}
