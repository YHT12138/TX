import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonEntranceView } from "../../entrance/CommonEntranceView";
import { EntranceToConfig } from "../../entrance/config/EntranceToConfig";
import { IMenuState } from "./IMenuState";

export class CampaignMenuState implements IMenuState {
	private _viewName:string;
	public get viewName():string {
		if (this._viewName == null) {
			this._viewName = ClassUtils.getClassName(CommonEntranceView);
		}
		return this._viewName;
	}
	public open(args: any[]) {
		UIMgr.Ins.open(CommonEntranceView, UILayerType.FullScreen, EntranceToConfig.Pve);
	}

	public close() {
		UIMgr.Ins.close(CommonEntranceView);
	}

	public isLock(): boolean {
		return false;
	}

	public showLockTip() {
		return PopMgr.Ins.show(i18n("暂未开启"));
	}
}
