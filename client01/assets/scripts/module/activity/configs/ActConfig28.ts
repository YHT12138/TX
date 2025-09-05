/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-21 14:45:26
 * @LastEditors: yf
 * @LastEditTime: 2022-10-24 22:13:13
 */
import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { ACTIVITY_ENTRANCE } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView28 } from "../view/halloween/ActView28";

@RegisterActConfig(EActivityType_Activity_Enum.FestivalExchangeShop)
export class ActConfig28 implements ActivityConfigInterface {
	code = EActivityType_Activity_Enum.FestivalExchangeShop;
	view = ActView28;

	moduleInfo = {
		onDataUpdate: (code: number, oldData: any, newData: any) => {
			this.code = code;
			if (!oldData) {
				//第一次进入，添加监听
				let codeArr = [code, 1122];
				codeArr.forEach((value) => {
					let forCode = value;
					let info = ActivityModule.Ins.getInfo(forCode);
					if (info) {
						let config = info.config;
						let costsCodes = {};
						config.forEach((item) => {
							let costs = item[2];
							costsCodes[costs[0][1]] = 1;
						});
						let keys = Object.keys(costsCodes);
						keys.forEach((costCode) => {
							BagModule.Ins.addItemListen(parseInt(costCode), this.updateRedPoint, this);
						});
					}
				});
			}
			return newData;
		},
		onPassDay: (code: number) => {
			let codeArr = [code, 1122];
			codeArr.forEach((value) => {
				let forCode = value;
				let info = ActivityModule.Ins.getInfo(forCode);
				if (info) {
					let config = info.config;
					let costsCodes = {};
					config.forEach((item) => {
						let costs = item[2];
						costsCodes[costs[0][1]] = 1;
					});
					let keys = Object.keys(costsCodes);
					keys.forEach((costCode) => {
						BagModule.Ins.removeItemListen(parseInt(costCode), this.updateRedPoint, this);
					});
				}
			});
		},
		noticeFunc: (code: any) => {
			let info = ActivityModule.Ins.getInfo(code);
			let data = ActivityModule.Ins.getData(code);
			if (!info || !data) {
				return false;
			}
			let targeted = data.targeted;
			let content = info.config;
			let config = content;
			for (let i = 0; i < config.length; i++) {
				let item = config[i];
				let id = item[0];
				let costs = item[2];
				let buyTimes = item[3];
				let hasBuy = 0;
				for (let index in targeted) {
					let item = targeted[index];
					if (item.code == id) {
						hasBuy = item.times;
						break;
					}
				}
				if (hasBuy < buyTimes) {
					let itemCostLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costs[0][0], costs[0][1]);
					if (itemCostLoader.hasNum >= costs[0][2]) {
						return true;
					}
				}
			}
			return false;
		},
		afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
			let eleCfg = ActivityElementLO.get(code);
			if (eleCfg?.element) {
				let code343 = JSON.parse(eleCfg.element);
				NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code343], code343);
			}
		},
	};

	setNoticeTree = (code: EActivityType_Activity_Enum) => {
		// let parent = null;
		// if (EActivityType_Activity_Enum.FestivalExchangeShop == code) {
		// 	parent = NoticeType.makeActivityType(EActivityType_Activity_Enum.Monopoly);
		// } else {
		// 	parent = NoticeType.makeActivityType(10343);
		// }
		// NoticeMgr.Ins.setChildType(parent, NoticeType.ALL_ACTIVITY[code]);
	};

	updateRedPoint() {
		NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code);

		let eleCfg = ActivityElementLO.get(this.code);
		if (eleCfg?.element) {
			let code343 = JSON.parse(eleCfg.element);
			NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code343], code343);
		}
	}
}
