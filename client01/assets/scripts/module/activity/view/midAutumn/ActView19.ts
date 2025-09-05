/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-09-01 14:28:55
 * @LastEditors: yf
 * @LastEditTime: 2023-01-09 14:24:12
 */
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { CommonTipsDialog } from "../../../common/view/CommonTipsDialog";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel"
import { ActivityDataItem } from "../../base/ActivityDataItem";
import { ActView19Component } from "../../component/ActView19Component";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";

@RefClass
export class ActView19 extends ActivityBasePanel {
    private _btn_close: CommonButtonComponent;
    private _lb_title: cc.Label;
    private _list: ScrollerListComponent<ActivityDataItem>;
    private _lb_efficiency: cc.Label;
    private _btn_help: GameButton;


    public constructor() {
        super()
        this.skinName = "activity/prefabs/views/midAutumn/ActView19";
    }
    public init(root: cc.Node) {
        super.init(root)
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._lb_title = this.ResBase.getComponent("lb_title", cc.Label);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._lb_efficiency = this.ResBase.getComponent("lb_efficiency", cc.Label);
        this._btn_help = this.ResBase.getComponent("btn_help", GameButton);

        this._list.setItemComponent(ActView19Component)
    }

    public initRunData() {

    }
    // 砍树（挂机掉落）, code = 19

    // [奖池, 产出效率配置, 消耗配置]
    // 奖池:[[type,code,num,权重],[type,code,num,权重]...]
    // 产出效率配置:[[code，间隔cd, 消耗配置code, 累充金额]]
    // 消耗配置:[[code, 消耗]]

    public updateView(params?) {
        super.updateView(params)
        this.decorateTitle(this._lb_title)

        let info = this.info
        let config = info.config
        let data = this.data


        let cdCodeL = data.cdCodeL || []
        let rewards = data.rewards
        let lReapDt = data.lReapDt
        let rechargeAmounts = data.rechargeAmounts || 0
        let arr = []

        let bestCode = 0
        let minCd = Number.MAX_SAFE_INTEGER
        for (let index in config[1]) {
            let item = config[1][index]
            let code = item[0]
            let cd = item[1]
            let costCode = item[2]
            let rechargeNum = item[3]
            let icon = item[4]
            let color = item[5]
            let name = item[6]
            let desc = item[7] || ""

            let status = REWARD_STATUS.UNAVAILABLE
            if (cdCodeL.indexOf(code) >= 0) {
                status = REWARD_STATUS.AVAILABLE
            }

            if (status == REWARD_STATUS.AVAILABLE) {
                if (cd < minCd) {
                    bestCode = code
                    minCd = cd
                }
            }
            let cost = undefined
            if (costCode) {
                config[2].forEach((e: any) => {
                    if (e[0] == costCode)
                        cost = e[1][0]
                })
            }
            let d: ActivityDataItem = {
                activityCode: this.code,
                id: code,
                title: "",  //左上角的描述
                status: status,
                rewards: [],
                key: rechargeAmounts,  //右上角进度当前值
                max: rechargeNum,  //右上角进度最大值
                tip: name,  //右上角进度整体描述(感觉压根没用到)
                ext: {
                    isBest: false,
                    cost: cost,
                    cd: cd,
                    costCode: costCode,
                    icon: icon,
                    color: color,
                    desc: desc,
                },

                btnFunc: this._btnFunc
            }

            arr.push(d)
        }

        arr.forEach(e => {
            if (e.id == bestCode) {
                e.ext.isBest = true
            }
        })

        this._list.dataProvider = arr

        switch (this.code) {
            case EActivityType_Activity_Enum.CutDownTrees:
                this._lb_efficiency.string = i18n`当前产出间隔:${minCd / 60}分钟`
                break
            case EActivityType_Activity_Enum.LanternPray:
                this._lb_efficiency.string = i18n`当前产出间隔:${minCd / 60}分钟`
                break
            //@ts-ignore
            case 2019:
                this._lb_efficiency.string = i18n`当前产出间隔:${minCd / 60}分钟`
                break
        }
    }

    addEvents() {
        this._btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        super.addEvents()
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }
    removeEvents() {
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        super.removeEvents()
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
    }


    private _btnFunc(data: ActivityDataItem) {
        if (data.status == REWARD_STATUS.AVAILABLE) {
            PopMgr.Ins.show(i18n`已激活`)
            return
        } else if (data.status == REWARD_STATUS.UNAVAILABLE) {
            if (data.ext.cost && !data.max) {
                let params = {
                    clickCB: (ret: { type: number }) => {
                        if (ret.type) {
                            ActivityModule.Ins.doCommonOperation({
                                code: data.activityCode,
                                jsonArgs: JSON.stringify({
                                    operType: 1,
                                    costCode: data.ext.costCode
                                })
                            })
                        }
                    },
                    costTips: i18n`激活${data.tip}`,
                    cost: [data.ext.cost]
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
            } else if (data.max && !data.ext.cost) {
                PopMgr.Ins.show(i18n`累充${data.max}元激活`)
            } else {
                PopMgr.Ins.show(data.ext.desc)
            }
        } else {
            PopMgr.Ins.show(i18n`状态错误`)
        }
    }

    private _onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }
}