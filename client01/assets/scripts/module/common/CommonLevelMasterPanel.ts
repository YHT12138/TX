/*
 * @Descripttion: 通用的大师属性界面 只负责显示 条件判断等代码由外部搞定
 * @Author: yf
 * @Date: 2022-02-14 15:30:13
 * @LastEditors: yf
 * @LastEditTime: 2022-03-28 16:47:01
 */
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { CommonButtonComponent } from "./component/CommonButtonComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CommonLevelMasterPanelItem, ILevelMasterPanelItemData } from "./CommonLevelMasterPanelItem";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ResPathUtils } from "../../core/utils/ResPathUtils";

export interface ILevelMasterViewData {
    configs: ILevelMasterPanelItemData[];
    title: string;
    tip?: string;
    ext?: any;
}

@RefClass
export class CommonLevelMasterPanel extends BasePanel {
    private _lb_title: cc.Label;
    private _lb_tip: cc.Label;
    private _content: ScrollerListComponent<ILevelMasterPanelItemData>;
    private _backButton: CommonButtonComponent;
    private _data: ILevelMasterViewData;

    public constructor() {
        super()
        this.skinName = ResPathUtils.getPrefabPath("view/common/commonLevelMasterPanel");
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._lb_title = this.ResBase.getComponent("lb_title", cc.Label);
        this._lb_tip = this.ResBase.getComponent("lb_tip", cc.Label);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._backButton = this.ResBase.getComponent("backButton", CommonButtonComponent);

        this._content.setItemComponent(CommonLevelMasterPanelItem);
    }

    public updateView(args: ILevelMasterViewData) {
        super.updateView(args);
        if (args) {
            this._data = args;
        }

        if (this._data.title) {
            this._lb_title.string = this._data.title || "";
        }
        if (this._data.tip) {
            this._lb_tip.string = this._data.tip || i18n("所有已激活的属性均可以累加");
        }

        this._content.dataProvider = this._data.configs
    }

    protected addEvents() {
        this._backButton.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents() {
        this._backButton.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

}