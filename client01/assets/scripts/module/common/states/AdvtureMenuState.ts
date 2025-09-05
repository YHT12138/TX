import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { HangUpView } from "../../hangup/HangUpView";
import { IMenuState } from "./IMenuState";

export class AdvtureMenuState implements IMenuState {
	private _viewName:string;
	public get viewName():string {
		if (this._viewName == null) {
			this._viewName = ClassUtils.getClassName(HangUpView);
		}
		return this._viewName;
	}
	public open(args: any[]) {
		UIMgr.Ins.open(HangUpView, UILayerType.FullScreen);
	}

	public close() {
		UIMgr.Ins.close(HangUpView);
	}

	public isLock(): boolean {
		return false;
	}

	public showLockTip() {
		return PopMgr.Ins.show(i18n("暂未开启"));
	}
}
