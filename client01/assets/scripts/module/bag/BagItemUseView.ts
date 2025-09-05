import { BaseItem } from "../../component/ui/item/BaseItem";
import { ListView } from "../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { VipLO } from "../../config/VipLO";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { LongTouchEventType } from "../../extension/components/GameBtn/LongTouchEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import LongTouchButtonComponent from "../../extension/game/LongTouchButtonComponent";
import { UseProp_Bag_C2S } from "../../proxy/proto/BagProto";
import { EPropType_Prop_Enum } from "../../proxy/proto/PropProto";
import { BagProxy } from "../../proxy/proxy/BagProxy";
import { ItemDataLoader } from "../common/entites/loader/ItemDataLoader";
import { BagItemUseComp, BagItemUseCompData } from "./BagItemUseComp";
import { BagModule } from "./BagModule";
import { BAG_ITEM_TYPE } from "./types/BagItemType";
import { BagModuleEventType } from "./types/BagModuleEventType";
export interface BagItemUseData {
    type: BAG_ITEM_TYPE,
    itemInfo: ItemDataLoader,
    /**最大值，考虑容量 */
    maxNum?: number,
    /**自定义道具使用 */
    customUseFunc?: (num: number) => any;
}


@RefClass
export class BagItemUseView extends BasePanel {

    private _data: BagItemUseData = null
    private _ScrollView: ListView;
    private _selectIndex: number = null
    private _btn_confirm: GameButton;
    private _reduce10: GameButton;
    private _reduce1: GameButton;
    private _useNum: cc.Label;
    private _add1: GameButton;
    private _add10: GameButton;
    private _addMax: GameButton;
    private _addMin: GameButton;
    private _itemUseNum: number = 1
    private _itemAllNum: number = 1
    private _lbBtn: cc.Label;
    private _chipNode: GameSprite;
    private _bagItems: BagItemUseComp;
    private _lbNode: cc.Label;
    private _itemGetNeedNum: number = 1
    private _gp_oper: cc.Node;
    private _isOptionalBox = false

    m10LongTouch: LongTouchButtonComponent = undefined;
    m1LongTouch: LongTouchButtonComponent = undefined;
    a1LongTouch: LongTouchButtonComponent = undefined;
    a10LongTouch: LongTouchButtonComponent = undefined;

    protected init(root: cc.Node): void {
        super.init(root)
        this._ScrollView = this.ResBase.getComponent("ScrollView", ListView);
        this._btn_confirm = this.ResBase.getComponent("btn_confirm", GameButton);
        this._reduce10 = this.ResBase.getComponent("reduce10", GameButton);
        this._reduce1 = this.ResBase.getComponent("reduce1", GameButton);
        this._useNum = this.ResBase.getComponent("useNum", cc.Label);
        this._add1 = this.ResBase.getComponent("add1", GameButton);
        this._add10 = this.ResBase.getComponent("add10", GameButton);
        this._addMax = this.ResBase.getComponent("addMax", GameButton);
        this._addMin = this.ResBase.getComponent("addMin", GameButton);
        this._lbBtn = this.ResBase.getComponent("lbBtn", cc.Label);
        this._chipNode = this.ResBase.getComponent("chipNode", GameSprite);
        this._bagItems = this.ResBase.getComponent("bagItems", BagItemUseComp);
        this._lbNode = this.ResBase.getComponent("lbNode", cc.Label);
        this._gp_oper = this.ResBase.getNode("gp_oper");

        this.m10LongTouch = this._reduce10.getComponent(LongTouchButtonComponent);
        this.m1LongTouch = this._reduce1.getComponent(LongTouchButtonComponent);
        this.a1LongTouch = this._add1.getComponent(LongTouchButtonComponent);
        this.a10LongTouch = this._add10.getComponent(LongTouchButtonComponent);
    }




    public constructor() {
        super();
        this.skinName = `bag/prefabs/view/bagItemUseView`
    }


