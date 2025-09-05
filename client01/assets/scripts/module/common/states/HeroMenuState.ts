import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { HeroMainView } from "../../hero/HeroMainView";
import { IMenuState } from "./IMenuState";

export class HeroMenuState implements IMenuState {
    // viewName = "HeroMainView";
    private _viewName:string;
	public get viewName():string {
		if (this._viewName == null) {
			this._viewName = ClassUtils.getClassName(HeroMainView);
		}
		return this._viewName;
	}

    public open(args: any[]) {
        if (UIMgr.Ins.isOpen(HeroMainView)) {
            return;
        }
        UIMgr.Ins.open(HeroMainView, UILayerType.FullScreen);
    }

    public close() {
        UIMgr.Ins.close(HeroMainView);
    }

    public isLock(): boolean {
        return false;
    }

    public showLockTip() {
        return PopMgr.Ins.show(i18n("暂未开启"));
    }
}