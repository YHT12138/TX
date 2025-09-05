import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { HeroEquipMainView } from "../../heroEquip/HeroEquipMainView";
import { IMenuState } from "./IMenuState";

export class EquipmentMenuState implements IMenuState {
	// viewName = "HeroEquipMainView";
	private _viewName: string;
	public get viewName(): string {
		if (this._viewName == null) {
			this._viewName = ClassUtils.getClassName(HeroEquipMainView);
		}
		return this._viewName;
	}

	public open(args: any[]) {
		if (UIMgr.Ins.isOpen(HeroEquipMainView)) {
			return;
		}
		UIMgr.Ins.open(HeroEquipMainView, UILayerType.FullScreen, args[0]);
	}

	public close() {
		UIMgr.Ins.close(HeroEquipMainView);
	}

	public isLock(): boolean {
		return false;
	}

	public showLockTip() {
		return PopMgr.Ins.show(i18n("暂未开启"));
	}
}