    public initRunData(args?: BagItemUseData): void {
        this._selectIndex = null;
        this._itemUseNum = 1
        this._itemAllNum = null
        this._itemGetNeedNum = 1
        this._data = args

        //默认消耗一个
        this._itemGetNeedNum = args.itemInfo.effectData.compoundNum ? args.itemInfo.effectData.compoundNum : 1
        //总共可以获得这个道具的总数量
        this._itemAllNum = Math.floor(args.itemInfo.hasNum / this._itemGetNeedNum)
        if (this._data.maxNum != undefined) {
            this._itemAllNum = this._data.maxNum
        }
        //道具不足以获得一个就不显示加减按钮
        // this._gp_oper.active = this._itemAllNum > 1 ? true : false
        this._gp_oper.active = true

        if (this._itemAllNum > 1) {
            this._gp_oper.active = true
        }

        if (this._data.maxNum == undefined && this._itemAllNum <= 1) {
            this._gp_oper.active = false
        }



        this._useNum.string = String(this._itemUseNum)

        let useType = this._data.itemInfo.config.useType

        if (useType == 2) {
            this.updateChipItem()
        }
        else if (useType == 1) {
            this.updateGiftBagItem()
        }
    }

    //碎片
    updateChipItem() {
        this._isOptionalBox = false
        this._lbBtn.string = i18n('合 成');
        let info = this._data.itemInfo
        let pool = info.effectData.pool;
        let ret = []
        for (let i = 0; i < pool.length; i++) {
            ret.push({
                type: pool[i][0],
                code: pool[i][1],
                num: pool[i][2],
                isSelect: false,
                color: info.config.color,
                index: i,
                isShowToggle: this._isOptionalBox
            })
        }

        //碎片不能自选
        if (ret.length > 1) {
            this._ScrollView.node.active = true
            this._chipNode.node.active = false
            this._ScrollView.dataProvider = ret
            this.root.height = 920
            this.root.width = 700
        }
        else {
            this._ScrollView.node.active = false
            this._chipNode.node.active = true
            this.root.height = 520
            this.root.width = 580
            let data = ret[0];
            this._bagItems.data = data
            this._lbNode.string = info.config.desc
        }
    }
    //道具礼包
    updateGiftBagItem() {
        //区分自选礼包和不能自选的礼包
        this._lbBtn.string = i18n('使 用');
        let info = this._data.itemInfo;
        let effect = info.effectData;
        //自选宝箱而且长度大于1
        this._isOptionalBox = (info.config.type == EPropType_Prop_Enum.EPropTypeSelectBox && effect.length > 1) ? true : false;
        let ret = []
        for (let i = 0; i < effect.length; i++) {
            ret.push({
                type: effect[i][0],
                code: effect[i][1],
                num: effect[i][2],
                isSelect: false,
                color: info.config.color,
                index: i,
                isShowToggle: this._isOptionalBox
            })
        }

        if (ret.length > 1) {
            this._ScrollView.node.active = true
            this._chipNode.node.active = false
            this._ScrollView.dataProvider = ret
            this.root.height = 920
            this.root.width = 700
        }
        else {
            this._ScrollView.node.active = false
            this._chipNode.node.active = true
            this.root.height = 520
            this.root.width = 580
            let data = ret[0];
            this._bagItems.data = data
            this._lbNode.string = info.config.desc
        }

    }
    //保证勾选的只有一个
    updateDataList(args1, args2) {
        //数据改变就行，更新由那边去更新
        let info = args2[0];
        let index = info.index;
        let isSelect = info.isSelect
        let dataList = this._ScrollView.dataProvider;
        let data = dataList[index]
        data.isSelect = isSelect


        if (isSelect && (this._selectIndex == 0 || this._selectIndex) && this._selectIndex != index) {
            //检查之前的把它取消掉
            let data1 = dataList[this._selectIndex];
            data1.isSelect = false;
            // this._ScrollView.updateItem(this._selectIndex, data1)
            //this._ScrollView.
        }

        if (isSelect && this._selectIndex != index) {
            this._selectIndex = index

        }




    }

