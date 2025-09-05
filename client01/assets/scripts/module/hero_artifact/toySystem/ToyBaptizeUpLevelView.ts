
import { ListView } from "../../../component/ui/list/ListView";
import { HeroArtifactBaptizeLO } from "../../../config/HeroArtifactBaptizeLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroArtifactProxy } from "../../../proxy/proxy/HeroArtifactProxy";
import { InsprieSuccessViewItemData } from "../../Tournament/items/InsprieSuccessViewItem";
import { BagModule } from "../../bag/BagModule";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IResourseBarData, ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { RESOURCE_BAR_WAY_CONFIG } from "../../common/component/ResourceBarConfig";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { HeroArtifactEventType } from "../types/HeroArtifactEventType";
import { ToyBaptizeUpLevelSuccessView, ToyBaptizeUpLevelSuccessViewData } from "../view/ToyBaptizeUpLevelSuccessView";
import { ToyBaptizeUpLevelItemComp, ToyBaptizeUpLevelItemCompData } from "./ToyBaptizeUpLevelItemComp";



enum proxyType {
    upLevel,
    // upSection,
}

@RefClass
export class ToyBaptizeUpLevelView extends BaseView {
    private _attrList: ListView;
    private _baptizeBtn: CommonButtonComponent;
    private _costBar: ResourceBarComponent;
    private _resourceBar: ResourceBarComponent;
    private _helpBtn: GameButton;


    private _curProxy: proxyType = proxyType.upLevel;

    private _toy: HeroArtifact_GameDef_S2C = undefined;

    private _curChooseIndex: number = -1;
    private _isMax: boolean = false;
    public constructor() {
        super()
        this.skinName = 'toyMain/prefabs/view/toyBaptizeUpLevel';
    }
    public init(root: cc.Node) {
        super.init(root)
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(ToyBaptizeUpLevelItemComp);
        this._baptizeBtn = this.ResBase.getComponent("baptizeBtn", CommonButtonComponent);
        this._costBar = this.ResBase.getComponent("costBar", ResourceBarComponent);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", GameButton);

    }

    public updateView(args: { uuid: string }): void {
        if (!args) return;
        this._toy = HeroArtifactModule.Ins.getArtifact(args.uuid);
        if (!this._toy) return;
        let list: ToyBaptizeUpLevelItemCompData[] = [];
        this._curChooseIndex = -1;
        this._isMax = false;
        for (let i = 0; i < 5; i++) {
            let info = this._toy?.baptizeAttr?.getValue(i + 1);
            let c: ToyBaptizeUpLevelItemCompData = {
                isCheck: false,
                attrData: info,
                click: this._clickFun.bind(this),
                index: i,
                playEff: false
            }
            list.push(c);
        }
        this._attrList.dataProvider = list;
        this._costBar.node.active = false;
        this._updateCostTop();
        this._baptizeBtn.string = '精炼';


    }
    private _clickFun(info: ToyBaptizeUpLevelItemCompData) {

        if (info.index == this._curChooseIndex) {
            let data = this._attrList.dataProvider[info.index];
            data.isCheck = false;
            this._attrList.updateOneItem(info.index, data);
            this._curChooseIndex = -1;

            this._costBar.node.active = false;
        }
        else {
            let pre = this._attrList.dataProvider[this._curChooseIndex];
            if (pre) {
                pre.isCheck = false;
                this._attrList.updateOneItem(this._curChooseIndex, pre);
            }
            this._curChooseIndex = info.index;
            let cur: ToyBaptizeUpLevelItemCompData = this._attrList.dataProvider[this._curChooseIndex];
            cur.isCheck = true;
            this._attrList.updateOneItem(this._curChooseIndex, cur);

            this._updateBtn();
        }

    }

