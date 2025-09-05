import { BaseItem } from "../../component/ui/item/BaseItem"
import { ListView } from "../../component/ui/list/ListView"
import { COLOR_2_FONT_COLOR } from "../../core/constant/ClientEnum"
import { GeneralConfig } from "../../core/constant/GeneralConfig"
import { UIMgr } from "../../core/manager/UIMgr"
import { PopMgr } from "../../core/popMessage/PopMgr"
import { BaseView } from "../../core/view/compoment/BaseView"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType"
import { GameLabel } from "../../extension/game/GameLabel"
import { UILayerType } from "../../extension/view/types/UILayerType"
import { vehicleUpStarLv_Vehicle_C2S } from "../../proxy/proto/VehicleProto"
import { VehicleProxy } from "../../proxy/proxy/VehicleProxy"
import { BagModule } from "../bag/BagModule"
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent"
import { EntityDataLoader } from "../common/entites/EntityDataLoader"
import { IEntityData } from "../common/entites/base/IEntityData"
import { HorseModule } from "./HorseModule"
import { HorseUpStarAutoExchangeView, HorseUpStarAutoExchangeViewData } from "./HorseUpStarAutoExchangeView"
import { HorseEventType, HorseItemCompData, HorseStatus } from "./comp/HorseEventType"
import { HorseSkillItemComp, HorseSkillItemCompData } from "./comp/HorseSkillItemComp"
import { HorseUpStarAttrItemComp, HorseUpStarAttrItemCompData } from "./comp/HorseUpStarAttrItemComp"


export interface HorseUpStarSubViewData {
    horseData: HorseItemCompData
}

@RefClass
export class HorseUpStarSubView extends BaseView {
    private _upStarBtn: ColorCostBtnComponent;

    private _maxStarNode: cc.Node;
    private _unMaxStarNode: cc.Node;
    private _upStarBgAttr: cc.Node;



    private _attrList: ListView;

    private _costItemName: GameLabel;
    private _actSkillLb: GameLabel;
    private _heroSkillMax: ListView;
    private _attrListMax: ListView;
    private _horseSkillItem1: HorseSkillItemComp;
    private _horseSkillItem2: HorseSkillItemComp;
    private _costItemBar: cc.ProgressBar;
    private _costItemNum: GameLabel;
    private _costItem: BaseItem;
    private _viewData: HorseUpStarSubViewData = undefined;
    private _tempCode: number = undefined;

    public constructor() {
        super()
        this.skinName = 'horse/prefabs/horseUpStarSubView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._upStarBtn = this.ResBase.getComponent("upStarBtn", ColorCostBtnComponent);


        this._costItemName = this.ResBase.getComponent("costItemName", GameLabel);
        this._unMaxStarNode = this.ResBase.getNode("unMaxStarNode");
        this._upStarBgAttr = this.ResBase.getNode("upStarBgAttr");

        this._costItemNum = this.ResBase.getComponent("costItemNum", GameLabel);
        this._costItem = this.ResBase.getComponent("costItem", BaseItem);
        this._costItemBar = this.ResBase.getComponent("costItemBar", cc.ProgressBar);
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(HorseUpStarAttrItemComp);

        this._actSkillLb = this.ResBase.getComponent("actSkillLb", GameLabel);
        this._attrListMax = this.ResBase.getComponent("attrListMax", ListView);
        this._attrListMax.setItemComponent(HorseUpStarAttrItemComp);
        this._horseSkillItem1 = this.ResBase.getComponent("horseSkillItem1", HorseSkillItemComp);
        this._horseSkillItem2 = this.ResBase.getComponent("horseSkillItem2", HorseSkillItemComp);
        this._heroSkillMax = this.ResBase.getComponent("heroSkillMax", ListView);
        this._heroSkillMax.setItemComponent(HorseSkillItemComp)
        this._maxStarNode = this.ResBase.getNode("maxStarNode");

    }
    public updateView(args: HorseUpStarSubViewData): void {
        if (!args) return;
        this._viewData = args;
        this._updateMainNode();
        this._updateCostBtn();
        this._updateAttr();
        this._udpateSkillNode();
    }

    private _updateMainNode() {
        let horseInfo = this._getHorseUpLevelConifg();
        let curStar = horseInfo.star;
        let horseCode = this._viewData.horseData.horseConfig.code;
        let conifg = HorseModule.Ins.getHorseUpStarDataByCodeAndStar(horseCode, curStar);
        if (conifg.costs) {
            this._maxStarNode.active = false;
            this._unMaxStarNode.active = true;
        }
        else {
            this._maxStarNode.active = true;
            this._unMaxStarNode.active = false;
        }
    }

