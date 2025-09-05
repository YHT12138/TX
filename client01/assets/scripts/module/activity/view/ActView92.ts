
import { ListView } from "../../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { TabBarItemComponent } from "../../../component/ui/tabbar/TabBarItemComponent";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GameMgr } from "../../../core/manager/GameMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ICommonIconWithNumData } from "../../common/component/CommonIconWithNumComponent";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { RechargeModuleEventType } from "../../recharge/types/RechargeModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActView92 extends ActivityBaseView {

    private _tabBar: TabBarComponent;
    private _typeIcon: GameSprite;
    private _typeName: cc.Label;
    private _typeDesc1: cc.Label;
    private _typeDesc2: cc.Label;
    private _bg: GameSprite;
    private _costList: ListView;
    private _rewardList: ListView;
    private _btnNode: CommonButtonComponent;
    private _btnLb: cc.Label;
    private _part2_1: cc.Node;
    private _part2_2Lb: cc.Label;
    private _reday: cc.Label;
    private _part2_1_1: cc.Node;
    private _part2_1_2: cc.Node;
    private _part1_left: GameSprite;
    private _part1_right: GameSprite;
    private _typeDesc3: cc.Label;
    private _typeDescNode: cc.Node;

    private _bgBulb1: cc.Node;
    private _bgBulb2: cc.Node;

    private _curIndex: number = 0
    private _curCode: number = EActivityType_Activity_Enum.WholeLifeCard
    private arrCode = {
        0: EActivityType_Activity_Enum.WholeLifeCard, // 终生卡 92
        1: EActivityType_Activity_Enum.MonthCard, // 月卡 9
        2: EActivityType_Activity_Enum.MonthCard1009, // 周卡 1009
        3: EActivityType_Activity_Enum.WholeLifeCard1092, // 免费卡 1092
    }

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView92`
    }

    init(root: cc.Node) {
        super.init(root)

        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._typeIcon = this.ResBase.getComponent("typeIcon", GameSprite);
        this._typeName = this.ResBase.getComponent("typeName", cc.Label);
        this._typeDesc1 = this.ResBase.getComponent("typeDesc1", cc.Label);
        this._typeDesc2 = this.ResBase.getComponent("typeDesc2", cc.Label);
        this._bg = this.ResBase.getComponent("bg", GameSprite);
        this._costList = this.ResBase.getComponent("costList", ListView);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._btnNode = this.ResBase.getComponent("btnNode", CommonButtonComponent);
        this._btnLb = this.ResBase.getComponent("btnLb", cc.Label);
        this._part2_2Lb = this.ResBase.getComponent("part2_2Lb", cc.Label);
        this._part2_1_1 = this.ResBase.getNode("part2_1_1");
        this._reday = this.ResBase.getComponent("reday", cc.Label);
        this._part2_1_2 = this.ResBase.getNode("part2_1_2");
        this._part2_1 = this.ResBase.getNode("part2_1");
        this._part1_left = this.ResBase.getComponent("part1_left", GameSprite);
        this._part1_right = this.ResBase.getComponent("part1_right", GameSprite);
        this._typeDescNode = this.ResBase.getNode("typeDescNode");
        this._typeDesc3 = this.ResBase.getComponent("typeDesc3", cc.Label);

        this._bgBulb1 = this.ResBase.getNode("bgBulb1");
        this._bgBulb2 = this.ResBase.getNode("bgBulb2");
        this._curIndex = 0
        this.initChooseList();
    }

    public updateView(params?: { defaultCode: number }) {
        super.updateView(params)
        if (params?.defaultCode) {
            for (let index in this.arrCode) {
                if (this.arrCode[index] == params.defaultCode) {
                    this._curIndex = -1;
                    this._tabBar.setIndex(+index)
                }
            }
        } else {
            this._curCode = this.arrCode[this._curIndex]
        }

        this.updateViewByIndex(this._curIndex)

        this.updateRedPoint()
    }

    initChooseList() {
        let arrName = [i18n('终生卡'), i18n('月卡'), i18n('周卡'), i18n('免费卡')]
        let dataList = []
        arrName.forEach((value, index) => {
            let data: ITabBarItemData = {
                icon: 'activity/ui/92/92Small/huodong_img_yeqian2',
                iconSelect: 'activity/ui/92/92Small/huodong_img_yeqian1',
                text: value,
                index: index,
                isSelected: index == this._curIndex
            }
            dataList.push(data)
        })
        this._tabBar.setData(dataList)
        this._tabBar.onItemSelectCallback = this.updateTab.bind(this)
    }



    updateTab(index: number) {
        if (index == this._curIndex) {
            return
        }
        this._curIndex = index
        this._curCode = this.arrCode[index]
        this.updateViewByIndex(index)

    }

    updateViewByIndex(index: number) {
        let code = this._curCode
        let info = ActivityModule.Ins.getInfo(code)
        let data = ActivityModule.Ins.getData(code)
        let infoContent = JSON.parse(info.content)
        this.updateBaseInfo(index, infoContent)
        this.updateEveryPart(data, infoContent)
        this.updateBtnPart(info, data, infoContent)

    }

    updateBaseInfo(index: number, infoContent) {
        //换皮
        this._bg.source = this.getTypeBgByIndex(index);
        if (this._curCode == EActivityType_Activity_Enum.WholeLifeCard) {
            this._bgBulb1.active = true
            this._bgBulb2.active = true

        }
        else {
            this._bgBulb1.active = false
            this._bgBulb2.active = false
        }
        this._typeIcon.source = this.getTypeIconByIndex(index);
        let arrName = [i18n('终生卡'), i18n('月卡'), i18n('周卡'), i18n('免费卡')]
        this._typeName.string = i18n`尊享${arrName[this._curIndex]}`;

        if (this._curCode == EActivityType_Activity_Enum.WholeLifeCard) {
            this._part1_left.source = 'activity/ui/92/92Small/huodong_img_lianzi2'
            this._part1_right.source = 'activity/ui/92/92Small/huodong_img_lianzi2'
        }
        else {
            this._part1_left.source = 'activity/ui/92/92Small/huodong_img_lianzi'
            this._part1_right.source = 'activity/ui/92/92Small/huodong_img_lianzi'
        }

        //就两种，  1.挂机时间上限增加xx小时
        //2.挂机铜钱收益增加xx%
        if (this._curCode == EActivityType_Activity_Enum.WholeLifeCard || this._curCode == EActivityType_Activity_Enum.WholeLifeCard1092) {
            let buff1 = infoContent[2] > 0 ? i18n`挂机时间上限增加${(infoContent[2]) / 3600}小时` : ''
            let buff2 = infoContent[3] > 0 ? i18n`挂机铜钱收益增加${infoContent[3] / 1000 * 100}%` : ''

            if (!buff1 && !buff2) {
                this._typeDescNode.opacity = 0
            }
            else {
                this._typeDescNode.opacity = 255
                if (!buff1) {
                    this._typeDesc2.string = buff2
                    this._typeDesc3.string = ''
                }
                else {
                    this._typeDesc2.string = buff1
                    this._typeDesc3.string = buff2
                }

            }
        }
        else if (this._curCode == EActivityType_Activity_Enum.MonthCard || this._curCode == EActivityType_Activity_Enum.MonthCard1009) {
            let buff1 = infoContent[4] > 0 ? i18n`挂机时间上限增加${(infoContent[4]) / 3600}小时` : ''
            let buff2 = infoContent[5] > 0 ? i18n`挂机铜钱收益增加${infoContent[5] / 1000 * 100}%` : ''

            if (!buff1 && !buff2) {
                this._typeDescNode.opacity = 0
            }
            else {
                this._typeDescNode.opacity = 255

                if (!buff1) {
                    this._typeDesc2.string = buff2
                    this._typeDesc3.string = ''
                }
                else {
                    this._typeDesc2.string = buff1
                    this._typeDesc3.string = buff2
                }
            }
        }

        if (this._curCode == EActivityType_Activity_Enum.WholeLifeCard) {
            //终生卡不同
            this._typeDesc1.node.color = (new cc.Color()).fromHEX('#ff6138')
            this._typeDesc2.fontSize = 26
            this._typeDesc1.string = i18n('激活享永久权限')
        }
        else {
            this._typeDesc1.node.color = (new cc.Color()).fromHEX('#fbe183')
            this._typeDesc2.fontSize = 24
            this._typeDesc1.string = i18n('激活享受权限')
        }



    }

    updateEveryPart(data, infoContent) {
        if (this._curCode == EActivityType_Activity_Enum.WholeLifeCard1092) {
            //福利卡都不显示
            this._part2_1.opacity = 0
            this._part2_2Lb.string = i18n('每日可领')
            this._part2_1_1.opacity = 0
            this._part2_1_2.opacity = 0
            this.updateRewardPart(infoContent, true)
        }
        else {
            if (this._curCode == EActivityType_Activity_Enum.MonthCard || this._curCode == EActivityType_Activity_Enum.MonthCard1009) {
                if (data.buyDt && this.checkCardHasPass(infoContent[1], data.buyDt)) {
                    this._part2_1.opacity = 0
                    this._part2_1_1.opacity = 255
                    this._part2_1_2.opacity = 0
                    let time = infoContent[1];
                    let serverTime = TimerManager.Ins.getServerTime()
                    let buyTime = this.getReallyTime(GameMgr.Ins.changeLocalTime(data.buyDt));
                    let passDay = Math.floor((serverTime - buyTime) / (24 * 60 * 60))
                    this._reday.string = i18n`${time - passDay}天`
                    this._part2_2Lb.string = i18n('每日可领')

                }
                else {
                    this._part2_1.opacity = 255
                    this._part2_1_1.opacity = 0
                    this._part2_1_2.opacity = 0
                    this.updateEveryList(infoContent);
                    this._part2_2Lb.string = i18n('立即获得')

                }
                this.updateRewardPart(infoContent, data.buyDt)
            }
            else {
                //终生卡
                if (data.isBuy) {
                    this._part2_1_2.opacity = 255
                    this._part2_1_1.opacity = 0
                    this._part2_1.opacity = 0
                    this._part2_2Lb.string = i18n('每日可领')
                }
                else {
                    this._part2_1_2.opacity = 0
                    this._part2_1_1.opacity = 0
                    this._part2_1.opacity = 255
                    this._part2_2Lb.string = i18n('立即获得')
                    this.updateEveryList(infoContent);
                }
                this.updateRewardPart(infoContent, data.isBuy)

            }
        }


    }

    updateEveryList(infoContent) {
        let costList = []
        let everyReward = {
            [EActivityType_Activity_Enum.WholeLifeCard]: infoContent[4],
            [EActivityType_Activity_Enum.MonthCard]: infoContent[3],
            [EActivityType_Activity_Enum.MonthCard1009]: infoContent[3],
            [EActivityType_Activity_Enum.WholeLifeCard1092]: infoContent[4]
        }
        everyReward[this._curCode].forEach((value, index) => {
            let data: ICommonIconWithNumData = {
                typeCodeNum: value,
                showBackground: true
            }
            costList.push(data);
        })
        this._costList.dataProvider = costList
    }

    updateRewardPart(infoContent, buyData) {
        //奖励
        let rewardList = []
        let Reward = null
        let num = infoContent[1]
        if (this.checkCardHasPass(num, buyData)) {
            //买过，将下面更新为每日领取的东西
            Reward = {
                [EActivityType_Activity_Enum.WholeLifeCard]: infoContent[4],
                [EActivityType_Activity_Enum.MonthCard]: infoContent[3],
                [EActivityType_Activity_Enum.MonthCard1009]: infoContent[3],
                [EActivityType_Activity_Enum.WholeLifeCard1092]: infoContent[4]
            }
        }
        else {
            //显示立即获得的东西
            Reward = {
                [EActivityType_Activity_Enum.WholeLifeCard]: infoContent[1],
                [EActivityType_Activity_Enum.MonthCard]: infoContent[2],
                [EActivityType_Activity_Enum.MonthCard1009]: infoContent[2],
                [EActivityType_Activity_Enum.WholeLifeCard1092]: infoContent[4]
            }
        }


        Reward[this._curCode].forEach((value) => {
            let data = {
                type: value[0],
                code: value[1],
                num: value[2]
            }
            rewardList.push(data)
        })
        this._rewardList.dataProvider = rewardList
    }

    updateBtnPart(info, data, infoContent) {
        //按钮
        let config = info.config
        if (this._curCode == EActivityType_Activity_Enum.WholeLifeCard || this._curCode == EActivityType_Activity_Enum.WholeLifeCard1092) {
            if (this._curCode == EActivityType_Activity_Enum.WholeLifeCard) {
                if (data.isBuy) {
                    this._btnLb.string = data.isGift ? i18n('已领取') : i18n('领取')
                    //this._btnNode.color = data.isGift ? BTN_COLOR.GRAY : BTN_COLOR.YELLOW
                }
                else {
                    let shopConfig = RechargeModule.Ins.getGoodInfo(infoContent[0])
                    this._btnLb.string = LanguageUtils.getInstance().getPriceTextByLan(shopConfig.price);
                    //this._btnNode.color = BTN_COLOR.YELLOW
                }
            }
            else {
                this._btnLb.string = data.isGift ? i18n('已领取') : i18n('领取')
                //this._btnNode.color = data.isGift ? BTN_COLOR.GRAY : BTN_COLOR.YELLOW

            }

        }
        else if (this._curCode == EActivityType_Activity_Enum.MonthCard || this._curCode == EActivityType_Activity_Enum.MonthCard1009) {
            let dayNum = infoContent[1]
            if (info && data && data.buyDt && this.checkCardHasPass(dayNum, data.buyDt)) {
                this._btnLb.string = data.giftDt ? i18n('已领取') : i18n('领取')
            } else {
                let cardInfo = RechargeModule.Ins.getGoodInfo(config[0])
                this._btnLb.string = LanguageUtils.getInstance().getPriceTextByLan(cardInfo.price);
            }
        }

        if (this._btnLb.string == i18n('已领取')) {
            this._btnNode.color = BTN_COLOR.GRAY
        }
        else if (this._btnLb.string == i18n('领取')) {
            this._btnNode.color = BTN_COLOR.BLUE
        }
        else {
            this._btnNode.color = BTN_COLOR.YELLOW

        }

    }


    /**获取购买的时间（取整数天） */
    getReallyTime(buyDt: number) {
        let date = new Date(buyDt * 1000)
        date.setHours(0, 0, 0)
        return Math.floor(date.getTime() / 1000)
    }

    /**检查活动是否过期(过期返回false) */  //dayNum;卡的总时间  buyDt:购买成功的时间戳
    checkCardHasPass(dayNum: number, buyDt: number) {
        if (this._curCode == EActivityType_Activity_Enum.WholeLifeCard) {
            let data = ActivityModule.Ins.getData(this._curCode)
            return data.isBuy
        }



        let time = dayNum
        //当前时间
        let serverTime = TimerManager.Ins.getServerTime()
        //买的时间
        let reallyTime = this.getReallyTime(GameMgr.Ins.changeLocalTime(buyDt));


        //已经过去的时间
        let passDay = Math.floor((serverTime - reallyTime) / (24 * 60 * 60))

        return time > passDay
    }



    updateRedPoint() {
        this._tabBar.node.children.forEach((value, index) => {
            let comp = value.getComponent(TabBarItemComponent);
            if (comp) {
                let data = comp.data;
                let index = data.index
                let code = this.arrCode[index];
                let dataValue = ActivityModule.Ins.getData(code)
                if (code == EActivityType_Activity_Enum.WholeLifeCard) {
                    if (dataValue.isBuy && !dataValue.isGift) {
                        let pos = new cc.Vec3(75, 19)
                        NoticeMgr.Ins.addNoticeImg(value, pos, 0.8)
                    }
                    else {
                        NoticeMgr.Ins.removeNoticeImg(value)
                    }
                }
                else if (code == EActivityType_Activity_Enum.WholeLifeCard1092) {
                    if (!dataValue.isGift) {
                        let pos = new cc.Vec3(75, 19)
                        NoticeMgr.Ins.addNoticeImg(value, pos, 0.8)
                    } else {
                        NoticeMgr.Ins.removeNoticeImg(value)
                    }
                }
                else if (code == EActivityType_Activity_Enum.MonthCard || code == EActivityType_Activity_Enum.MonthCard1009) {
                    let dayNum = code == EActivityType_Activity_Enum.MonthCard ? 30 : 7

                    if (dataValue.buyDt && !dataValue.giftDt && this.checkCardHasPass(dayNum, dataValue.buyDt)) {
                        let pos = new cc.Vec3(75, 19)
                        NoticeMgr.Ins.addNoticeImg(value, pos, 0.8)
                    }
                    else {
                        NoticeMgr.Ins.removeNoticeImg(value)
                    }
                }

            }
            else {
                NoticeMgr.Ins.removeNoticeImg(value)
            }
        })

    }



    getTypeIconByIndex(index: number) {
        let a = {
            0: 'activity/ui/92/92Small/huodong_icon_zsk',
            1: 'activity/ui/92/92Small/huodong_icon_yk',
            2: 'activity/ui/92/92Small/huodong_icon_zk',
            3: 'activity/ui/92/92Small/huodong_icon_flk'
        }
        return a[index]
    }

    getTypeBgByIndex(index: number) {

        let a = {
            0: 'activity/ui/92/huodong_img_bgzsk',
            1: 'activity/ui/92/huodong_img_bgyk',
            2: 'activity/ui/92/huodong_img_bgzk',
            3: 'activity/ui/92/huodong_img_bgflk',
        }
        return a[index]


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



        //只要更新按钮
        let code = this._curCode
        let info = ActivityModule.Ins.getInfo(code)
        let data = ActivityModule.Ins.getData(code)
        let infoContent = JSON.parse(info.content)
        this.updateRedPoint()
        this.updateBtnPart(info, data, infoContent)
    }



    btnTap() {
        if (this._curCode == EActivityType_Activity_Enum.MonthCard || this._curCode == EActivityType_Activity_Enum.MonthCard1009) {
            this.btnFunc9()
        }
        else if (this._curCode == EActivityType_Activity_Enum.WholeLifeCard || this._curCode == EActivityType_Activity_Enum.WholeLifeCard1092) {
            this.btnFunc92()
        }


    }

    //终生卡
    btnFunc92() {
        let code = this._curCode
        let info = ActivityModule.Ins.getInfo(code)
        let data = ActivityModule.Ins.getData(code)
        let buyDt = data.isBuy;

        if (this._curCode == EActivityType_Activity_Enum.WholeLifeCard1092) {
            if (!data.isGift) {
                ActivityModule.Ins.getCommonReward({ code: this._curCode });
            }
            return
        }

        if (buyDt) {
            if (data.isGift) {
                PopMgr.Ins.show(i18n("已领取"))
            }
            else {
                ActivityModule.Ins.getCommonReward({ code: this._curCode });
            }

        } else {
            this.purchaseMonthCard(this._curCode, info.config[0])
        }
    }

    //月卡
    btnFunc9() {
        let code = this._curCode
        let info = ActivityModule.Ins.getInfo(code)
        let infoContent = JSON.parse(info.content)
        let data = ActivityModule.Ins.getData(code)

        if (!info || !data) {
            console.error("没有活动数据，code:", code)
        }
        // let config = info.config
        let buyDt = data.buyDt
        // let received = !!data.giftDt

        // let serverTime = TimerManager.Ins.getServerTime()
        // // let remainingDay = 0
        // if (buyDt + config[1] * 86400 - serverTime > 0)
        //     remainingDay = Math.floor((buyDt + config[1] * 86400 - serverTime) / 86400)

        // if (remainingDay <= 0) {
        //     //未激活
        //     this.purchaseMonthCard(this._curCode, info.config[0])
        // } else {
        //     //激活
        //     if (!received) {
        //         //未领取
        //         ActivityModule.Ins.getCommonReward({ code: this._curCode });
        //     } else {
        //         //已领取
        //         PopMgr.Ins.show("已领取")
        //     }
        // }


        if (data.buyDt && this.checkCardHasPass(infoContent[1], buyDt)) {
            //买了
            if (data.giftDt) {
                PopMgr.Ins.show(i18n("已领取"))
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
            let Reward = {
                [EActivityType_Activity_Enum.WholeLifeCard]: 1,
                [EActivityType_Activity_Enum.MonthCard]: 2,
                [EActivityType_Activity_Enum.MonthCard1009]: 2,
                [EActivityType_Activity_Enum.WholeLifeCard1092]: 4
            }
            let arr = JSON.parse(infoContent)[Reward[code]]

            let ext = {
                activityType: String(code),
                code: code,
                productName: info.productName,
                reward: arr
            }
            //{ activityType: String(code), code: code }

            RechargeMgr.Ins.purchase(monthCard, 2, String(code), JSON.stringify(ext), ext)
        } else {
            PopMgr.Ins.show(i18n("尚未获取信息，请稍后再试"))
        }
    }


}

