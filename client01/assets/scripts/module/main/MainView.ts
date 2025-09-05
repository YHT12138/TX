import { RefClass } from "../../extension/basecore/RefDecorator";
import { BottomMenuView } from "../bottomMenu/BottomMenuView";
import { BaseView } from "../../core/view/compoment/BaseView";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { PerformType } from "../../core/constant/ClientEnum";

@RefClass
export class MainView extends BaseView {
	private _bottomMenuView: BottomMenuView;

	// public static PLAYER_INFO_VISIBILITY_CONFIG: { [key: number]: boolean } = {
	// 	[MODULE_Common_Enum.Hero]: false,
	// 	[MODULE_Common_Enum.Equip]: false,
	// 	[MODULE_Common_Enum.CrystalTower]: false,
	// 	[MODULE_Common_Enum.Risk]: false,
	// 	[MODULE_Common_Enum.Campaign]: false,
	// };

	public constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath("view/mainView");
	}
	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {

		super.init(root);
		this.isBlockInputEvents = false;

		if (this._bottomMenuView == undefined) {
			this._bottomMenuView = new BottomMenuView();
		}
		this._bottomMenuView.init(root);
	}

	public initRunData(){
		this._bottomMenuView.addRedEvent();
	}

	public updateView(args: any) {
		super.updateView(args);

		this._bottomMenuView.updateView();
		// this.updateMainView(null, null);
	}

	public show() {
		super.show();
		this._bottomMenuView.show();
	}

	public hide() {
		super.hide();
		this._bottomMenuView.hide();
	}

	public onClose(){
		if(this._bottomMenuView){
			this._bottomMenuView.removeRedEvent();
		}
		super.onClose()
	}
}
