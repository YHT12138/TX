import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ColorCostBtnComponent } from "../component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../component/CommonButtonComponent";
import { IEntityData } from "../entites/base/IEntityData";
import { IEntityDataLoader } from "../entites/loader/IEntityDataLoader";

export interface CommonResetViewData {
	// 自定义提示语
	tip: string;
	// 重置消耗
	cost: IEntityDataLoader;
	// 返还的资源
	reward: IEntityData[];
	// 确认重置回调
	confirmCB: () => void;
}

@RefClass
export class CommonResetView extends BasePanel {
	private _tip_lb: cc.RichText;
	private _confirmBtn: ColorCostBtnComponent;
	private _btn_close: CommonButtonComponent;
	private reward_list: ListView;

	constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath("view/common/common_reset_view");
	}

	public init(root: cc.Node) {
		super.init(root);
		this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this._tip_lb = this.ResBase.getComponent("tip_lb", cc.RichText);
		this._confirmBtn = this.ResBase.getComponent("confirmBtn", ColorCostBtnComponent);
		this.reward_list = this.ResBase.getComponent("reward_list", ListView);
		this.reward_list.setItemComponent(BaseItem);
	}

	protected addEvents() {
		super.addEvents();
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.addListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.removeListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
	}

	/**关闭界面 */
	private _onCloseBtnTouchEndHandle() {
		this.close();
	}

	private _onConfirmBtnTouchEndHandle() {
		this.close();

		let confirmCB = this._vo.confirmCB;

		this._vo.confirmCB = null;

		confirmCB && confirmCB();
	}

	private _vo: CommonResetViewData;

	public updateView(vo: CommonResetViewData) {
		super.updateView(vo);
		if (vo.tip == "" || vo.tip == null) {
			return;
		}
		this._vo = vo;
		this._tip_lb.string = this._vo.tip;

		if (vo.cost) {
			this._confirmBtn.costIcon.node.active = true;
			this._confirmBtn.costIcon.source = vo.cost.icon;
			this._confirmBtn.costNum.string = "x" + vo.cost.num;
		} else {
			this._confirmBtn.costIcon.node.active = false;
			this._confirmBtn.costNum.string = i18n("免费");
		}

		this.reward_list.dataProvider = vo.reward ?? [];
	}
}