    protected addEvents(): void {
        BagModule.Ins.addListener(BagModuleEventType.BagItemUseCheck, this.updateDataList, this)
        this._btn_confirm.addListener(BtnEventType.OnTouchTap, this.onBtnTap, this)
        this._reduce1.addListener(BtnEventType.OnTouchTap, this.reduce1, this)
        this._reduce10.addListener(BtnEventType.OnTouchTap, this.reduce10, this)
        this._add1.addListener(BtnEventType.OnTouchTap, this.add1, this)
        this._add10.addListener(BtnEventType.OnTouchTap, this.add10, this)
        this._addMax.addListener(BtnEventType.OnTouchTap, this.addMax, this)
        this._addMin.addListener(BtnEventType.OnTouchTap, this.addMin, this)

        BagModule.Ins.addListener(BagModuleEventType.UseBagItem, this.bagItemUseCallBack, this)
        BagModule.Ins.addListener(BagModuleEventType.CompoundBagItem, this.bagItemUseCallBack, this)

        this.m10LongTouch.addListener(LongTouchEventType.OnTouching, this.reduce10, this);
        this.m1LongTouch.addListener(LongTouchEventType.OnTouching, this.reduce1, this);
        this.a1LongTouch.addListener(LongTouchEventType.OnTouching, this.add1, this);
        this.a10LongTouch.addListener(LongTouchEventType.OnTouching, this.add10, this);
    }

    protected removeEvents(): void {
        BagModule.Ins.removeListener(BagModuleEventType.BagItemUseCheck, this.updateDataList, this)
        this._btn_confirm.removeListener(BtnEventType.OnTouchTap, this.onBtnTap, this)
        this._reduce1.removeListener(BtnEventType.OnTouchTap, this.reduce1, this)
        this._reduce10.removeListener(BtnEventType.OnTouchTap, this.reduce10, this)
        this._add1.removeListener(BtnEventType.OnTouchTap, this.add1, this)
        this._add10.removeListener(BtnEventType.OnTouchTap, this.add10, this)
        this._addMax.removeListener(BtnEventType.OnTouchTap, this.addMax, this)
        this._addMin.removeListener(BtnEventType.OnTouchTap, this.addMin, this)

        BagModule.Ins.removeListener(BagModuleEventType.UseBagItem, this.bagItemUseCallBack, this)
        BagModule.Ins.removeListener(BagModuleEventType.CompoundBagItem, this.bagItemUseCallBack, this)

        this.m10LongTouch.removeListener(LongTouchEventType.OnTouching, this.reduce10, this);
        this.m1LongTouch.removeListener(LongTouchEventType.OnTouching, this.reduce1, this);
        this.a1LongTouch.removeListener(LongTouchEventType.OnTouching, this.add1, this);
        this.a10LongTouch.removeListener(LongTouchEventType.OnTouching, this.add10, this);
    }


    bagItemUseCallBack() {
        super.close();
    }


    onBtnTap() {
        let info = this._data.itemInfo
        let type = this._data.type
        let num = this._itemUseNum
        let code = info.code;
        let effect = info.effectData;

        let useType = info.config.useType
        if (this._data.maxNum != undefined && num > this._data.maxNum) {
            PopMgr.Ins.show(i18n('已达到武器背包上限'))
            return
        }

        if (useType == 1) {
            //道具是使用
            if (info.config.type == EPropType_Prop_Enum.EPropTypeSelectBox && effect.length > 1) {
                //自选
                let dataList = this._ScrollView.dataProvider;
                let find = null
                dataList.forEach((value, index) => {
                    if (find) return
                    if (value.isSelect) find = value
                })
                if (find && find.index == this._selectIndex) {
                    let id = find.code;
                    BagProxy.Ins.UsePropRequest({ code: code, num: num, id: id }, []);
                }
                else {
                    PopMgr.Ins.show(i18n('请选择道具再使用'))

                }
            }
            else if (effect.length == 1 || info.config.type == EPropType_Prop_Enum.EPropTypeRandomBox) {
                //不能自选
                BagProxy.Ins.UsePropRequest({ code: code, num: num }, []);
            }

        }
        else if (useType == 2) {
            //碎片是合成
            //碎片不能自选
            BagProxy.Ins.CompoundRequest({ code: code, num: num }, []);
        }


    }




    reduce1() {
        if (this._itemUseNum <= 1) {
            PopMgr.Ins.show(i18n('不能再少了'))
            return
        }
        this._itemUseNum--;
        this.changeUseLabel();

    }

    reduce10() {
        if (this._itemUseNum <= 1) {
            PopMgr.Ins.show(i18n('不能再少了'))
            return
        }
        this._itemUseNum -= 10;

        if (this._itemUseNum <= 1) {
            this._itemUseNum = 1
        }
        this.changeUseLabel();

    }

