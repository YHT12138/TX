/**
 * 大富翁活动（丢骰子）
 */
import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { ACTIVITY_ENTRANCE, PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { LogMgr } from "../../../extension/log/LogMgr";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView343 } from "../view/343/ActView343";

@RegisterActConfig(EActivityType_Activity_Enum.Monopoly)
export class ActConfig343 implements ActivityConfigInterface {
	code = EActivityType_Activity_Enum.Monopoly;
	view = ActView343;

	moduleInfo = {
		onDataUpdate: (code: number, oldData: any, newData: any) => {
			this.code = code;

			if (!oldData) {
				//第一次进入，添加监听
				let info = ActivityModule.Ins.getInfo(code);
				info?.config?.[1]?.[0]?.[1] && BagModule.Ins.addItemListen(parseInt(info.config[1][0][1]), this.updateRedPoint, this);
			}
			return newData;
		},
		onPassDay: (code: number) => {
			let info = ActivityModule.Ins.getInfo(code);
			info?.config?.[1]?.[0]?.[1] && BagModule.Ins.removeItemListen(parseInt(info.config[1][0][1]), this.updateRedPoint, this);
		},
		isOpen: (code: EActivityType_Activity_Enum) => {
			return true;
		},
		noticeFunc: (code: any) => {
			// let eleCfg = ActivityElementLO.get(code);
			// let converCode = JSON.parse(eleCfg.element);
			// if (converCode) {
			// 	NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[converCode], converCode);
			// } else {
			// 	LogMgr.logWarning("找不到对应活动 ", code);
			// }

			let show343 = false;
			let info = ActivityModule.Ins.getInfo(code);
			if (EntityDataLoader.Ins.checkEnough(info.config[1])) {
				show343 = true;
			}

			let show28 = false;
			let eleCfg = ActivityElementLO.get(code);
			if (eleCfg) {
				let code28 = JSON.parse(eleCfg.element);
				if (NoticeMgr.Ins.isNoticeShow(NoticeType.ALL_ACTIVITY[code28])) {
					show28 = true;
				}
			}


			return show343 || show28;
		},
	};

	//设置红点父子关系
	setNoticeTree(code: EActivityType_Activity_Enum) {
		NoticeMgr.Ins.setChildType(NoticeType.makeActivityEntranceType(ACTIVITY_ENTRANCE.COMMON), NoticeType.ALL_ACTIVITY[code]);
	}

	updateRedPoint() {
		NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code);
	}
}
