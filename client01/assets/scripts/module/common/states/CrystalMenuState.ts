import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CrystalTowerMainView } from "../../crystal_tower/CrystalTowerMainView";
import { IMenuState } from "./IMenuState";

export class CrystalMenuState implements IMenuState {
	// viewName = "CrystalTowerMainView";
	private _viewName:string;
	public get viewName():string {
		if (this._viewName == null) {
			this._viewName = ClassUtils.getClassName(CrystalTowerMainView);
		}
		return this._viewName;
	}
	
	public open(args: any[]) {
		UIMgr.Ins.open(CrystalTowerMainView, UILayerType.FullScreen);
	}

	public close() {
		UIMgr.Ins.close(CrystalTowerMainView);
	}

	public isLock(): boolean {
		return false;
	}

	public showLockTip() {
		return PopMgr.Ins.show(i18n("暂未开启"));
	}
}
