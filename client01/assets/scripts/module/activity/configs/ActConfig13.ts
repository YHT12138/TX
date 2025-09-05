import { TimerManager } from "../../../core/manager/TimerManager";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { ActivityInfo } from "../base/ActivityInfo";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActTaskType } from "../types/ActivityClientEnum";
import { ActView10 } from "../view/ActView10";

/**
 * @description: 高级招募活动
 */
@RegisterActConfig(EActivityType_Activity_Enum.MonthCommonTask)
export class ActConfig13 implements ActivityConfigInterface {
	private _codeArrBeforeDataUpdate: List<number> = new List<number>();
	private _keyTmp: Dictionary<number, Dictionary<number, number>> = new Dictionary<number, Dictionary<number, number>>();

	code = EActivityType_Activity_Enum.MonthCommonTask;
	view = ActView10;

	moduleInfo = {
		// getEndDt: (code: number) => {

		// } ,//获取客户端显示用的结束时间 默认返回活动的结束时间

		noticeFunc: (code: number) => {
			let info = ActivityModule.Ins.getInfo(code);
			let data = ActivityModule.Ins.getData(code);
			if (!info || !data) return false;

			let targeted = data.tasks;
			let targetLength = Object.keys(targeted).length;
			if (targetLength == 0) {
				targeted = [];
			}

			let findInfoByCode: {} = {};
			for (let j = 0; j < targeted.length; j++) {
				let temp = targeted[j];
				findInfoByCode[temp.code] = temp;
			}

			let config = info.config[1];

			let find = false;
			for (let i = 0; i < config.length; i++) {
				let configItem = config[i];
				let dataItem = findInfoByCode[configItem[0]] ? findInfoByCode[configItem[0]] : null;
				// targeted.forEach((value) => {
				//     if (dataItem) return
				//     if (value.code == configItem[0]) dataItem = value
				// })
				let targetNum = configItem[1][0];
				if (dataItem && dataItem.key >= targetNum && !dataItem.targeted) {
					find = true;
					break;
				}
			}

			return find;

			// let targeted = data.targeted || []
			// if (Object.keys(targeted).length == 0) {
			//     targeted = []
			// }
			// let cur = data.key || 0
			// let config = info.config

			// for (let index in config) {
			//     let item = config[index]
			//     let id = item[0]

			//     let status = REWARD_STATUS.UNAVAILABLE
			//     if (targeted.some(t => { return t.id == id && t.num > 0 })) {
			//         status = REWARD_STATUS.RECEIVED
			//     } else if (cur >= item[1]) {
			//         status = REWARD_STATUS.AVAILABLE
			//     }
			//     if (status == REWARD_STATUS.AVAILABLE) return true
			// }
		},
		onDataUpdate: (code: EActivityType_Activity_Enum, oldData: any, newData: any) => {
			let info: ActivityInfo = ActivityModule.Ins.getInfo(code);
			if (!info) return false;
			this._codeArrBeforeDataUpdate.clear();

			if (ActivityModule.Ins.actDataUpdateTime.contains(code)) {
				let t = ActivityModule.Ins.actDataUpdateTime.getValue(code);
				ActivityModule.Ins.actDataUpdateTime.overlay(code, ++t);
			} else {
				ActivityModule.Ins.actDataUpdateTime.add(code, 1);
			}

			let content: [number, any[], number[]] = info.config;

			let data: { tasks: ActTaskType[] } = ActivityModule.Ins.getData(code) ?? newData;
			let act10TaskDic = new Dictionary<number, ActTaskType>();

			this._keyTmp.clear();
			if (data.tasks?.length > 0) {
				data.tasks.forEach((taskTmp: ActTaskType) => {
					act10TaskDic.add(taskTmp.code, taskTmp);

					// 记录原进度
					if (this._keyTmp.contains(taskTmp.taskSubType)) {
						this._keyTmp.getValue(taskTmp.taskSubType).add(taskTmp.code, taskTmp.key);
					} else {
						this._keyTmp.add(taskTmp.taskSubType, new Dictionary<number, number>().add(taskTmp.code, taskTmp.key));
					}
				});
			}

			// 没有进度的则置零
			info.config[1].forEach((cfgInfo: any[]) => {
				let taskSubType = cfgInfo[3];
				let code = cfgInfo[0];

				if (this._keyTmp.contains(taskSubType)) {
					let dicTmp = this._keyTmp.getValue(taskSubType);
					if (!dicTmp.contains(code)) {
						dicTmp.add(code, 0);
					}
				} else {
					this._keyTmp.add(taskSubType, new Dictionary<number, number>().add(code, 0));
				}
			});

			for (let i = 0, len = content[1].length; i < len; i++) {
				let contentTmp: [number, number[], number[][], number, string] = content[1][i];
				let actCode = contentTmp[0];
				let act10TaskTypeTmp = act10TaskDic.getValue(actCode);
				if (act10TaskTypeTmp?.key >= contentTmp[1][0]) {
					this._codeArrBeforeDataUpdate.add(actCode);
				}
			}
			return newData;
		},
		afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
			ActivityModule.Ins.showTaskPop(code, this._codeArrBeforeDataUpdate, this._keyTmp);
		},

		getEndDt: () => {
			//当前时间
			let serverTime = TimerManager.Ins.getServerTime(false);
			let date = new Date(serverTime * 1000);
			let month = date.getMonth();

			if (month == 11) {
				date.setFullYear(date.getFullYear() + 1, 0, 1);
			} else {
				date.setMonth(month + 1, 1);
			}

			date.setHours(0, 0, 0);
			let endDt = date.getTime() / 1000;
			return endDt;

			return 0;

			// let py = <ActivityPy>game.AppFacade.getInstance().retrieveProxy(ActivityPy.N)
			// let data = py.allActivityData[EActivityType.MonthGift]
			// if (data) {
			// 	let serverTime = Utils.TimerManager.getServerTime()
			// 	let date = new Date(serverTime * 1000)
			// 	let month = date.getMonth()
			// 	if (month == 11) {
			// 		date.setFullYear(date.getFullYear() + 1, 0, 1)
			// 	} else {
			// 		date.setMonth(month + 1, 1)
			// 	}
			// 	date.setHours(0, 0, 0)
			// 	let endDt = date.getTime() / 1000
			// 	return endDt
			// } else {
			// 	return 0
			// }
		},
	};
}