    private _updateCostBtn() {
        let horseInfo = this._getHorseUpLevelConifg();
        let curStar = horseInfo.star;
        let horseCode = this._viewData.horseData.horseConfig.code;
        let conifg = HorseModule.Ins.getHorseUpStarDataByCodeAndStar(horseCode, curStar);
        if (conifg.costs) {
            let cost = JSON.parse(conifg.costs);
            let e: IEntityData = {
                type: cost[0][0],
                code: cost[0][1],
                num: cost[0][2],
            }
            let loaderCost = EntityDataLoader.Ins.getDataLoader(e);
            this._upStarBtn.cost = e;

            BagModule.Ins.addItemListen(e.code, this._updateCostBtn, this);
            this._tempCode = e.code;
            let pross = loaderCost.hasNum / loaderCost.num;
            this._costItemBar.progress = pross;
            this._costItemNum.string = `${loaderCost.hasNum}/${loaderCost.num}`;
            this._costItem.loader = loaderCost;
            this._costItemName.string = loaderCost.name;
            //this._costItemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loaderCost.color]);

        }
        else {
            if (this._tempCode) {
                BagModule.Ins.removeItemListen(this._tempCode, this._updateCostBtn, this);
                this._tempCode = undefined;
            }
        }


    }


    private _updateAttr() {
        let horseInfo = this._getHorseUpLevelConifg();
        let curStar = horseInfo.star;
        let horseCode = this._viewData.horseData.horseConfig.code;
        let conifg = HorseModule.Ins.getHorseUpStarDataByCodeAndStar(horseCode, curStar);
        let dataList: HorseUpStarAttrItemCompData[] = [];

        let maxDataList: HorseUpStarAttrItemCompData[] = [];

        let curAttDic = HorseModule.Ins.getHorseStarArrDic(horseCode, curStar);
        if (conifg.costs) {
            let nextAttDic = HorseModule.Ins.getHorseStarArrDic(horseCode, curStar + 1);
            nextAttDic.foreach((key, value) => {
                let type = key;
                let attName = GeneralConfig.getAttrName(type);
                let dd = GeneralConfig.getAttrSuffix(type);
                let preNum = curAttDic.getValue(type) ?? 0;
                let attIcon = GeneralConfig.getAttrIcon(type);
                let curNum = GeneralConfig.getAttrValue(type, preNum);
                let midString = '';

                if (preNum == 0) {
                    midString = `<color=#2a2a36>0</color>`;
                }
                else {
                    // let pro = value / preNum;
                    let a = `<color=#2a2a36>${curNum}${dd}</color>`;
                    // let b = i18n`<color=#83D47A><outline color=#3E2718  width=3>${Math.round(pro * 100)}%</color></outline>`
                    // let c = `<color=#FFD7A3><outline color=#3E2718  width=3>)</color></outline>`;
                    midString = a //+ b + c;
                }
                if (preNum != value && value > preNum) {
                    //数值发生改变
                    let endNum = GeneralConfig.getAttrValue(type, value);



                    let cc: HorseUpStarAttrItemCompData = {
                        iconSource: attIcon,
                        iconName: attName,
                        midString: midString,
                        endNum: endNum,
                        suffix: dd
                    }
                    dataList.push(cc);
                }
                else {
                    let cc: HorseUpStarAttrItemCompData = {
                        iconSource: attIcon,
                        iconName: attName,
                        midString: midString,
                        endNum: 0,
                        suffix: dd,
                        needHide: true
                    }
                    dataList.push(cc);
                }

            })
        }
        else {

            curAttDic.foreach((key, value) => {
                let type = key;
                let attName = GeneralConfig.getAttrName(type);
                let attIcon = GeneralConfig.getAttrIcon(type);
                let endNum = GeneralConfig.getAttrValue(type, value);


                let dd = GeneralConfig.getAttrSuffix(type)
                let cc: HorseUpStarAttrItemCompData = {
                    iconSource: attIcon,
                    iconName: attName,
                    midString: '',
                    endNum: endNum,
                    suffix: dd
                }
                maxDataList.push(cc);
            })
        }


        if (dataList.length > 0) {
            this._attrList.dataProvider = dataList;
            this._attrList.node.active = true;
        }
        else {
            this._attrList.node.active = false;
        }

        this._upStarBgAttr.active = dataList.length > 1;

        if (maxDataList.length > 0) {
            this._attrListMax.dataProvider = maxDataList;
            this._attrListMax.node.active = true;
        }
        else {
            this._attrListMax.node.active = false;
        }
    }



