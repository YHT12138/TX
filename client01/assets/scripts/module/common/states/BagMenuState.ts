import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { BagView } from "../../bag/BagView";
import { IMenuState } from "./IMenuState";

export class BagMenuState implements IMenuState {
	private _viewName:string;
	public get viewName():string {
		if (this._viewName == null) {
			this._viewName = ClassUtils.getClassName(BagView);
		}
		return this._viewName;
	}
	
	public open(args: any[]) {
		UIMgr.Ins.open(BagView, UILayerType.FullScreen);
	}

	public close() {
		UIMgr.Ins.close(BagView);
	}

	public isLock(): boolean {
		return false;
	}

	public showLockTip() {
		return PopMgr.Ins.show(i18n("暂未开启"));
	}
}
