
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import {ActView378 }from "../view/378/ActView378";

@RegisterActConfig(EActivityType_Activity_Enum.SweetAndSalty)
export class ActConfig378 implements ActivityConfigInterface {

    code = EActivityType_Activity_Enum.SweetAndSalty;
    view = ActView378;

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(this.code)
            let config = info?.config;
            let costCode = config.t_const.item_const;
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, costCode)
            if(loader.hasNum > 0){
                return true;
            }
            return false;
        },
        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {
                //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(this.code);
                if (info) {
                    let config = info?.config;
                    let costCode = config.t_const.item_const;
                    BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                }
            }
            return newData
        },
        //getEndDt?: (code: number) => number; 
        //cycle: boolean; 
        //afterDataUpdate?: (code: EActivityType_Activity_Enum, newData: any) => any,
        // isOpen: (code:EActivityType_Activity_Enum) => { 
        //     return true
        // },
        //onPassDay: (code: EActivityType_Activity_Enum) => any;
            
    };

    updateRedPoint() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code])
    }
    //setNoticeTree?: (code: EActivityType_Activity_Enum) => any;
    // typeCode?: EActivityType_Activity_Enum;
    // setActentranceTopProp?: () => IResourseBarData;
    // cleaInfo?: Function;
}
