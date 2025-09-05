import { ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GameMgr } from "../../../core/manager/GameMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ICommonIconWithNumData } from "../../common/component/CommonIconWithNumComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { RechargeModuleEventType } from "../../recharge/types/RechargeModuleEventType";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActView1109 extends ActivityBasePanel {

    //未购买时
    private _costList: ListView;
    private _reday: cc.Label;
    private _btn_close: GameButton;


    private _typeDescList: cc.Node;
    private _btnNode: CommonButtonComponent;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/Actview1109`
    }

    init(root: cc.Node) {
        super.init(root)
        this._costList = this.ResBase.getComponent("costList", ListView);
        this._reday = this.ResBase.getComponent("reday", cc.Label);
        this._typeDescList = this.ResBase.getNode("typeDescNode")
        this._btnNode = this.ResBase.getComponent("btnNode", CommonButtonComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);

    }

    updateView(args?: any) {
        super.updateView(args);
        let info = ActivityModule.Ins.getInfo(this.code)
        let data = ActivityModule.Ins.getData(this.code)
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

        let time = infoContent[1];
        let serverTime = TimerManager.Ins.getServerTime()
        let buyTime = this.getReallyTime(GameMgr.Ins.changeLocalTime(data.buyDt));
        let passDay = Math.floor((serverTime - buyTime) / (24 * 60 * 60))
        this._reday.string = i18n`剩余${time - passDay}天`

        if (data.giftDt) {
            this._btnNode.string = i18n('已领取')
            this._btnNode.color = BTN_COLOR.GRAY
        }
        else {
            this._btnNode.string = i18n('每日可领')
            this._btnNode.color = BTN_COLOR.BLUE
        }

    }

    //没有买
    updateUnBuy(data, infoContent) {
        let costList = []

        this._reday.string = i18n`持续${infoContent[1] || 30}天`
        // infoContent[3].forEach((value) => {
        //     let data: ICommonIconWithNumData = {
        //         typeCodeNum: value,
        //         showBackground: true
        //     }
        //     costList.push(data);
        // })

        let shopConfig = RechargeModule.Ins.getGoodInfo(infoContent[0])
        this._btnNode.string = LanguageUtils.getInstance().getPriceTextByLan(shopConfig.price)
        this._btnNode.color = BTN_COLOR.YELLOW
    }


    getItem(index: number){
        if(!this._typeDescList.children[index]){
            let newNode = cc.instantiate(this._typeDescList.children[0])
            this._typeDescList.addChild(newNode);
            return newNode;
        }else{
            return this._typeDescList.children[index];
        }
    }


    updateItem(node:cc.Node, value1: string, icon ?:IEntityData, value2 : string = ""){
        node.getChildByName("desc1").getComponent(GameLabel).string = value1;
        if(icon){
            let loader = EntityDataLoader.Ins.getDataLoader(icon);
            node.getChildByName("desc2").getComponent(GameLabel).string = loader.name;
            node.getChildByName("img_item").active = true;
            node.getChildByName("img_item").getComponent(GameSprite).source = loader.icon;
            node.getChildByName("desc3").getComponent(GameLabel).string = `x${loader.num}`;
        }else{
            node.getChildByName("img_item").active = false;
            node.getChildByName("desc2").width = 0
            node.getChildByName("desc2").getComponent(GameLabel).string = "";
            node.getChildByName("img_item").getComponent(GameSprite).source = "";
            node.getChildByName("desc3").getComponent(GameLabel).string = value2;
        }
        node.getComponent(cc.Layout).updateLayout();
    }
    

    updateDesc(infoContent) {

        let itemLen = 0;
        let reward1 = {type: infoContent[2][0][0], code: infoContent[2][0][1], num: infoContent[2][0][2]}
        this.updateItem(this.getItem(itemLen++), i18n("立即获得"), reward1, "");


        for (let i = 0; i < infoContent[3].length; i++) {
            const reward2Config = infoContent[3][i];
            let reward2 = {type: reward2Config[0], code: reward2Config[1], num: reward2Config[2]}
            this.updateItem(this.getItem(itemLen++), i18n("每日可领"), reward2, "");
        }
        this.updateItem(this.getItem(itemLen++), i18n("面具坊速度加速到"),  undefined, `${infoContent[7]/ 100}倍`);

        // this._typeDesc1.string = i18n('激活享30天特权:')
        // this._typeDesc1.node.color = (new cc.Color()).fromHEX('#ff6138')
        // this._typeDesc2.fontSize = 26
    }



    /**获取购买的时间（取整数天） */
    getReallyTime(buyDt: number) {
        let date = new Date(buyDt * 1000)
        date.setHours(0, 0, 0)
        return Math.floor(date.getTime() / 1000)
    }

    /**检查活动是否过期(过期返回false) */  //dayNum;卡的总时间  buyDt:购买成功的时间戳
    checkCardHasPass(dayNum: number, buyDt: number) {
        let time = dayNum
        //当前时间
        let serverTime = TimerManager.Ins.getServerTime()
        //买的时间
        let reallyTime = this.getReallyTime(GameMgr.Ins.changeLocalTime(buyDt));


        //已经过去的时间
        let passDay = Math.floor((serverTime - reallyTime) / (24 * 60 * 60))

        return time > passDay
    }



    addEvents(): void {
        this._btnNode.addListener(BtnEventType.OnTouchTap, this.btnTap, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.onOpeDoneHandle, this)

        RechargeModule.Ins.addListener(RechargeModuleEventType.GoodListUpdated, this.updateView, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
    }



    removeEvents(): void {
        this._btnNode.removeListener(BtnEventType.OnTouchTap, this.btnTap, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.onOpeDoneHandle, this)
        RechargeModule.Ins.removeListener(RechargeModuleEventType.GoodListUpdated, this.updateView, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    onOpeDoneHandle(args1, args2) {
        EntityDataParser.Ins.handleClientRewardAndCost(args2[1].clientReward, null, true)
        this.updateView()

    }

    btnTap() {
        let info = ActivityModule.Ins.getInfo(this.code)
        let data = ActivityModule.Ins.getData(this.code)
        let infoContent = JSON.parse(info.content)

        if (data.buyDt && this.checkCardHasPass(infoContent[1], data.buyDt)) {

            if (data.giftDt) {
                PopMgr.Ins.show(i18n('已领取'))
                return
            }

            ActivityModule.Ins.getCommonReward({ code: this.code });
        }

        else {
            this.purchaseMonthCard(this.code, info.config[0])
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

            RechargeMgr.Ins.purchase(monthCard, 2, String(code), JSON.stringify(ext), ext)
        } else {
            PopMgr.Ins.show(i18n("尚未获取信息，请稍后再试"))
        }
    }


}