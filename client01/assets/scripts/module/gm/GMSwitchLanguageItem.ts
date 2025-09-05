import { IListItem } from "../../component/ui/list/ListView";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { LanguageType } from "../../extension/language/LanguageType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { SettingModule } from "../setting/SettingModule";
import { GMSwitchLangView } from "./GMSwitchLangView";
import { GMSwitchLanguageItemVo } from "./vos/GMSwitchLanguageItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class GMSwitchLanguageItem extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(cc.Node)
	cur_flag: cc.Node = undefined;

	@property(cc.Label)
	lang_lb: cc.Label = undefined;

	@property(CommonButtonComponent)
	switch_btn: CommonButtonComponent = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GMSwitchLanguageItemVo;
	public get data(): GMSwitchLanguageItemVo {
		return this._data;
	}
	public set data(data: GMSwitchLanguageItemVo) {
		this._data = data;
		this._dirty = true;
	}

	onEnable() {
		this.switch_btn.addListener(BtnEventType.OnTouchEnd, this._onSwitchBtnHandler, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			this.lang_lb.string = this._data.langDesc;
			this.cur_flag.active = this._data.curLang;
		}
	}

	onDisable() {
		this.switch_btn.removeListener(BtnEventType.OnTouchEnd, this._onSwitchBtnHandler, this);
	}

	private _onSwitchBtnHandler() {
		if (LanguageType.English == this._data.langType) {
			PopMgr.Ins.show("暂不支持英文版本");
			UIMgr.Ins.close(GMSwitchLangView);
			return;
		}
		SettingModule.Ins.language = this._data.langType;
	}
}