    add1() {
        if (this._itemUseNum >= this._itemAllNum) {
            if (this._data.maxNum == undefined) {
                PopMgr.Ins.show(i18n('已达到最大值'))
            }
            else {
                PopMgr.Ins.show(i18n('已达到武器背包上限'))
            }
            return
        }
        this._itemUseNum++;
        if (this._itemUseNum >= this._itemAllNum) {
            this._itemUseNum = this._itemAllNum
        }
        this.changeUseLabel();

    }
    add10() {
        if (this._itemUseNum >= this._itemAllNum) {
            if (this._data.maxNum == undefined) {
                PopMgr.Ins.show(i18n('已达到最大值'))
            }
            else {
                PopMgr.Ins.show(i18n('已达到武器背包上限'))
            }
            return
        }
        this._itemUseNum += 10;
        if (this._itemUseNum >= this._itemAllNum) {
            this._itemUseNum = this._itemAllNum
        }
        this.changeUseLabel();

    }

    addMax() {
        if (this._itemUseNum >= this._itemAllNum) {
            if (this._data.maxNum == undefined) {
                PopMgr.Ins.show(i18n('已达到最大值'))
            }
            else {
                PopMgr.Ins.show(i18n('已达到武器背包上线'))
            }
            return
        }
        this._itemUseNum = this._itemAllNum;
        this.changeUseLabel();
    }
    addMin() {
        if (this._itemUseNum <= 1) {
            if (this._data.maxNum == undefined) {
                PopMgr.Ins.show(i18n('已达到最小值'))
            }
            else {
                PopMgr.Ins.show(i18n('已达到武器背包下线'))
            }
            return
        }
        this._itemUseNum = 1;
        this.changeUseLabel();
    }
    changeUseLabel() {
        this._useNum.string = String(this._itemUseNum)
    }
}

    // updateBoxItem() {
    //     let info = this._data.itemInfo
    //     let effect = JSON.parse(info.config.effect);
    //     if (info.config.useType == 1) {
    //         this._lbBtn.string = '使用'
    //     }
    //     else if (info.config.useType == 2) {
    //         this._lbBtn.string = '合成'
    //     }
    //     let ret = []
    //     for (let i = 0; i < effect.length; i++) {
    //         ret.push({
    //             type: effect[i][0],
    //             code: effect[i][1],
    //             num: effect[i][2],
    //             isSelect: false,
    //             color: info.config.color,
    //             index: i,
    //             isShowToggle: true
    //         })
    //     }

    //     //isShowToggle只要长度大于1都可以选择
    //     if (ret.length == 1) {
    //         this._ScrollView.node.active = false
    //         this._chipNode.node.active = true
    //         this.root.height = 800
    //         let data = ret[0];
    //         data.isShowToggle = false
    //         this._bagItems.data = data
    //         this._lbNode.string = info.config.desc

    //     }
    //     else if (ret.length >= 2) {
    //         this._ScrollView.node.active = true
    //         this._chipNode.node.active = false
    //         this._ScrollView.dataProvider = ret
    //         this.root.height = 1100

    //     }





    // }


    // onBtnConfirmTap() {
    //     //
    //     let info = this._data.itemInfo
    //     let useType = info.config.useType
    //     let effect = JSON.parse(info.config.effect);

    //     if (effect.length >= 2) {
    //         let dataList = this._ScrollView.dataProvider;
    //         let find = null
    //         dataList.forEach((value, index) => {
    //             if (find) return
    //             if (value.isSelect) find = value
    //         })

    //         if (find && find.index == this._selectIndex) {
    //             let code = this._data.itemInfo.code;
    //             let num = this._itemUseNum
    //             let id = find.code;
    //             if (useType == 1) {
    //                 BagProxy.Ins.UsePropRequest({ code: code, num: num, id: id }, []);
    //             }
    //             else if (useType == 2) {
    //                 BagProxy.Ins.CompoundRequest({ code: code, num: num }, []);
    //             }
    //             // this.close();
    //         }
    //         else {
    //             PopMgr.Ins.show('请选择道具再使用')
    //         }


    //     }
    //     else if (effect.length == 1) {
    //         let data = this._bagItems.data
    //         if (useType == 1) {
    //             BagProxy.Ins.UsePropRequest({ code: data.code, num: this._itemUseNum }, []);

    //         }
    //         else if (useType == 2) {
    //             //合成
    //             BagProxy.Ins.CompoundRequest({ code: data.code, num: this._itemUseNum }, []);

    //         }



    //     }





    // }