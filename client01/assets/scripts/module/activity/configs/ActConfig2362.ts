import { UIMgr } from "../../../core/manager/UIMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act362ConfigType, Act362DataType } from "../types/ActivityClientEnum";
import { Act362GiftView, IAct362GiftViewData } from "../view/362/Act362GiftView";
import { ActView2362 } from "../view/362/ActView2362";

const NewNotice = NoticeType.ACT_362;

@RegisterActConfig(EActivityType_Activity_Enum.WhacMoleNew)
export class ActConfig2362 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.WhacMoleNew;
    view = ActView2362;

    moduleInfo = {
        onDataUpdate: (code: number, oldData: Act362DataType, newData: Act362DataType) => {
            if (!oldData) {
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let content: Act362ConfigType = JSON.parse(info.content);
                    content.t_const.cost.forEach((cost) => {
                        if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
                            BagModule.Ins.addItemListen(cost[1], this._onItemUpdate, this);
                        }
                    })
                    
                    let exchangeCode = content.t_const.ext_code;
                    if (exchangeCode) {
                        let parent = NoticeType.makeActivityType(code);
                        NoticeMgr.Ins.setChildType(parent, [NoticeType.makeActivityType(exchangeCode)]);
                    }
                }

            } else {
                // 判断是否弹出礼包
                if (newData.giftMap?.length) {
                    let oldGiftMap = Object.keys(oldData.giftMap).length ? oldData.giftMap : [];
                    for (let i = 0; i < newData.giftMap.length; ++i) {
                        let newGift = newData.giftMap[i];
                        if (oldGiftMap.findIndex((oldGift) => oldGift[0] == newGift[0]) == -1) {
                            let param: IAct362GiftViewData = {
                                actCode: code,
                                showGiftCode: newGift[0],
                                autoClose: 10
                            }
                            UIMgr.Ins.open(Act362GiftView, UILayerType.View, param);
                            break;
                        }
                    }
                }
            }
            return newData
        },
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: Act362DataType) => {
            NoticeMgr.Ins.updateNotice(NewNotice);
        },
        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let content: Act362ConfigType = JSON.parse(info.content);
                content.t_const.cost.forEach((cost) => {
                    if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
                        BagModule.Ins.removeItemListen(cost[1], this._onItemUpdate, this);
                    }
                })
            }
        },
    }

    //设置红点父子关系
    setNoticeTree(code: EActivityType_Activity_Enum) {
        let parent = NoticeType.makeActivityType(code);
        NoticeMgr.Ins.setChildType(parent, [NewNotice]);
        NoticeMgr.Ins.registerCB(NewNotice, this._check362Notice, this);
    }

    private _check362Notice() {
        let info = ActivityModule.Ins.getInfo(this.code);
        if (info) {
            let content: Act362ConfigType = JSON.parse(info.content);
            if (EntityDataLoader.Ins.checkEnough(content.t_const.cost, false)) return true;
            
            let data: Act362DataType = ActivityModule.Ins.getData(this.code);
            if (data?.giftMap?.length) return true;

            return false;
        }
    }

    private _onItemUpdate() {
        NoticeMgr.Ins.updateNotice(NewNotice);
    }

    cleaInfo(){
        NoticeMgr.Ins.removeCB(NewNotice)
    }
}