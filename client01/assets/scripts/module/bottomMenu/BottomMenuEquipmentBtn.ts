import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { BottomMenuBaseSubBtn } from "./BottomMenuBaseSubBtn";

/**
 * @description:
 * @author: Zeros
 */
export class BottomMenuEquipmentBtn extends BottomMenuBaseSubBtn {

	protected getValidState(): boolean {
		return true;
	}

	public addEvents(): void {
		super.addEvents();
		// NoticeMgr.Ins.addNoticeListener(NoticeType.EquipmentMenu, this.noticeParent,{ x: -48, y: 25 });
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.EquipmentMenu, this.noticeSp, this.noticeLb,  { showNum: true, onlyCountOne: false });
	}

	public removeEvents(): void {
		super.removeEvents();
		NoticeMgr.Ins.removeNoticeListener(NoticeType.EquipmentMenu);
	}
}
