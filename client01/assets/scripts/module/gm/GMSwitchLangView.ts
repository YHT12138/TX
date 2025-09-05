import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { GameMgr } from "../../core/manager/GameMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { LanguageType } from "../../extension/language/LanguageType";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { SettingModule } from "../setting/SettingModule";
import { SettingModuleEventType } from "../setting/types/SettingModuleEventType";
import { GMSwitchLanguageItem } from "./GMSwitchLanguageItem";
import { GMSwitchLanguageItemVo } from "./vos/GMSwitchLanguageItemVo";

@RefClass
export class GMSwitchLangView extends BasePanel {
	private lang_list: ScrollerListComponent<GMSwitchLanguageItemVo>;

	constructor() {
		super();
		this.skinName = "gm/prefabs/gm_switch_language";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.lang_list = this.ResBase.getComponent("lang_list", ScrollerListComponent);
		this.lang_list.setItemComponent(GMSwitchLanguageItem);
	}

	public initRunData() {
		super.initRunData();

		let langTypeMap = {
			[LanguageType.Default]: "默认（中文）",
			[LanguageType.Chinese]: "中文",
			[LanguageType.ChineseTraditional]: "繁体中文",
			[LanguageType.English]: "英文",
		};

		let curLang = SettingModule.Ins.language;
		let dataProvider = [];
		for (let type in langTypeMap) {
			let langDesc = langTypeMap[type];

			let vo = new GMSwitchLanguageItemVo();
			vo.langDesc = langDesc;
			vo.langType = +type;
			vo.curLang = +type == curLang;

			dataProvider.push(vo);
		}

		this.lang_list.dataProvider = dataProvider;
	}

	protected addEvents() {
		super.addEvents();
		SettingModule.Ins.addListener(SettingModuleEventType.LanguageUpdate, this._onLanguageUpdateHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		SettingModule.Ins.removeListener(SettingModuleEventType.LanguageUpdate, this._onLanguageUpdateHandler, this);
	}

	private _onLanguageUpdateHandler() {
		//GameMgr.Ins.restart();
		// cc.game.restart();
		//location.reload();
		if (window.jsb && !DeviceUtils.Ins.IsXyx) {
			cc.game.restart();
		} else {
			location.reload();
		}

	}
}
