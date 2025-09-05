import { ACTIVITY_ENTRANCE } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActViewLiveStream, LiveStreamRefreshData } from "../view/LiveStream/ActViewLiveStream";

@RegisterActConfig(EActivityType_Activity_Enum.LiveRefreshShop)
export class ActConfig338 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.LiveRefreshShop;
    view = ActViewLiveStream;

    moduleInfo = {
        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {
                //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(code);
                if (!info) return false;
                let ret: boolean = false;
                let config = info.config[0];
                let refreshCostData: Array<LiveStreamRefreshData> = [];
                let refreshCostConfig = config[2];
                refreshCostConfig.forEach(item => {
                    let data: LiveStreamRefreshData = {
                        id: item[0],
                        costArr: item[1],
                        showArr: item[2],
                    }
                    refreshCostData.push(data);
                })
                refreshCostData.forEach(temp => {
                    let costCode = temp.showArr[0][1].toString();
                    BagModule.Ins.addItemListen(parseInt(costCode), this.updateRedPoint, this);
                })
            }
            return newData;
        },

        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (!info) return false;
            let ret: boolean = false;
            let config = info.config[0];
            let refreshCostData: Array<LiveStreamRefreshData> = [];
            let refreshCostConfig = config[2];
            refreshCostConfig.forEach(item => {
                let data: LiveStreamRefreshData = {
                    id: item[0],
                    costArr: item[1],
                    showArr: item[2],
                }
                refreshCostData.push(data);
            })
            for (let i = 0; i < refreshCostData.length; i++) {
                let temp = refreshCostData[i];
                let reward = temp.showArr
                if (EntityDataLoader.Ins.checkEnough(reward, false)) {
                    ret = true;
                    break;
                }
            }
            return ret;
        }
    };

    setNoticeTree(code: EActivityType_Activity_Enum) {
        NoticeMgr.Ins.setChildType(NoticeType.makeActivityEntranceType(ACTIVITY_ENTRANCE.COMMON), NoticeType.ALL_ACTIVITY[code]);
        NoticeMgr.Ins.setChildType(NoticeType.ALL_ACTIVITY[code], NoticeType.ACT_344_REDPOINT);
        NoticeMgr.Ins.registerCB(NoticeType.ACT_344_REDPOINT, this.check344Notice.bind(this, code), this);
    };

    cleaInfo(){
        NoticeMgr.Ins.removeCB(NoticeType.ACT_344_REDPOINT)
    }

    updateRedPoint() {
        NoticeMgr.Ins.updateNotice(NoticeType.ACT_344_REDPOINT, this.code);
    };

    check344Notice(code: EActivityType_Activity_Enum) {
        let info = ActivityModule.Ins.getInfo(code);
        if (!info) return false;
        let ret: boolean = false;
        let config = info.config[0];
        let refreshCostData: Array<LiveStreamRefreshData> = [];
        let refreshCostConfig = config[2];
        refreshCostConfig.forEach(item => {
            let data: LiveStreamRefreshData = {
                id: item[0],
                costArr: item[1],
                showArr: item[2],
            }
            refreshCostData.push(data);
        })
        for (let i = 0; i < refreshCostData.length; i++) {
            let temp = refreshCostData[i];
            let reward = temp.showArr
            if (EntityDataLoader.Ins.checkEnough(reward, false)) {
                ret = true;
                break;
            }
        }
        return ret;
    }
}