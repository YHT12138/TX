import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { BottomMenuBaseSubBtn } from "./BottomMenuBaseSubBtn";

/**
 * @description:
 * @author: Zeros
 */
export class BottomMenuBagBtn extends BottomMenuBaseSubBtn {

	protected getValidState(): boolean {
		return true;
	}

	public addEvents(): void {
		super.addEvents();
		// NoticeMgr.Ins.addNoticeListener(NoticeType.CrystalMenu, this.noticeParent, { x: -48, y: 25 });
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.bagEntryRedpoint, this.noticeSp, this.noticeLb,  { showNum: true, onlyCountOne: false });
		// NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.bagEntryRedpoint, this._bagBtn.node, { showNum: false, onlyCountOne: true });
	}

	public removeEvents(): void {
		super.removeEvents();
		NoticeMgr.Ins.removeNoticeListener(NoticeType.bagEntryRedpoint);
	}
}
