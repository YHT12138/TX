/*
 * @Author: lmx 
 * @Date: 2023-10-18 10:56:29 
 * @Last Modified by: lmx
 * @Last Modified time: 2023-10-19 20:59:12
 */

import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { LanguageUtils } from "../../../../core/utils/LanguageUtils";
import { UnlockMgr } from "../../../../core/utils/UnlockMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { CommonRewardsDetailComp } from "../../../common/component/CommonRewardsDetailComp";
import { RechargeModule } from "../../../recharge/RechargeMoudle";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityDataItem } from "../../base/ActivityDataItem";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView46006Item } from "./ActView46006Item";

export interface ActView46006Vo extends ActivityDataItem {
    heroCode: number,
    iconSource: string,
    color: string,
    heroType: number,
}

@RefClass
export class ActView46006 extends ActivityBaseView {

    private _skinList: ScrollerListComponent<any>;
    private _commonRewardsDetailComp: CommonRewardsDetailComp;

    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/46006/ActView46006';
    }

    public init(root: cc.Node): void {
        super.init(root);

        this._skinList = this.ResBase.getComponent("gp_content", ScrollerListComponent);
        this._skinList.setItemComponent(ActView46006Item);

        this._commonRewardsDetailComp = this.ResBase.getComponent("commonRewardsDetailComp", CommonRewardsDetailComp);
    }


    protected addEvents(): void {
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        this.root.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }


    protected removeEvents(): void {
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        this.root.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    public updateView(params?: any): void {
        super.updateView(params);

        let info = this.info;
        if (!info) return;
        let data = this.getDataList();
        data.sort((itemA, itemB) => {
            return itemA.status - itemB.status;
        })
        this._skinList.dataProvider = data;
        this._commonRewardsDetailComp.node.active = false

    }

    private onClick(e): void {
        let target = e?.target;
        let myBtn = target?.getComponent("CommonButtonComponent");
        if (target && myBtn && target.name == "btn_reward" && myBtn.selfData) {
            let worldPos = target.parent.convertToWorldSpaceAR(target.position);
            let rewards = myBtn?.selfData?.rewards || [];
            this._commonRewardsDetailComp.showRewards(rewards, worldPos, cc.v2(0, 50));
        }
    }

    public getDataList(): ActView46006Vo[] {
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
                [REWARD_STATUS.HASBUY]: i18n('已购买'),
                [REWARD_STATUS.CANBUY]: LanguageUtils.getInstance().getPriceTextByLan(shopConfig?.price),
            }


            let dataItem: ActView46006Vo = {
                activityCode: this.code,
                id: shopCode,
                title: value[5] ? value[5] : i18n('配置无标题'),
                status: status,
                rewards: value[2],
                btnFunc: undefined,
                max: maxNum,
                key: i18n`限购：${curNum}`,
                btnLabel: btnLabelName[status],
                ext: giftCode,
                heroCode: value[7],
                iconSource: value[8],
                color: value[9],
                heroType: value[10],
            }

            dataList.push(dataItem)
        })

        return dataList
    }

}