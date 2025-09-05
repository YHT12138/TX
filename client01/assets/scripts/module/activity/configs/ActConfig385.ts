import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView385 } from "../view/385/ActView385";

@RegisterActConfig(EActivityType_Activity_Enum.LotteryDrawTower)
export class ActConfig385 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.LotteryDrawTower;
    view = ActView385;

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let costCode = info.config.t_const.item_const;
                let loader = EntityDataLoader.Ins.getDataLoader({ type: 3, code: costCode });
                return loader.hasNum > 0;
            }

            return false
        },


        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {
                //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let costCode = info.config.t_const.item_const
                    BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                }
            }
            return newData
        },
    };

    cleaInfo() {
        let info = ActivityModule.Ins.getInfo(this.code);
        if (info) {
            let costCode = info.config.t_const.item_const
            BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
        }
    }

    private updateRedPoint() {

        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code)

    }


    public setActentranceTopProp = () => {

        let info = ActivityModule.Ins.getInfo(this.code);
        if (info) {
            let costCode = info.config.t_const.item_const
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