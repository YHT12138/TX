import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { HeroLO } from "../../../../config/HeroLO";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../../core/utils/LanguageUtils";
import { UnlockMgr } from "../../../../core/utils/UnlockMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { HandBookHeroDetailView } from "../../../hand_book/HandBookHeroDetailView";
import { HeroModule } from "../../../hero/HeroModule";
import { RechargeMgr } from "../../../recharge/RechargeMgr";
import { RechargeModule } from "../../../recharge/RechargeMoudle";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView38006Item, ActView38006ItemData } from "./ActView38006Item";







@RefClass
export class ActView38006 extends ActivityBaseView {



    private _helpBtn: CommonButtonComponent;
    private _ScrollListView: ScrollerListComponent<ActView38006ItemData>;


    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/38006/ActView38006'
    }

    public init(root: cc.Node): void {
        super.init(root)
        this._ScrollListView = this.ResBase.getComponent("ScrollListView", ScrollerListComponent);
        this._ScrollListView.setItemComponent(ActView38006Item);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);

    }

    public updateView(params?: any): void {
        super.updateView(params);
        this.updateListInfo();


    }

    protected addEvents(): void {

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._helpBtn.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this)
    }


    protected removeEvents(): void {

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this)

    }

    private updateListInfo(): ActView38006ItemData[] {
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
                [REWARD_STATUS.CANBUY]: LanguageUtils.getInstance().getPriceTextByLan(shopConfig?.price),
            }

            let heroConfig = HeroLO.get(value[2][0][1]);

            if (heroConfig && HeroModule.Ins.getHeroBySubType(heroConfig.subType)) {
                status = REWARD_STATUS.HASBUY
            }

            let dataItem: ActView38006ItemData = {
                activityCode: this.code,
                id: shopCode,
                title: value[5] ? value[5] : i18n('配置无标题'),
                status: status,
                rewards: value[2],
                btnFunc: this.onBtnTap,
                max: maxNum,
                key: i18n`限购：${curNum}`,
                btnLabel: btnLabelName[status],
                ext: giftCode,
                heroCode: value[7],
                iconSource: value[8],

                show111: this._show1.bind(this),
                buyFun111: this._buy2.bind(this),

            }

            dataList.push(dataItem)
        })

        this._ScrollListView.replaceAll(dataList);
    }

    private _buy2(info: ActView38006ItemData) {
        this.onBtnTap(info)
    }

    private _show1(info: ActView38006ItemData) {

        UIMgr.Ins.open(HandBookHeroDetailView, UILayerType.View, { code: info.rewards[0][1] })

    }


    private onBtnTap(data: ActView38006ItemData) {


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


}