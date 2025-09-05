/*
 * @Descripttion: 高招 时空
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2021-12-22 14:46:49
 */
import { HERO_RACE_CONFIG, PROFESSION_CONFIG, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";


@RefClass
export class ActView11 extends ActCommonListView {

    public getDataList() {
        let info = this.info
        let data = this.data
        if (!info || !data) return []
        let config = info.config

        let arr = []
        let formatString = i18n("收集%s%s%s武将%s个")
        let targeted = data.targeted || [];
        let specialListspecialList = data.specialListspecialList || [];
        let code2num = data.code2num || [];

        for (let index in config) {
            let item = config[index]
            let dataItem: ActivityDataItem = {
                activityCode: this.code,
                id: item[0],
                title: "",
                key: 0,
                max: 0,
                rewards: [],
                status: REWARD_STATUS.UNAVAILABLE,
                btnFunc: this.onBtnTap
            }

            if (item[1][0][0] == 1) {
                let race = item[1][0][1]
                let perfession = item[1][0][2]
                let star = item[1][0][3]
                let num = item[1][0][4]
                dataItem.title = (<any>formatString).format([
                    HERO_RACE_CONFIG[race] ? HERO_RACE_CONFIG[race].name : i18n("任意流派"),
                    PROFESSION_CONFIG[perfession] ? PROFESSION_CONFIG[perfession].name : i18n("任意职业"),
                    star ? i18n`${star}星` : i18n("任意星级"),
                    num
                ])
                let code = `${race < 10 ? "0" + race : race}${perfession < 10 ? "0" + perfession : perfession}${star < 10 ? "0" + star : star}`
                let curNum = code2num[code] ? code2num[code] : 0


                dataItem.key = curNum
                dataItem.max = num

                if (curNum >= num)
                    dataItem.status = REWARD_STATUS.AVAILABLE

                if (targeted.indexOf(item[0]) >= 0) {
                    dataItem.status = REWARD_STATUS.RECEIVED
                }

            } if (item[1][0][0] == 2) {
                let code = item[1][0][1]
                let num = item[1][0][2]

                let config = GeneralConfig.getEntityConfigByCode(code)
                if (config) {
                    dataItem.title = i18n`收集${config.name}${num}个`
                    let curNum = 0
                    for (let index in specialListspecialList) {
                        let item = specialListspecialList[index]
                        if (item.code == code)
                            num = item.num
                    }
                    dataItem.tip = `${curNum}/${num}`
                    if (curNum >= num)
                        dataItem.status = REWARD_STATUS.AVAILABLE

                    if (targeted.indexOf(item[0]) >= 0) {
                        dataItem.status = REWARD_STATUS.RECEIVED
                    }
                }
            }

            dataItem.rewards = item[2]
            arr.push(dataItem)
        }
        arr.sort((a: any, b: any) => {
            if (a.status != b.status) {
                return a.status - b.status
            }
            return a.id - b.id
        })


        return arr

    }

    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ id: data.id })
                });
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`未满足条件`)
                break
        }
    }

}