    private _updateBtn() {
        //判断是升阶级，还是升级，消耗不一样,或者满级？
        let cur: ToyBaptizeUpLevelItemCompData = this._attrList.dataProvider[this._curChooseIndex];

        let curNum = cur.attrData.attrValue;
        let cfg = HeroArtifactBaptizeLO.get(cur.attrData.attrCode);
        let range: [weight: number, range: [number, number]][] = JSON.parse(cfg.attrRange);
        let maxAttrValue = 0;
        range.forEach((info) => {
            if (info[1][1] > maxAttrValue) maxAttrValue = info[1][1];
        })
        let cost: IResourseBarData = {
            data: []
        };
        this._isMax = false;

        let useCostC = undefined
        if (cfg.attrQuality == 6) {
            // if (curNum == maxAttrValue) {
            //     this._baptizeBtn.string = '升阶';
            //     useCostC = JSON.parse(cfg.specialCost);
            //     this._curProxy = proxyType.upSection;
            // }
            // else {

            // }
            useCostC = JSON.parse(cfg.redCost);
            this._curProxy = proxyType.upLevel;
        }
        else if (cfg.attrQuality == 7) {
            // this._baptizeBtn.string = '精炼';
            this._curProxy = proxyType.upLevel;
            if (curNum == maxAttrValue) {
                this._isMax = true;
            }
            else {
                useCostC = JSON.parse(cfg.redCost);
            }
        }

        if (useCostC && useCostC.length > 0) {
            useCostC.forEach((value) => {
                cost.data.push([value[0], value[1], false, value[2]]);
            })
        }
        if (cost && cost.data.length > 0) {
            this._costBar.node.active = true;
            this._costBar.setData(cost);
        }
        else {
            this._costBar.node.active = false;
        }
    }

    private _dataUpd() {
        this._toy = HeroArtifactModule.Ins.getArtifact(this._toy.uuid);
        let oldData: ToyBaptizeUpLevelItemCompData = this._attrList.dataProvider[this._curChooseIndex];
        // let pre = HeroArtifactBaptizeLO.get(oldData.attrData.attrCode);
        oldData.attrData = this._toy.baptizeAttr.getValue(this._curChooseIndex + 1);
        // let newQ = HeroArtifactBaptizeLO.get(oldData.attrData.attrCode);
        // if (pre.attrQuality == 6 && newQ.attrQuality == 7) {
        //     let param: ToyBaptizeUpLevelSuccessViewData = {
        //         toy: this._toy.code,
        //         data: []
        //     }

        //     let leftAttr = 0;
        //     let range: [weight: number, range: [number, number]][] = JSON.parse(pre.attrRange);
        //     range.forEach((info) => {
        //         if (info[1][1] > leftAttr) leftAttr = info[1][1];
        //     })


        //     let rangeA: [weight: number, range: [number, number]][] = JSON.parse(newQ.attrRange);
        //     let maxAttrValue = 0;
        //     rangeA.forEach((info) => {
        //         if (info[1][1] > maxAttrValue) maxAttrValue = info[1][1];
        //     })


        //     let ccc: InsprieSuccessViewItemData = {
        //         name: `${GeneralConfig.getAttrName(newQ.attrType)}上限`,
        //         leftAttr: GeneralConfig.getAttrValue(pre.attrType, leftAttr),
        //         leftAttrSuffix: '%',
        //         rightAttr: GeneralConfig.getAttrValue(newQ.attrType, maxAttrValue),
        //         rightAttrSuffix: '%'
        //     }
        //     param.data.push(ccc);
        //     UIMgr.Ins.open(ToyBaptizeUpLevelSuccessView, UILayerType.View, param)
        // }
        oldData.playEff = true;
        this._attrList.updateOneItem(this._curChooseIndex, oldData);
        this._updateBtn();

    }