    //激活技能  ----技能升级------满星技能
    private _udpateSkillNode() {
        let horseInfo = this._getHorseUpLevelConifg();
        let curStar = horseInfo.star;
        let horseCode = this._viewData.horseData.horseConfig.code;
        let curStarConfig = HorseModule.Ins.getHorseUpStarDataByCodeAndStar(horseCode, curStar);
        let curSkill: number[] = JSON.parse(curStarConfig.skill)
        if (curStarConfig.costs) {
            let nextStarConfig = HorseModule.Ins.getHorseUpStarDataByCodeAndStar(horseCode, curStar + 1);
            let nextSkill: number[] = JSON.parse(nextStarConfig.skill);
            if (nextSkill.length != curSkill.length) {
                //激活技能
                this._actSkillLb.node.active = true;
                let rightSkill = undefined;
                nextSkill.forEach((value) => {
                    if (!curSkill.includes(value)) {
                        rightSkill = value;
                    }
                })
                if (rightSkill) {
                    this._horseSkillItem2.node.active = true;
                    this._horseSkillItem2.data = { skillCode: rightSkill, isUnLock: true };
                }
                else {
                    this._horseSkillItem2.node.active = false;
                }
                this._horseSkillItem1.node.active = false;
            }
            else {
                //技能升级
                this._actSkillLb.node.active = false;
                let leftSkill = undefined;
                let rightSkill = undefined;
                for (let i = 0; i < 3; i++) {
                    let nOne = nextSkill[i];
                    let cOne = curSkill[i];
                    if (nOne && cOne && nOne != cOne) {
                        leftSkill = cOne;
                        rightSkill = nOne;
                        break
                    }
                }
                if (leftSkill) {
                    this._horseSkillItem1.data = { skillCode: leftSkill, isUnLock: true };
                    this._horseSkillItem1.node.active = true;
                }
                else {
                    this._horseSkillItem1.node.active = false
                }
                if (rightSkill) {
                    this._horseSkillItem2.node.active = true;
                    this._horseSkillItem2.data = { skillCode: rightSkill, isUnLock: true };
                }
                else {
                    this._horseSkillItem2.node.active = false;
                }

            }
        }
        else {
            let skill = HorseModule.Ins.getHorseSkillState(this._viewData.horseData.horseProxyData.code);
            let dataList: HorseSkillItemCompData[] = [];
            let codeArr = Object.keys(skill);

            let curLevel = HorseModule.Ins.getReallyLevel();


            if (codeArr && codeArr.length > 0) {
                codeArr.forEach((value, index) => {
                    let lockNum = skill[value];
                    let info: HorseSkillItemCompData = {
                        skillCode: Number(value),
                        isUnLock: curLevel >= lockNum,
                        lockTips: i18n`宠物达到${lockNum}级解锁`
                    }
                    dataList.push(info);
                })
            }
            this._heroSkillMax.dataProvider = dataList;
        }


    }



    private _getHorseUpLevelConifg(): { code: number, level: number, isGet: boolean, star: number } {
        let horseCode = this._viewData.horseData.horseConfig.code;
        let status = this._viewData.horseData.status;

        let c = {
            code: horseCode,
            level: HorseModule.Ins.horseMainLevel,
            isGet: false,
            star: 0
        }
        if (status == HorseStatus.weared || status == HorseStatus.actived) {
            c.isGet = true;
            c.star = this._viewData.horseData.horseProxyData.starLv;
        }
        return c
    }



    protected addEvents(): void {
        this._upStarBtn.addListener(BtnEventType.OnTouchEnd, this._upStarFun, this);
        HorseModule.Ins.addListener(HorseEventType.horseUpdate, this._horseUpdate, this);

    }

    protected removeEvents(): void {
        this._upStarBtn.removeListener(BtnEventType.OnTouchEnd, this._upStarFun, this);
        HorseModule.Ins.removeListener(HorseEventType.horseUpdate, this._horseUpdate, this);
        if (this._tempCode) {
            BagModule.Ins.removeItemListen(this._tempCode, this._updateCostBtn, this);
            this._tempCode = undefined;
        }
    }

    private _horseUpdate() {
        this._updateMainNode();

        //要更新，不然道具数量不对
        this._updateCostBtn();
        this._updateAttr();
        this._udpateSkillNode();
    }

    private _upStarFun() {
        let horseInfo = this._getHorseUpLevelConifg();
        if (!horseInfo.isGet) {
            PopMgr.Ins.show(i18n('未激活'));
            return
        }

        let cost = this._upStarBtn.cost;
        let loader = EntityDataLoader.Ins.getDataLoader(cost);
        if (loader.hasNum >= cost.num) {
            let data: vehicleUpStarLv_Vehicle_C2S = {
                code: this._viewData.horseData.horseProxyData.code
            }
            VehicleProxy.Ins.vehicleUpStarLvRequest(data);
        }
        else {
            let horseConfig = this._viewData.horseData.horseConfig;
            let map = HorseModule.Ins.heroColor2UpStarItemCodeMap;
            if (map[horseConfig.color]) {
                let boxCode = map[horseConfig.color];
                let boxLoader = EntityDataLoader.Ins.getDataLoader({ type: 3, code: boxCode });
                let needNum = -(loader.hasNum - cost.num);
                if (boxLoader.hasNum >= needNum) {
                    let data: HorseUpStarAutoExchangeViewData = {
                        boxCode: boxCode,
                        horseChipCode: cost.code,
                        needChipNum: needNum
                    }
                    UIMgr.Ins.open(HorseUpStarAutoExchangeView, UILayerType.View, data);
                    return;
                }
            }
            PopMgr.Ins.show(i18n('道具不足'))
        }

    }
}





