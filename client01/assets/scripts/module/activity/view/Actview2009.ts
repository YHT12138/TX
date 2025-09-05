import { ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GameMgr } from "../../../core/manager/GameMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ICommonIconWithNumData } from "../../common/component/CommonIconWithNumComponent";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { RechargeModuleEventType } from "../../recharge/types/RechargeModuleEventType";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActView2009 extends ActivityBaseView {

    //未购买时
    private _part2_1: cc.Node;
    private _costList: ListView;
    private _rewardList: ListView;

    //购买
    private _part2_1_1: cc.Node;
    private _reday: cc.Label;


    private _typeDesc1: cc.Label;
    private _typeDesc2: cc.Label;
    private _typeDesc3: cc.Label;
    private _typeDesc4: cc.Label;

    private _part2_2Lb: cc.Label;
    private _btnNode: CommonButtonComponent;

    private _curCode: number = 2009
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/Actview2009`
    }

    init(root: cc.Node) {
        super.init(root)
        this._costList = this.ResBase.getComponent("costList", ListView);
        this._part2_1 = this.ResBase.getNode("part2_1");
        this._part2_1_1 = this.ResBase.getNode("part2_1_1");
        this._reday = this.ResBase.getComponent("reday", cc.Label);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._part2_2Lb = this.ResBase.getComponent("part2_2Lb", cc.Label);

        this._typeDesc1 = this.ResBase.getComponent("typeDesc1", cc.Label);
        this._typeDesc2 = this.ResBase.getComponent("typeDesc2", cc.Label);
        this._typeDesc3 = this.ResBase.getComponent("typeDesc3", cc.Label);
        this._typeDesc4 = this.ResBase.getComponent("typeDesc4", cc.Label);
        this._btnNode = this.ResBase.getComponent("btnNode", CommonButtonComponent);

    }

    updateView(args?: any) {
        let code = this._curCode
        let info = ActivityModule.Ins.getInfo(code)
        let data = ActivityModule.Ins.getData(code)
        let infoContent = JSON.parse(info.content)
        this.updateDesc(infoContent)
        this.updateBuyInfo(data, infoContent)
    }
    updateBuyInfo(data, infoContent) {
        let day = infoContent[1]
        if (data.buyDt && this.checkCardHasPass(day, data.buyDt)) {
            //买了，并且没有过期
            this.updateHasBuy(data, infoContent)
        }
        else {
            //没买，或者过期了
            this.updateUnBuy(data, infoContent)
        }
    }

    //买了，
    updateHasBuy(data, infoContent) {
        this._part2_1.active = false
        this._part2_1_1.active = true

        let time = infoContent[1];
        let serverTime = TimerManager.Ins.getServerTime()
        let buyTime = this.getReallyTime(data.buyDt);
        let passDay = Math.floor((serverTime - buyTime) / (24 * 60 * 60))
        this._reday.string = i18n`${time - passDay}天`
        this._part2_2Lb.string = i18n('每日可领')

        ///3每天
        let rewardList = []
        infoContent[3].forEach((value) => {
            let data = {
                type: value[0],
                code: value[1],
                num: value[2]
            }
            rewardList.push(data)
        })
        this._rewardList.dataProvider = rewardList

        // this._btnNode.string = data.isGift ? '已领取' : '领取'
        if (data.giftDt) {
            this._btnNode.string = i18n('已领取')
            this._btnNode.color = BTN_COLOR.GRAY
        }
        else {
            this._btnNode.string = i18n('领取')
            this._btnNode.color = BTN_COLOR.BLUE
        }

    }

    //没有买
    updateUnBuy(data, infoContent) {
        this._part2_1.active = true
        this._part2_1_1.active = false
        this._part2_2Lb.string = i18n('立即获得')
        let costList = []

        infoContent[3].forEach((value) => {
            let data: ICommonIconWithNumData = {
                type: value[0],
                code: value[1],
                num: value[2]
                //typeCodeNum: value,
                //showBackground: true
            }
            costList.push(data);
        })
        this._costList.dataProvider = costList



        let rewardList = []

        infoContent[2].forEach((value) => {
            let data = {
                type: value[0],
                code: value[1],
                num: value[2]
            }
            rewardList.push(data)
        })
        this._rewardList.dataProvider = rewardList

        let shopConfig = RechargeModule.Ins.getGoodInfo(infoContent[0])
        this._btnNode.string = LanguageUtils.getInstance().getPriceTextByLan(shopConfig.price);
        this._btnNode.color = BTN_COLOR.YELLOW
    }



    updateDesc(infoContent) {

        let buff1 = infoContent[4] > 0 ? i18n`挂机时间上限增加${(infoContent[2]) / 3600}小时` : ''
        let buff2 = infoContent[5] > 0 ? i18n`挂机铜钱收益增加${infoContent[3] / 1000 * 100}%` : ''
        let buff3 = infoContent[6] > 0 ? i18n`柱的试炼次数每日增加${infoContent[6]}次` : '';

        if (buff1) {
            this._typeDesc2.string = buff1
            this._typeDesc2.node.active = true
        }
        else {
            this._typeDesc2.node.active = false
        }


        if (buff2) {
            this._typeDesc3.string = buff2
            this._typeDesc3.node.active = true
        }
        else {
            this._typeDesc3.node.active = false
        }


        if (buff3) {
            this._typeDesc4.string = buff3
            this._typeDesc4.node.active = true
        }
        else {
            this._typeDesc4.node.active = false
        }

        this._typeDesc1.string = i18n('激活享30天特权:')
        //this._typeDesc1.node.color = (new cc.Color()).fromHEX('#ff6138')
        this._typeDesc2.fontSize = 26

    }



    /**获取购买的时间（取整数天） */
    getReallyTime(buyDt: number) {
        return GameMgr.Ins.changeServerTimeToSpecialHour(buyDt, 0, 0, 0)
    }

    /**检查活动是否过期(过期返回false) */  //dayNum;卡的总时间  buyDt:购买成功的时间戳
    checkCardHasPass(dayNum: number, buyDt: number) {
        let time = dayNum
        //当前时间
        let serverTime = TimerManager.Ins.getServerTime()
        //买的时间
        let reallyTime = this.getReallyTime(buyDt);


        //已经过去的时间
        let passDay = Math.floor((serverTime - reallyTime) / (24 * 60 * 60))

        return time > passDay
    }



    addEvents(): void {
        this._btnNode.addListener(BtnEventType.OnTouchTap, this.btnTap, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.onOpeDoneHandle, this)

        RechargeModule.Ins.addListener(RechargeModuleEventType.GoodListUpdated, this.updateView, this)

    }



    removeEvents(): void {
        this._btnNode.removeListener(BtnEventType.OnTouchTap, this.btnTap, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.onOpeDoneHandle, this)
        RechargeModule.Ins.removeListener(RechargeModuleEventType.GoodListUpdated, this.updateView, this)


    }

    onOpeDoneHandle(args1, args2) {
        EntityDataParser.Ins.handleClientRewardAndCost(args2[1].clientReward, null, true)
        this.updateView()

    }

    btnTap() {
        let code = this._curCode
        let info = ActivityModule.Ins.getInfo(code)
        let data = ActivityModule.Ins.getData(code)
        let infoContent = JSON.parse(info.content)

        if (data.buyDt && this.checkCardHasPass(infoContent[1], data.buyDt)) {

            if (data.giftDt) {
                PopMgr.Ins.show(i18n('已领取'))
                return
            }

            ActivityModule.Ins.getCommonReward({ code: this._curCode });


        }

        else {
            this.purchaseMonthCard(this._curCode, info.config[0])
        }


    }


    public purchaseMonthCard(code: number, goodId: number) {
        let info = ActivityModule.Ins.getInfo(code)
        let monthCard = RechargeModule.Ins.getGoodInfo(goodId)
        if (monthCard) {
            let infoContent = info.content
            let titleName = JSON.parse(ActivityConfig.Ins.getActivityImg(code).des_title)[0]


            let ext = {
                activityType: String(code),
                code: code,
                productName: titleName,
                reward: infoContent[2]
            }
            //{ activityType: String(code), code: code }

            RechargeMgr.Ins.purchase(monthCard, 2, String(code), JSON.stringify(ext), ext)
        } else {
            PopMgr.Ins.show(i18n("尚未获取信息，请稍后再试"))
        }
    }


}