    private _updateCostTop() {
        let cost: IResourseBarData = {
            data: []
        };
        let costList = [];
        let store = HeroArtifactBaptizeLO.store;
        for (let i = 0; i < store.length; i++) {
            let one = store.getValueByIndex(i);
            if (one.attrQuality >= 6) {
                let redCost: number[][] = JSON.parse(one.redCost);
                if (redCost && redCost.length > 0) {
                    redCost.forEach((ccc) => {
                        if (!costList.includes(ccc[1])) {
                            costList.push(ccc[1]);
                            cost.data.push([ccc[0], ccc[1], false]);
                        }
                    })
                }
                // let spCost: number[][] = JSON.parse(one.specialCost);
                // if (spCost && spCost.length > 0) {
                //     spCost.forEach((ccc) => {
                //         if (!costList.includes(ccc[1])) {
                //             costList.push(ccc[1]);
                //             cost.data.push([ccc[0], ccc[1], false]);
                //         }
                //     })
                // }
            }
        }
        this._addResBarConfig(cost);
        this._resourceBar.setData(cost);
    }

    private _addResBarConfig(data: IResourseBarData) {
        //只注册道具
        if (data.data && data.data.length > 0) {
            data.data.forEach((value) => {
                let type = value[0];
                let code = value[1]
                if (type == EEntityType_Common_Enum.EEntityTypeItem) {
                    if (!RESOURCE_BAR_WAY_CONFIG[type][code]) {
                        RESOURCE_BAR_WAY_CONFIG[type][code] = {
                            addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
                                BagModule.Ins.addItemListen(code, fun, target);
                            },
                            removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
                                BagModule.Ins.removeItemListen(code, fun, target);
                            }
                        }
                    }
                }
            })
        }
    }

    protected addEvents(): void {
        this._baptizeBtn.addListener(BtnEventType.OnTouchEnd, this._upFun, this);
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyBatizeUpLevel, this._dataUpd, this);
        this._helpBtn.addListener(BtnEventType.OnTouchEnd, this._helpFun, this);
    }

    protected removeEvents(): void {
        this._baptizeBtn.removeListener(BtnEventType.OnTouchEnd, this._upFun, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyBatizeUpLevel, this._dataUpd, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this._helpFun, this);
    }

    private _helpFun() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.HeroArtifactBaptizeRefine,
            worldPos: undefined
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);

    }

    private _upFun() {

        if (!this._isHave()) {
            PopMgr.Ins.show('风物志暂无可精炼属性');
            return
        }

        if (this._curChooseIndex != -1) {
            let info: ToyBaptizeUpLevelItemCompData = this._attrList.dataProvider[this._curChooseIndex];
            // info.attrData.attrCode;
            // let list = new List();
            // list.push(info.attrData.attrCode);

            if (this._isMax) {
                PopMgr.Ins.show('已满级');
                this._curChooseIndex = -1;
                return;
            }

            if (this._curProxy == proxyType.upLevel) {
                HeroArtifactProxy.Ins.HeroArtifactBaptizeUpRequest({
                    uuid: this._toy.uuid,
                    slotId: info.index + 1
                })
            }
            // else if (this._curProxy == proxyType.upSection) {
            //     HeroArtifactProxy.Ins.HeroArtifactBaptizeAdvancedRequest({
            //         uuid: this._toy.uuid,
            //         slotId: info.index + 1

            //     })
            // }
        }
        else {
            PopMgr.Ins.show('请勾选精炼属性');
        }
    }


    private _isHave() {

        if (this._toy?.baptizeAttr && this._toy.baptizeAttr.length > 0) {
            for (let i = 0; i < 5; i++) {
                let info = this._toy?.baptizeAttr?.getValue(i + 1);
                if (info) {
                    let cfg = HeroArtifactBaptizeLO.get(info.attrCode);
                    if (cfg.attrQuality >= 6) {
                        //是不是满级
                        let range: [weight: number, range: [number, number]][] = JSON.parse(cfg.attrRange);
                        let maxAttrValue = 0;
                        range.forEach((info) => {
                            if (info[1][1] > maxAttrValue) maxAttrValue = info[1][1];
                        })
                        if (info.attrValue < maxAttrValue) {
                            return true;
                        }
                    }
                }
            }
        }

        return false;
    }
}







