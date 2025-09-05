import { BasePanel } from "../../core/view/compoment/BasePanel";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GuildModule } from "./GuildModule";

/**
 * 蝶屋基础 BasePanel类
 */
@RefClass
export abstract class GuildBasePanel extends BasePanel implements IGuildView {
	public initRunData(args?: any) {
		if (!GuildModule.Ins.recordOpenView.contains(this)) {
			GuildModule.Ins.recordOpenView.push(this);
		}
		super.initRunData(args);
	}

	protected onClose() {
		super.onClose();
		if (GuildModule.Ins.recordOpenView.contains(this)) {
			GuildModule.Ins.recordOpenView.remove(this);
		}
	}

	/**
	 * 关闭全部已经打开的界面
	 */
	public closeAllView(): void {
		GuildModule.Ins.recordOpenView.forEach((view: BaseView) => {
			view.close();
		});
	}
}
