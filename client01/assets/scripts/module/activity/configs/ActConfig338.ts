import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { RESOURCE_BAR_WAY_CONFIG } from "../../common/component/ResourceBarConfig";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView338 } from "../view/338/ActView338";

@RegisterActConfig(EActivityType_Activity_Enum.Replacement)
export class ActConfig338 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.Replacement;
    view = ActView338;

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (!info) return false
            let content = info.config
            let config = info.config[0];
            let curConfig = config[1][0];

            let data: IEntityData = {
                type: curConfig[1][0][0],
                code: curConfig[1][0][1]
            }
            let loader = EntityDataLoader.Ins.getDataLoader(data)

            let needNum = curConfig[1][0][2] ?? 50

            return loader.hasNum >= needNum
        },


        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {
                //第一次进入，添加监听


                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let config = info.config[0];
                    let curConfig = config[1][0];
                    let costCode = curConfig[1][0][1]
                    RESOURCE_BAR_WAY_CONFIG[3][costCode] = {
                        addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
                            BagModule.Ins.addItemListen(costCode, fun, target);
                        },
                        removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
                            BagModule.Ins.removeItemListen(costCode, fun, target);
                        },
                    }
                    BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                }
            }
            return newData
        },


        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let config = info.config[0];
                let curConfig = config[1][0];
                let costCode = curConfig[1][0][1]
                BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
            }
        }

    }


    updateRedPoint() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code)
    }


    setActentranceTopProp = () => {
        let info = ActivityModule.Ins.getInfo(this.code)
        if (info) {
            let config = info.config[0];
            let curConfig = config[1][0];
            let costCode = curConfig[1][0][1]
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