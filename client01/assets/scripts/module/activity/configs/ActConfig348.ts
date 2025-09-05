
import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { NewMagpieEventLO } from "../../../config/NewMagpieEventLO";
import { NewMagpieLayerLO } from "../../../config/NewMagpieLayerLO";
import { EActivityType_Activity_Enum, ENewMagpieEventType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";

import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView348, ActView348Info } from "../view/348/ActView348";

@RegisterActConfig(EActivityType_Activity_Enum.NewMagpie)
export class ActConfig348 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.NewMagpie;
    view = ActView348;

    moduleInfo = {
        noticeFunc: (code: number) => {

            let info = ActivityModule.Ins.getInfo(code);
            let data: ActView348Info = ActivityModule.Ins.getData(code)
            if (!info || !data) {
                return false

            }

            let a = this.check28Notice(code)

            if (a) {
                return true
            }

            let maxChapter = 0
            NewMagpieEventLO.store.foreach((key, value, index) => {
                if (value.type == ENewMagpieEventType_Activity_Enum.Chapter) {
                    if (value.chapterId > maxChapter) {
                        maxChapter = value.chapterId
                    }
                }
            })
            //判断关没有
            if (data.chapter >= maxChapter) {
                let maxlayer = 0
                NewMagpieLayerLO.store.foreach((key, value, index) => {
                    if (value.chapterId == maxChapter) {
                        if (value.layerId > maxlayer) {
                            maxlayer = value.layerId
                        }
                    }
                })

                if (data.layer >= maxlayer) {
                    //最大层而且最大章节
                    return false
                }

            }



            let config = info.config;
            let costs = config[2]
            let layer = data.chapter
            let reallyCost = undefined
            for (let i = 0; i < costs.length; i++) {
                let aaa = costs[i];
                let min = aaa[0];
                let max = aaa[1]
                if (min == layer
                    || max == layer
                    || (layer > min && layer < max)
                    || layer == 1) {
                    reallyCost = aaa[2][0]
                    break
                }
            }
            if (!reallyCost) return
            let type = reallyCost[0];
            let costCode = reallyCost[1]
            let num = reallyCost[2]
            let loader = EntityDataLoader.Ins.getDataLoader({ type: type, code: costCode })
            return loader.hasNum >= num
        },

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {
                //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {

                    let config = info.config;
                    let costs = config[2][0][2][0];

                    let costCode = costs[1]
                    BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                }
            }
            return newData
        },


        onPassDay: (code: number) => {

            let info = ActivityModule.Ins.getInfo(code);
            if (info) {


                let config = info.config;
                let costs = config[2][0][2][0];

                let costCode = costs[1]
                BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
            }
        }

    }

    check28Notice(code: EActivityType_Activity_Enum) {
        let ret = false;
        let eleCfg = ActivityElementLO.get(code);
        if (eleCfg && eleCfg.element) {
            let code28 = JSON.parse(eleCfg.element);

            if (NoticeMgr.Ins.isNoticeShow(NoticeType.ALL_ACTIVITY[code28])) {
                ret = true;
            }
        }


        return ret;
    }

    updateRedPoint() {

        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code)

    }



    setActentranceTopProp = () => {

        let info = ActivityModule.Ins.getInfo(this.code);
        if (info) {
            let config = info.config;
            let costs = config[2][0][2][0];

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