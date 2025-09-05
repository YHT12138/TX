import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { BottomMenuBaseSubBtn } from "./BottomMenuBaseSubBtn";

/**
 * @description:
 * @author: Zeros
 */
export class BottomMenuCrystalBtn extends BottomMenuBaseSubBtn {

	protected getValidState(): boolean {
		return true;
	}

	public addEvents(): void {
		super.addEvents();
		// NoticeMgr.Ins.addNoticeListener(NoticeType.CrystalMenu, this.noticeParent, { x: -48, y: 25 });
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.CrystalMenu, this.noticeSp, this.noticeLb,  { showNum: true, onlyCountOne: false });
	}

	public removeEvents(): void {
		super.removeEvents();
		NoticeMgr.Ins.removeNoticeListener(NoticeType.CrystalMenu);
	}
}
