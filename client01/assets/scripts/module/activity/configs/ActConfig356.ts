
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act356ConfigType, Act356DataType } from "../types/ActivityClientEnum";
import { ActView356 } from "../view/ActView356";

@RegisterActConfig(EActivityType_Activity_Enum.IWD_DogSendFlowers)
export class ActConfig336 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.IWD_DogSendFlowers;
    view = ActView356

    moduleInfo = {
        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {
                //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let config: Act356ConfigType = info.config;
                    let curCostConfig = config[6];
                    let costsCodes = {};
                    curCostConfig.forEach((item) => {
                        let type = item[0];
                        if (type == EEntityType_Common_Enum.EEntityTypeItem) {
                            let code = item[1];
                            costsCodes[code] = 1;
                        }
                    });
                    let keys = Object.keys(costsCodes);
                    keys.forEach((costCode) => {
                        BagModule.Ins.addItemListen(parseInt(costCode), this._updateRedPoint, this);
                    });
                }
            }
            return newData;
        },
        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let config: Act356ConfigType = info.config;
                let curCostConfig: number[][] = config[6];
                let costsCodes = {};
                curCostConfig.forEach((item) => {
                    let type = item[0];
                    if (type == EEntityType_Common_Enum.EEntityTypeItem) {
                        let code = item[1];
                        costsCodes[code] = 1;
                    }
                });
                let keys = Object.keys(costsCodes);
                keys.forEach((costCode) => {
                    BagModule.Ins.removeItemListen(parseInt(costCode), this._updateRedPoint, this);
                });
            }
        },
        noticeFunc: (code: number) => {
            let data: Act356DataType = ActivityModule.Ins.getData(code);
            let config: Act356ConfigType = ActivityModule.Ins.getInfo(code)?.config;
            if (!data || !config) return false;

            let onceCost = config[6];
            if (EntityDataLoader.Ins.checkEnough(onceCost, false)) return true;

            let tenCost = config[7];
            if (EntityDataLoader.Ins.checkEnough(tenCost, false)) return true;

            let maxNum = 0;
            let rewardList = config[3];
            rewardList.forEach((rewardInfo, index) => {
                let requestNum = rewardInfo[0];
                if (requestNum > maxNum) {
                    maxNum = requestNum;
                }
            })
            let totalLights = data?.totalLights ?? 0;
            let gotLights = data?.gotLights ?? 0;
            let curRoundGot = gotLights % maxNum;
            let curNum = totalLights - gotLights + curRoundGot;
            for (let i = 0; i < rewardList.length; ++i) {
                let needNum = rewardList[i][0];
                if (curNum >= needNum) {
                    if (curRoundGot < needNum) {
                        return true;
                    }
                }
            }

            return false
        },
    }

    private _updateRedPoint(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code);
    }



    setActentranceTopProp = () => {
        let code = this.code
        let info = ActivityModule.Ins.getInfo(code)
        if (info) {
            let config: Act356ConfigType = ActivityModule.Ins.getInfo(code).config;
            let costs = config[6][0];
            return {
                data: [
                    [costs[0], costs[1], false],
                ],
                gap: 35
            }
        }
        return undefined
    };

}