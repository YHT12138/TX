import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView18 } from "../view/ActView18";


@RegisterActConfig(EActivityType_Activity_Enum.MoonCakeEating)
export class ActConfig18 implements ActivityConfigInterface {

    code = EActivityType_Activity_Enum.MoonCakeEating
    view = ActView18

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(this.code)
            let data = ActivityModule.Ins.getData(this.code)
            if (!info || !data) return
            let config = JSON.parse(info.content);

            let ret = false;
            //进度条
            if (data && data.targeted) {
                let targeted = data.targeted || [];
                for (let i = 0; i < config[1].length; i++) {
                    let p = config[1][i];
                    if (targeted.indexOf(p[0]) < 0) {
                        let max = p[1];
                        if (data.grade >= max) {
                            ret = true;
                        }
                        break;
                    }
                }
            }


            if (ret) {
                return ret;
            }

            //刷新月饼
            for (let i = 0; i < config[0].length; i++) {
                let item = config[0][i];
                let code = item[0];
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, code);
                if (loader.hasNum > 0) {
                    ret = true;
                    break;
                }
            }
            return ret;
        },

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            this.code = code
            if (!oldData) {
                //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(code);
                let config = info.config
                for (let i = 0; i < config[0].length; i++) {
                    let item = config[0][i];
                    let code = item[0];
                    BagModule.Ins.addItemListen(code, this.updateRedPoint, this)
                }
            }
            return newData
        },


        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            let config = info.config
            for (let i = 0; i < config[0].length; i++) {
                let item = config[0][i];
                let code = item[0];
                BagModule.Ins.removeItemListen(code, this.updateRedPoint, this)
            }
        }

    }

    setNoticeTree = (code: EActivityType_Activity_Enum) => {
        if (code == EActivityType_Activity_Enum.MoonCakeEating) {
            NoticeMgr.Ins.setChildType(NoticeType.ACT_MIDAUTUMN_ENTRANCE, NoticeType.ALL_ACTIVITY[code])
        }
    }


    updateRedPoint() {

        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code])

    }
}