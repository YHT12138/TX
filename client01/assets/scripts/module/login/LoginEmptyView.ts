/**
 * @description: 空的界面，为了阻止弹出界面打开
 */
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseView } from "../../core/view/compoment/BaseView";
import { UIMgr } from "../../core/manager/UIMgr";
import { ExclusiveGroup } from "../../extension/view/types/UILayerType";
import { MutuallyExclusiveViewOrder } from "../common/types/MutuallyExclusiveViewOrder";

@RefClass
export class LoginEmptyView extends BaseView {
	public constructor() {
		super();
		this.skinName = `login/prefabs/view/login/loginEmptyView`;
		UIMgr.Ins.addCloseExclude(LoginEmptyView);
		this.isPlayDefaultCloseSound = false;
	}

	public init(root: cc.Node) {
		super.init(root);
		UIMgr.Ins.addMutuallyExclusive(ExclusiveGroup.Group1, [LoginEmptyView], MutuallyExclusiveViewOrder.AfterLoginViewClose);
	}

	public initRunData(args?: any): void {
		super.initRunData();
	}

	protected addEvents() {
	}

	protected removeEvents() {}

	protected onClose(): void {
		super.onClose();
	}

	destroy() {
		super.destroy();
		UIMgr.Ins.removeMutuallyExclusive(ExclusiveGroup.Group1, [LoginEmptyView]);
	}
}
