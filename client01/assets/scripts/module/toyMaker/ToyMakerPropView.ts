import { BaseItem } from "../../component/ui/item/BaseItem";
import { ConstLO } from "../../config/ConstLO";
import { ShopLO } from "../../config/ShopLO";
import { ToyMakerEntryLO } from "../../config/ToyMakerEntryLO";
import { BaseItemType } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { RichTextUtils } from "../../core/utils/RichTextUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameRichText } from "../../extension/game/GameRichText";
import { GameSprite } from "../../extension/game/GameSprite";
import { ShopType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { ToyMakerProxy } from "../../proxy/proxy/ToyMakerProxy";
import { CommonModule } from "../common/CommonModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { ShopModule } from "../shop/ShopModule";
import { ShopModuleEventType } from "../shop/types/ShopModuleEventType";
import { ToyMakerModule } from "./ToyMakerModule";
import { ToyMakerEventType } from "./types/ToyMakerEventType";



export interface ToyMakerPropViewData {
    /**1代表抓取，2代表兑换 */
    type: number,
    /**1代表低级抓取，2代表高级抓取 */
    toyMakerType: number
}


@RefClass
export class ToyMakerPropView extends BasePanel {

    private _m1: GameButton;
    private _a1: GameButton;
    private _m10: GameButton;
    private _a10: GameButton;
    private _ediLabel: cc.Label;
    //private _EditBox: cc.EditBox;
    private _viewTitle: cc.Label;
    private _costTips: cc.Label;
    private _toyMakerTips: GameRichText;
    private _base_item: BaseItem;
    private _cancelBtn: GameButton;
    private _confirmBtn: GameButton;
    private _viewBg: GameSprite;
    private _btn_close: GameButton;
    private _ediBg: GameSprite;
    //道具数量
    private standardNum: number = 1
    private _hasNum: number = 0

    private _id: number = null
    private _grid: number = null
    private _costIcon: string = null
    private _num = null
    private _data: ToyMakerPropViewData = null
    protected init(root: cc.Node): void {
        super.init(root)
        this._viewTitle = this.ResBase.getComponent("viewTitle", cc.Label);
        this._costTips = this.ResBase.getComponent("costTips", cc.Label);
        this._toyMakerTips = this.ResBase.getComponent("toyMakerTips", GameRichText);
        this._base_item = this.ResBase.getComponent("base_item", BaseItem);
        this._m1 = this.ResBase.getComponent("m1", GameButton);
        this._a1 = this.ResBase.getComponent("a1", GameButton);
        //this._EditBox = this.ResBase.getComponent("EditBox", cc.EditBox);
        this._cancelBtn = this.ResBase.getComponent("cancelBtn", GameButton);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", GameButton);
        this._viewBg = this.ResBase.getComponent("viewBg", GameSprite);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this._ediLabel = this.ResBase.getComponent("ediLabel", cc.Label);
        this._ediBg = this.ResBase.getComponent("ediBg", GameSprite);
        this._m10 = this.ResBase.getComponent("m10", GameButton);
        this._a10 = this.ResBase.getComponent("a10", GameButton);

    }

    constructor() {
        super()
        this.skinName = 'toyMaker/prefabs/view/toyMakerPropView'
    }

    public initRunData(args?: ToyMakerPropViewData): void {

        // let config = ToyMakerEntryLO.get(1);
        // let costInfo = config.itemCosts.entites[0]
        // let hasNum = costInfo.hasNum;


        // this.standardNum = 1
        //接收数据
        this._data = args
        //隐藏和显示标题
        this._costTips.node.opacity = args.type == 1 ? 255 : 0
        this._toyMakerTips.node.opacity = args.type == 1 ? 0 : 255
        let config = ToyMakerEntryLO.get(args.toyMakerType)
        let infoCo = config.itemCosts.entites[0]
        this._hasNum = infoCo.hasNum;
        this.standardNum = this._hasNum > 10 ? 10 : this._hasNum
        if (args.type == 1) {
            //抓取
            this._viewTitle.string = args.toyMakerType == 1 ? i18n('普通鉴定') : i18n('高级鉴定')
            this._costTips.string = args.toyMakerType == 1 ? i18n('确定消耗初级鉴定玉，鉴定风物志吗？') : i18n('确定消耗高级鉴定玉，鉴定风物志吗？')
            let color = args.toyMakerType == 1 ? 'f1f1f1' : 'f1f1f1'
            this._costTips.node.color = (new cc.Color()).fromHEX(color)
            this.updateAllLabelNum()
        }
        else if (args.type == 2) {
            ShopModule.Ins.getShopInfo(ShopType_Shop_Enum.ShopTypeToyGash)
            //兑换
            // this._viewTitle.string = '兑换'
            this._viewTitle.string = args.toyMakerType == 1 ? i18n('普通兑换') : i18n('高级兑换')

        }
        //显示的道具
        let costInfo = config.itemCosts.entites[0]
        this._base_item.data = costInfo.entity

        //高级和低级不同
        // this._viewBg.source = args.toyMakerType == 1 ? 'ui/toyMaker/wj_img_ptzqdi' : 'ui/toyMaker/wj_img_gjzqdi';

        // this._ediBg.source = args.toyMakerType == 1 ? 'ui/toyMaker/wj_img_zongdi' : 'ui/toyMaker/wj_img_zidi';

        if (args.toyMakerType == 1) {
            this._viewBg.source = 'toyMaker/ui/bg/wj_img_ptzqdi'
            this._ediBg.source = 'toyMaker/ui/mainUI/wj_img_zongdi'
        }
        else if (args.toyMakerType == 2) {
            this._viewBg.source = 'toyMaker/ui/bg/wj_img_gjzqdi'
            this._ediBg.source = 'toyMaker/ui/mainUI/wj_img_zidi'
        }

    }


    shopCallBack() {

        //这里会返回2个道具
        let buyData = ShopModule.Ins.curShopGoodsBuyCount;
        //找id
        let id = null
        let config = ConstLO.get('ToyGashShopCode');
        if (config) {
            let constValue = JSON.parse(config.constValue);
            constValue.forEach((value, index) => {
                if (id) return
                if (value[0] == this._data.toyMakerType) id = value[1]
            })
        }
        //读id
        let buyInfo = null
        buyData.forEach((value, index) => {
            if (buyInfo) return
            if (value.id == id) buyInfo = value
        })


        this._id = buyInfo.id;
        this._grid = buyInfo.grid
        let shop = ShopLO.get(this._id);
        let cost = shop.costs.entites[0].entity;
        this._num = cost.num

        let loader = EntityDataLoader.Ins.getDataLoader({ type: cost.type, code: cost.code })
        this._costIcon = loader.getItemRenderData(BaseItemType.Normal).icon
        this.updateAllLabelNum()
    }


    protected addEvents(): void {

        this._a1.addListener(BtnEventType.OnTouchTap, this.onTapa1, this);
        this._m1.addListener(BtnEventType.OnTouchTap, this.onTapm1, this);


        this._a10.addListener(BtnEventType.OnTouchTap, this.onTapa10, this);
        this._m10.addListener(BtnEventType.OnTouchTap, this.onTapm10, this);

        //this._EditBox.node.on('editing-did-ended', this.editBoxTap, this)
        ShopModule.Ins.addListener(ShopModuleEventType.SHOP_INFO_UPDATE, this.shopCallBack, this)
        this._cancelBtn.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this.onTapConfirm, this)

        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this.close, this);

        ToyMakerModule.Ins.addListener(ToyMakerEventType.toyMaker, this.close, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)

    }


    protected removeEvents(): void {
        this._a1.removeListener(BtnEventType.OnTouchTap, this.onTapa1, this);
        this._m1.removeListener(BtnEventType.OnTouchTap, this.onTapm1, this);

        this._a10.removeListener(BtnEventType.OnTouchTap, this.onTapa10, this);
        this._m10.removeListener(BtnEventType.OnTouchTap, this.onTapm10, this);
        //this._EditBox.node.off('editing-did-ended', this.editBoxTap, this)
        ShopModule.Ins.removeListener(ShopModuleEventType.SHOP_INFO_UPDATE, this.shopCallBack, this)
        this._cancelBtn.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this.onTapConfirm, this)
        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this.close, this);
        ToyMakerModule.Ins.removeListener(ToyMakerEventType.toyMaker, this.close, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)

    }


    onTapConfirm() {
        if (this._data.type == 2) {
            //买东西
            ShopModule.Ins.buy(ShopType_Shop_Enum.ShopTypeToyGash, this._id, this.standardNum, this._grid)
        }
        else if (this._data.type == 1) {
            this.close()
            ToyMakerProxy.Ins.MakeRequest({ entryCode: this._data.toyMakerType, times: this.standardNum }, [])
        }
    }

    onTapa10() {
        if (this.standardNum >= 10) {
            PopMgr.Ins.show(i18n('每轮最大进行10次鉴定'));
            return
        }
        if (this.standardNum >= this._hasNum) {
            PopMgr.Ins.show(i18n('道具不足'));
            return
        }

        if (this._hasNum < 10) {
            // PopMgr.Ins.show('道具不足');
            this.standardNum = this._hasNum
            this.updateAllLabelNum()
            return
        }

        this.standardNum = 10
        this.updateAllLabelNum()

    }

    onTapm10() {
        if (this.standardNum <= 1) {
            PopMgr.Ins.show(i18n('不能再少了'));
            return
        }
        this.standardNum = 1
        this.updateAllLabelNum()


    }


    onTapm1() {
        if (this.standardNum <= 1) {
            PopMgr.Ins.show(i18n('不能再少了'));
            return
        }

        this.standardNum--;
        this.updateAllLabelNum()
    }

    onTapa1() {
        if (this.standardNum >= 10) {
            PopMgr.Ins.show(i18n('每轮最大进行10次鉴定'));
            return
        }
        if (this.standardNum >= this._hasNum) {
            PopMgr.Ins.show(i18n('道具不足'));
            return
        }
        this.standardNum++
        this.updateAllLabelNum()
    }


    updateAllLabelNum() {
        //this._EditBox.string = String(this.standardNum)
        this._ediLabel.string = String(this.standardNum)
        if (this._data.type == 2) {
            //兑换
            let costType = this._data.toyMakerType == 1 ? i18n('初级鉴定玉') : i18n('高级坚定玉')
            let a: string = i18n('确认消耗');
            let b: string = RichTextUtils.getImage(this._costIcon, "center", 30, 30);
            let num: string = 'x' + (this.standardNum * this._num);
            let c: string = i18n`,进行兑换${costType}吗`
            let text = a.concat(b, num, c);
            this._toyMakerTips.string = text
        }

    }


    // editBoxTap(event) {
    //     // let string = Number(event.string)
    //     if (Number(event.string)) {
    //         let a = Number(event.string)
    //         if (a <= 0) {
    //             PopMgr.Ins.show('不能再少了');
    //             this._EditBox.string = String(this.standardNum);
    //             return
    //         }
    //         if (this._data.type == 1 && a > 10) {
    //             PopMgr.Ins.show('最大为10')
    //             this.standardNum = 10
    //         }
    //         else {
    //             this.standardNum = Number(event.string)

    //         }
    //         this.updateAllLabelNum();
    //     }
    //     else {
    //         PopMgr.Ins.show('格式错误');
    //         this._EditBox.string = String(this.standardNum);
    //     }
    // }
}