import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { ActEntranceBgColor } from "../ActEntranceView";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";

/**
 *  限购礼包
 * 期限礼包, code = 6
    [[礼包code, 商品id(0为免费), 奖励, 购买次数限制, 重置类型(enum.ECycleType)]]
 */
@RefClass
export class ActView390 extends ActivityBasePanel {

    protected _list: ScrollerListComponent<ActivityDataItem>;

    protected _offSetPos: cc.Vec2 = undefined

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView390`
    }

    init(root: cc.Node) {
        super.init(root)
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
    }

    public initRunData() {
        this._list.scrollerView.scrollToTopLeft()
    }

    public updateView(params?: any) {
        super.updateView(params)
        this._offSetPos = this._list.scrollerView.getScrollOffset()
        let arr: ActivityDataItem[] = this.getDataList()
        this._list.replaceAll(arr);

    }


    addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, ActEntranceBgColor.LightBrown);
    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    public getDataList() {
        if (!this.code) return []
        let info = this.info
        let data = this.data
        if (!info || !data) return []

        let dataKey = Object.keys(data);

        let dataList = []
        let config = info.config
        config.forEach((value) => {
            if (value[6] && value[6].length > 0) {
                //判断有没有限制
                let ret = {
                    condition: undefined,
                    id: undefined,
                    allow: true,
                    isCurLevelUnlock: false,
                    ext: {
                        tips: undefined,
                        requestLevel: undefined,
                        viplevel: undefined,
                        openDt: undefined,
                        lockType: undefined,
                        needOpen: undefined,
                    },
                };
                UnlockMgr.Ins.checkPassForInfo(value[6], ret)
                if (!ret.allow) return
            }
            let status = REWARD_STATUS.CANBUY
            //礼包id
            let giftCode = value[0]
            //商品id
            let shopCode = value[1]
            let shopConfig = RechargeModule.Ins.getGoodInfo(shopCode)
            let maxNum = value[3];
            let curNum = 0

            if (dataKey.length <= 0) {
                if (!shopConfig) status = REWARD_STATUS.AVAILABLE
            }
            else {
                let giftList = data.giftL;
                let find = null
                giftList.forEach((value, index) => {
                    if (find) return
                    if (value.code == giftCode) find = value
                })
                if (find) {
                    curNum = find.times;

                    if (!shopConfig) {
                        status = curNum >= maxNum ? REWARD_STATUS.HASBUY : REWARD_STATUS.AVAILABLE
                    }
                    else {
                        status = curNum >= maxNum ? REWARD_STATUS.HASBUY : REWARD_STATUS.CANBUY

                    }
                }
                else {
                    if (!shopConfig) status = REWARD_STATUS.AVAILABLE
                }
            }

            let btnLabelName = {
                [REWARD_STATUS.AVAILABLE]: i18n('领取'),
                [REWARD_STATUS.HASBUY]: i18n('已领取'),
                [REWARD_STATUS.CANBUY]: LanguageUtils.getInstance().getPriceTextByLan(shopConfig?.price)
            }


            let dataItem: ActivityDataItem = {
                activityCode: this.code,
                id: shopCode,
                title: value[5] ? value[5] : i18n('配置无标题'),
                bg: "activity/ui/390/list_item_bg.png",
                status: status,
                rewards: value[2],
                btnFunc: this.onBtnTap,
                max: maxNum,
                key: i18n`限购：${curNum}`,
                btnLabel: btnLabelName[status],
                ext: giftCode
            }

            dataList.push(dataItem)
        })



        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status
            return a.ext - b.ext
        })
        return dataList
    }

    onBtnTap(data: ActivityDataItem) {


        let status = data.status
        switch (status) {
            case REWARD_STATUS.CANBUY:
                let goodInfo = RechargeModule.Ins.getGoodInfo(data.id)
                if (!goodInfo) {
                    PopMgr.Ins.show(i18n("找不到商品信息"))
                    return
                }
                let info = ActivityModule.Ins.getInfo(data.activityCode)
                let titleName = info.productName
                let ext = {
                    activityType: data.activityCode,
                    code: data.ext,
                    productName: titleName,
                    reward: data.rewards
                }
                RechargeMgr.Ins.purchase(goodInfo, 2, data.ext, JSON.stringify(ext), ext)
                break
            case REWARD_STATUS.HASBUY:
                PopMgr.Ins.show(i18n`已购买`)
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ code: data.ext })
                });
                break
        }


        return

    }


    public purchaseMonthCard(code: number, goodId: number) {
        let info = ActivityModule.Ins.getInfo(code)
        let monthCard = RechargeModule.Ins.getGoodInfo(goodId)
        if (monthCard) {
            let info = ActivityModule.Ins.getInfo(code)
            let titleName = info.productName
            RechargeMgr.Ins.purchase(monthCard, 2, String(code), JSON.stringify({ activityType: String(code), productName: titleName, }), { activityType: String(code), productName: titleName, })
        } else {
            PopMgr.Ins.show(i18n("尚未获取信息，请稍后再试"))
        }
    }



}