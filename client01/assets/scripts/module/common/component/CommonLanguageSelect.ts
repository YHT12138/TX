import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { LanguageType } from "../../../extension/language/LanguageType";
import { SettingModule } from "../../setting/SettingModule";
import { SettingModuleEventType } from "../../setting/types/SettingModuleEventType";
import { DeviceUtils } from "../../../extension/utils/DeviceUtils";
import { CommonButtonComponent } from "./CommonButtonComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameButton } from "../../../extension/game/GameButton";


@RefClass
export class CommonLanguageSelect extends BasePanel {
	private lang_list: ScrollerListComponent<any>;
	private _btn_close: CommonButtonComponent;
	private _btn: GameButton;

	private _curViewType: LanguageType;
    private dataProvider = []

	constructor() {
		super();
		this.skinName = "resources/prefabs/common/commonLanguageSelect";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.lang_list = this.ResBase.getComponent("item", ScrollerListComponent);
		this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this._btn = this.ResBase.getComponent("btn", GameButton);
	}

	protected addEvents() {
		super.addEvents();
		SettingModule.Ins.addListener(SettingModuleEventType.LanguageUpdate, this._onLanguageUpdateHandler, this);
		this.lang_list.addItemTouchEvent(this.onItemTap, this);
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this.close, this);
		this._btn.addListener(BtnEventType.OnTouchEnd, this._onSwitchBtnHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		SettingModule.Ins.removeListener(SettingModuleEventType.LanguageUpdate, this._onLanguageUpdateHandler, this);
		this.lang_list.removeItemTouchEvent(this.onItemTap, this);
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this.close, this);
		this._btn.removeListener(BtnEventType.OnTouchEnd, this._onSwitchBtnHandler, this);
	}

	public initRunData() {
		super.initRunData();

		let curLang = SettingModule.Ins.language;
		let langTypeMap = [
            {
                index: LanguageType.Chinese,
                isSelected: curLang == LanguageType.Chinese,
				backgroundSelected: curLang == LanguageType.Chinese ? 'resources/ui/common/language/syz' : '',
                text: "简体中文",
            },
            {
                index: LanguageType.ChineseTraditional,
				isSelected: curLang == LanguageType.ChineseTraditional,
				backgroundSelected: curLang == LanguageType.ChineseTraditional ? 'resources/ui/common/language/syz' : '',
                text: "繁体中文",
            },
            // {
            //     index: LanguageType.English,
			// 	isSelected: curLang == LanguageType.English,
			// 	backgroundSelected: curLang == LanguageType.English ? 'resources/ui/common/language/syz' : '',
            //     text: "英文",
            // },
        ]

		this.dataProvider = langTypeMap
		this.lang_list.dataProvider = langTypeMap;
		this._curViewType = curLang;
	}

	onItemTap(args: any, index: number, data: any) {
        if (this._curViewType == data.index) return
        let curIndex = 0
        this.dataProvider.forEach((e, index) => {
            if (e.index == this._curViewType)
                curIndex = index
        })
        let curData = this.dataProvider[curIndex]
        if (curData) {
            curData.isSelected = false
        }
        this.lang_list.updateItem(curIndex, curData)
        this._curViewType = data.index

        this.dataProvider.forEach((e, index) => {
            if (e.index == this._curViewType)
                curIndex = index
        })
        curData = this.dataProvider[curIndex]
        if (curData) {
            curData.isSelected = true
        }
        this.lang_list.updateItem(curIndex, curData)
    }

	private _onSwitchBtnHandler() {
		SettingModule.Ins.language = this._curViewType;
	}

	private _onLanguageUpdateHandler() {
		if (window.jsb && !DeviceUtils.Ins.IsXyx) {
			cc.game.restart();
		} else {
			location.reload();
		}
	}
}