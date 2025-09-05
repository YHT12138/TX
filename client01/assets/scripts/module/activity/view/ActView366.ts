/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-07-14 14:23:31
 * @LastEditors: yf
 * @LastEditTime: 2023-07-17 21:26:22
 */
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonTipsDialog } from "../../common/view/CommonTipsDialog";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";

@RefClass
export class ActView366 extends ActCommonListView {
    private _btn_free: CommonButtonComponent;
    private _img_free_got: GameSprite;
    private _img_notice: GameSprite;
    private _lb_leftDay: GameLabel;

    private _freeId = 0
    public constructor() {
        super()
        this.skinName = "activity/prefabs/views/ActView366";
    }

    init(root: cc.Node): void {
        super.init(root)
        this._btn_free = this.ResBase.getComponent("btn_free", CommonButtonComponent);
        this._img_free_got = this.ResBase.getComponent("img_free_got", GameSprite);
        this._img_notice = this.ResBase.getComponent("img_notice", GameSprite);
        this._lb_leftDay = this.ResBase.getComponent("lb_leftDay", GameLabel);
    }

    public updateView(params?: any): void {
        super.updateView(params)
        this._updateBtnFree()
    }

    private _isFreeGet() {
        let info = this.info
        let data = this.data
        if (!info || !data) return []
        let config = info.config

        let giftMap = data.giftMap || [];
        if (!giftMap.length) giftMap = []

        let t_gifts = config.t_gifts;
        for (let index in t_gifts) {
            let item = t_gifts[index]
            let id = item.g_id
            let goodId = item.s_id
            if (!goodId) {
                //免费的
                let hasBuy = giftMap.indexOf(id) >= 0 ? 1 : 0
                if (hasBuy > 0) {
                    return true
                }
            }
        }
        return false
    }

    private _updateBtnFree() {
        if (this._isFreeGet()) {
            this._btn_free.blockClickEvent = true
            this._img_free_got.node.active = true
            this._img_notice.node.active = false
        } else {
            this._btn_free.blockClickEvent = false
            this._img_free_got.node.active = false
            this._img_notice.node.active = true
        }
    }

    public getDataList() {
        let info = this.info
        let data = this.data
        if (!info || !data) return []
        let config = info.config

        let arr = []
        let giftMap = data.giftMap || [];
        let specialNum = data.specialNum || 0;
        if (!giftMap.length) giftMap = []

        let t_const: {
            rewardNum: number,
            inToCode: number,
            specialIdFree: number,
            specialId: number[],
        } = config.t_const;
        let t_gifts = config.t_gifts;


        let specialGiftName = "未配置"
        let allGet = true
        for (let index in t_gifts) {
            let item = t_gifts[index]
            let id = item.g_id

            if (t_const.specialIdFree == id) {
                specialGiftName = item.name
            }

        }
        for (let index in t_gifts) {
            let item = t_gifts[index]
            let id = item.g_id
            let goodId = item.s_id
            if (!goodId) {
                this._freeId = id
                //免费的
                continue
            }
            if (specialNum > 0 && t_const.specialIdFree == id) {
                continue
            }
            let rewards = item.rewards
            let title = item.name

            let hasBuy = giftMap.indexOf(id) >= 0 ? 1 : 0
            let status = REWARD_STATUS.CANBUY
            if (specialNum > 0 && t_const.specialId.indexOf(id) >= 0) {
                status = REWARD_STATUS.AVAILABLE
            }
            if (hasBuy > 0) {
                if (id == t_const.specialIdFree)
                    status = REWARD_STATUS.HASBUY
                else {
                    status = REWARD_STATUS.RECEIVED
                }
            } else {
                if (id != t_const.specialIdFree)
                    allGet = false
            }
            let btnLabel = undefined
            if (status == REWARD_STATUS.CANBUY) {
                let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
                btnLabel = goodInfo ? `${LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)}` : "error"
            }
            let dataItem: ActivityDataItem = {
                activityCode: this.code,
                id: id,
                title: title || "未配置",
                key: hasBuy,
                bg: id == t_const.specialIdFree ? "activity/ui/huodong_img_liebiao2.png" : "activity/ui/huodong_img_liebiao.png",
                ext: {
                    goodId: goodId,
                    specialIdFree: t_const.specialIdFree,
                    specialGiftName: specialGiftName,
                },
                max: 1,
                rewards: rewards,
                status: status,
                btnLabel: btnLabel,
                btnFunc: this.onBtnTap
            }
            arr.push(dataItem)
        }
        arr.sort((a: any, b: any) => {
            if (a.id == t_const.specialIdFree)
                return -1
            if (b.id == t_const.specialIdFree)
                return 1
            if (a.status != b.status) {
                return a.status - b.status
            }
            return a.id - b.id
        })


        if (specialNum > 0) {
            this._lb_leftDay.string = i18n`剩余可领天数：${allGet ? specialNum - 1 : specialNum}`
        } else {
            this._lb_leftDay.string = ""
        }
        return arr

    }

    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.doCommonOperation({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({
                        giftId: data.id
                    })
                });
                break
            case REWARD_STATUS.CANBUY:
                let info = ActivityModule.Ins.getInfo(data.activityCode);
                if (data.id == data.ext.specialIdFree) {
                    let goodInfo = RechargeModule.Ins.getGoodInfo(data.ext.goodId)
                    let ext = {
                        activityType: data.activityCode,
                        code: data.id,
                        productName: info.productName,
                        reward: data.rewards,
                    }
                    RechargeMgr.Ins.purchase(goodInfo, 2, data.id + "", JSON.stringify(ext), ext);
                } else {
                    let params = {
                        clickCB: (ret: { type: number }) => {
                            if (ret.type) {
                                let goodInfo = RechargeModule.Ins.getGoodInfo(data.ext.goodId)
                                let ext = {
                                    activityType: data.activityCode,
                                    code: data.id,
                                    productName: info.productName,
                                    reward: data.rewards,
                                }
                                RechargeMgr.Ins.purchase(goodInfo, 2, data.id + "", JSON.stringify(ext), ext);
                            }
                        },
                        commonTips: i18n`您当前正在购买\"${i18n(data.title)}\", 购买\"${i18n(data.ext.specialGiftName)}\"可以连续7天免费领取该礼包，是否继续？`,
                    }
                    UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
                }
                break
            case REWARD_STATUS.RECEIVED:
                if (data.id == data.ext.specialIdFree) {
                    PopMgr.Ins.show(i18n`已购买`)
                } else {
                    PopMgr.Ins.show(i18n`已领取`)
                }
                break
        }
    }


    addEvents(): void {
        super.addEvents()
        this._btn_free.addListener(BtnEventType.OnTouchTap, this._onBtnFreeTap, this)
    }

    removeEvents(): void {
        super.removeEvents()
        this._btn_free.removeListener(BtnEventType.OnTouchTap, this._onBtnFreeTap, this)
    }


    private _onBtnFreeTap() {
        if (this._isFreeGet()) {
            PopMgr.Ins.show(i18n`已领取`)
        } else {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({
                    giftId: this._freeId
                })
            })
        }
    }
}