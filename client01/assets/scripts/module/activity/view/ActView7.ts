
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";


@RefClass
export class ActView7 extends ActCommonListView {

    public getDataList() {
        if (!this.code) return []
        let info = this.info
        let data = this.data
        if (!info || !data) return []


        let infoContent = JSON.parse(info.content)
        let arrivedDay = data.day;
        //this._lbTips.string = `单日累充${infoContent[0]}元及以上,根据累充天数领取豪华大礼包`
        let list = []
        infoContent[1].forEach((value) => {
            //每档位的奖励   金额   活动code （可以看到有没有完成当前档位）
            ///默认不可领取   
            let status = REWARD_STATUS.UNAVAILABLE
            let curDayNum = value[1];
            let encode = value[0]
            if (arrivedDay >= curDayNum) {
                //说明达到领取条件，判断是否领取过即可
                status = REWARD_STATUS.AVAILABLE
                if (data?.targeted?.includes(encode)) {
                    status = REWARD_STATUS.RECEIVED
                }
            }


            // let statuLabel = ''
            // if (status == REWARD_STATUS.UNAVAILABLE) {
            //     statuLabel = '   未达成'
            // }
            // else if (status == REWARD_STATUS.AVAILABLE) {

            //     statuLabel = '   已达成'
            // }
            // else if (status == REWARD_STATUS.RECEIVED) {

            //     statuLabel = '   已达成'

            // }

            let dataItem: ActivityDataItem = {
                activityCode: this.code,
                id: encode,
                title: i18n`累计充值${curDayNum}天`,
                status: status,
                rewards: value[2],
                btnFunc: this.onBtnTap,
                //key: statuLabel

            }



            list.push(dataItem)
        })

        //这里还要排序  领取  未达成  已经领取过的
        list.sort((a, b) => {
            return a.status - b.status
        })



        return list
    }


    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityProxy.Ins.GetCommonRewardRequest({
                    code: EActivityType_Activity_Enum.RechargeTargetDay,
                    jsonArgs: JSON.stringify({ code: data.id })
                }, [{
                    code: EActivityType_Activity_Enum.RechargeTargetDay,
                    jsonArgs: JSON.stringify({ code: data.id })
                }])


                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`未完成`)
                break
        }
    }



    // public getDataList() {
    //     if (!this.code) return []
    //     let info = this.info
    //     let data = this.data
    //     if (!info || !data) return []

    //     let dataList = []
    //     let targeted = data.targeted
    //     if (Object.keys(targeted).length == 0) {
    //         targeted = []
    //     }
    //     let cur = data.key || 0
    //     let config = info.config


    //     return []

    //     // let curCycle = info.data.curCycle
    //     // if (curday && clientconfig.cycle) {        
    //     //     serverConfig.forEach((c) => {
    //     //         c[0] == curday && (serverConfig = c[1])
    //     //     })
    //     // }

    //     let ImgConfig = ActivityConfig.Ins.getActivityImg(this.code)
    //     let allRoundCount = ImgConfig && ImgConfig.rotation || 1
    //     let curRound = 0
    //     let finishRound = 0
    //     let min = 0
    //     let max = 9999999
    //     let oneRoundItemCount = config.length / allRoundCount
    //     if (allRoundCount > 1) {
    //         for (let j = 1; j <= allRoundCount && allRoundCount >= 2; j++) {
    //             let index = j * oneRoundItemCount - 1
    //             let item = config[index]
    //             let targetd = item[1] % 10000
    //             if (cur >= targetd) {
    //                 finishRound++
    //                 if (targeted.length > index) {
    //                     curRound++
    //                     min = targetd
    //                 } else {
    //                     max = targetd
    //                     break;
    //                 }
    //             } else {
    //                 max = targetd
    //                 break;
    //             }
    //         }

    //         if (curRound >= allRoundCount) {
    //             curRound = allRoundCount - 1
    //             min = config[config.length - oneRoundItemCount - 1] && config[config.length - oneRoundItemCount - 1][1] || 0
    //             max = config[config.length - 1][1]
    //         }

    //     }
    //     config.forEach((item: any) => {
    //         let id = item[0]
    //         let target = item[1]
    //         let rewards = item[2]
    //         let title = item[3]

    //         if (allRoundCount <= 1 || target > min && target <= max) {
    //             let status = REWARD_STATUS.UNAVAILABLE
    //             if (targeted.some(t => { return t.id == id && t.num > 0 })) {
    //                 status = REWARD_STATUS.RECEIVED
    //             } else if (cur >= item[1]) {
    //                 status = REWARD_STATUS.AVAILABLE
    //             }

    //             let data: ActivityDataItem = {
    //                 activityCode: this.code,
    //                 id: id,
    //                 title: title ? title.format([target - min]) : "未配置标题",
    //                 key: cur - min,
    //                 max: target - min,
    //                 status: status,
    //                 rewards: rewards,
    //                 btnFunc: this.onBtnTap
    //             }
    //             dataList.push(data)
    //         }
    //     })

    //     dataList.sort((a, b) => {
    //         if (a.status != b.status)
    //             return a.status - b.status
    //         return a.id - b.id
    //     })
    //     if (ImgConfig && ImgConfig.rotation != 1 && ImgConfig.rotation != 0) {
    //         this._lb_extTip.string = `已完成<color=#73ffcc>${finishRound}/${allRoundCount}</c>轮`
    //     }


    //     return dataList
    // }














    // // private _lbTips: cc.Label;
    // // private _list: ScrollerListComponent<any>;
    // public constructor() {
    //     super()
    //     this.skinName = 'view/activity/ActListSubView'
    // }

    // init(root: cc.Node) {
    //     super.init(root)
    //     // this._lbTips = this.ResBase.getComponent("lbTips", cc.Label);
    //     // this._list = this.ResBase.getComponent("list", ScrollerListComponent);

    // }

    // //ActivityDataItem

    // public getDataList(): ActivityDataItem[] {




    // }




    // public updateView(params?: any): void {
    //     let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.RechargeTargetDay)
    //     let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.RechargeTargetDay)
    //     let infoContent = JSON.parse(info.content)
    //     let arrivedDay = data.day;
    //     this._lbTips.string = `单日累充${infoContent[0]}元及以上,根据累充天数领取豪华大礼包`
    //     let list = []
    //     infoContent[1].forEach((value) => {
    //         //每档位的奖励   金额   活动code （可以看到有没有完成当前档位）
    //         ///默认不可领取   
    //         let status = REWARD_STATUS.UNAVAILABLE
    //         let curDayNum = value[1];
    //         let encode = value[0]
    //         if (arrivedDay >= curDayNum) {
    //             //说明达到领取条件，判断是否领取过即可
    //             status = REWARD_STATUS.AVAILABLE
    //             if (data?.targeted?.includes(encode)) {
    //                 status = REWARD_STATUS.RECEIVED
    //             }
    //         }

    //         let dataItem: Activity7CompData = {
    //             curDayNum: curDayNum,
    //             status: status,
    //             reward: value[2],
    //             encode: encode
    //         }

    //         list.push(dataItem)
    //     })

    //     //这里还要排序  领取  未达成  已经领取过的
    //     list.sort((a, b) => {
    //         return a.status - b.status
    //     })

    //     this._list.dataProvider = list
    // }


    // onOpeDoneHandle(args1, args2) {

    //     EntityDataParser.Ins.handleClientRewardAndCost(args2[1].clientReward, null, true)
    //     this.updateView()


    // }

    // addEvents(): void {
    //     WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeDiamond, this.updateView, this);

    //     ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.onOpeDoneHandle, this)

    // }

    // removeEvents(): void {
    //     WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeDiamond, this.updateView, this);
    //     ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.onOpeDoneHandle, this)

    // }

}