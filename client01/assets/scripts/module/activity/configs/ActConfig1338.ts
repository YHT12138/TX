import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView1338 } from "../view/ActView1338";

@RegisterActConfig(EActivityType_Activity_Enum.LanternReplacement)
export class ActConfig1338 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.LanternReplacement;
    view = ActView1338;
    
    moduleInfo = {
        onDataUpdate: (code: number, oldData: any, newData: any) => {
			if (!oldData) {
				//第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let curCostConfig: number[][] = info.config[0][1][0][1];
                    let costsCodes = {};
                    curCostConfig.forEach((item) => {
						let type = item[0];
                        let code = item[1];
						if (type == EEntityType_Common_Enum.EEntityTypeItem) {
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
                let curCostConfig: number[][] = info.config[0][1][0][1];
                let costsCodes = {};
                curCostConfig.forEach((item) => {
                    let type = item[0];
                    let code = item[1];
                    if (type == EEntityType_Common_Enum.EEntityTypeItem) {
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
            let info = ActivityModule.Ins.getInfo(code);
            if (!info) return false;

            let curCostConfig: number[][] = info.config[0][1][0][1];
            for (let i = 0; i < curCostConfig.length; ++i) {
                let cost = curCostConfig[i];
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0], cost[1]);
                if (loader.hasNum < cost[2]) return false;
            }
            return true;
        },
    }

    private _updateRedPoint(): void {
		NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code);
	}
}