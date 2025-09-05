import { BottomMenuBaseSubBtn } from "./BottomMenuBaseSubBtn";

/**
 * @description:
 * @author: Zeros
 */
export class BottomMenuAdventureBtn extends BottomMenuBaseSubBtn {

	protected getValidState(): boolean {
		return true;
	}

	public addEvents(): void {
		super.addEvents();
		this.noticeSp.node.active = false;
		this.noticeLb.node.active = false;
		// NoticeMgr.Ins.addNoticeListener(NoticeType.Hangup, this.noticeParent, { x: 56, y: 42 });
		// NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.Hangup, this.noticeSp, this.noticeLb, { showNum: true, onlyCountOne: true });
	} 

	// public removeEvents(): void {
	// 	super.removeEvents();
	// 	// NoticeMgr.Ins.removeNoticeListener(NoticeType.Hangup);
	// }
}
