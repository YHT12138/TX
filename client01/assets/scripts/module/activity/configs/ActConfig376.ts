import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { ActivityInfo } from "../base/ActivityInfo";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActTaskType } from "../types/ActivityClientEnum";
import { ActView10 } from "../view/ActView10";

/**
 * @description: 376和10一模一样的，服务端说加一个376（我也不知道为什么）
 */
@RegisterActConfig(EActivityType_Activity_Enum.MergeServerJar)
export class ActConfig376 implements ActivityConfigInterface {
    private _codeArrBeforeDataUpdate: List<number> = new List<number>();
    private _keyTmp: Dictionary<number, Dictionary<number, number>> = new Dictionary<number, Dictionary<number, number>>();

    code = EActivityType_Activity_Enum.MergeServerJar;
    view = ActView10;

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            let data = ActivityModule.Ins.getData(code);
            if (!info || !data) return false;

            let targeted = data.tasks ?? []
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

                let targetNum = configItem[1][0];
                if (dataItem && dataItem.key >= targetNum && !dataItem.targeted) {
                    find = true;
                    break;
                }
            }

            //376更新的时候，377红点也要更
            let store = ActivityElementLO.store;
            for (let i = 0; i < store.length; i++) {
                let one = store.getValueByIndex(i);
                if (one.element && JSON.parse(one.element) == code) {
                    NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[one.id], one.id);
                    break
                }
            }

            return find;


        },
        onDataUpdate: (code: EActivityType_Activity_Enum, oldData: any, newData: any) => {
            let info: ActivityInfo = ActivityModule.Ins.getInfo(code);
            if (!info) return newData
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
    };
}
