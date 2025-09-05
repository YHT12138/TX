
import { BagModule } from "../../bag/BagModule";
import { RESOURCE_BAR_WAY_CONFIG } from "../../common/component/ResourceBarConfig";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView2340 } from "../view/halloween/ActView2340";

@RegisterActConfig(2340)
export class ActConfig2340 implements ActivityConfigInterface {
    code = 2340;
    view = ActView2340;




    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (!info) return false

            let content = JSON.parse(info.content);
            let cost = content[6][0];
            let costCode = cost[1];
            let data: IEntityData = {
                type: cost[0],
                code: costCode
            }
            let loader = EntityDataLoader.Ins.getDataLoader(data)
            if (loader.hasNum > 0) {
                return true
            }

            if (info.config[8]) {
                //活动绑定活动。。。
                if (NoticeMgr.Ins.isNoticeShow(NoticeType.ALL_ACTIVITY[info.config[8]])) {
                    return true
                }
            }
            return false
        },


        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {

                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let content = JSON.parse(info.content);
                    let cost = content[6][0];
                    let costCode = cost[1];

                    RESOURCE_BAR_WAY_CONFIG[3][costCode] = {
                        addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
                            BagModule.Ins.addItemListen(costCode, fun, target);
                        },
                        removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
                            BagModule.Ins.removeItemListen(costCode, fun, target);
                        },
                    }

                    BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this);
                    let exchangeCode=info.config[8]
                    if (exchangeCode) {
                        let parent = NoticeType.makeActivityType(code);
                        NoticeMgr.Ins.setChildType(parent, [NoticeType.makeActivityType(exchangeCode)]);
                    }
                }

            }
            return newData
        },


        onPassDay: (code: number) => {

            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let content = JSON.parse(info.content);
                let cost = content[6][0];
                let costCode = cost[1];
                BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this);
            }
        }

    }


    updateRedPoint() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code)
    }


    setActentranceTopProp = () => {
        let info = ActivityModule.Ins.getInfo(this.code)
        if (info) {
            let content = JSON.parse(info.content);
            let cost = content[6][0];
            let costCode = cost[1];
            return {
                data: [
                    [3, costCode, false],
                ],
                gap: 35
            }
        }
        return undefined
    };


}