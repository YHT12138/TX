import { BaseItem } from "../../component/ui/item/BaseItem"
import { ListView } from "../../component/ui/list/ListView"
import { HaloUpstarLO } from "../../config/HaloUpstarLO"
import { COLOR_2_FONT_COLOR } from "../../core/constant/ClientEnum"
import { GeneralConfig } from "../../core/constant/GeneralConfig"
import { UIMgr } from "../../core/manager/UIMgr"
import { PopMgr } from "../../core/popMessage/PopMgr"
import { BaseView } from "../../core/view/compoment/BaseView"
import { Json } from "../../extension/basecore/Json"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType"
import { GameLabel } from "../../extension/game/GameLabel"
import { GameSprite } from "../../extension/game/GameSprite"
import { UILayerType } from "../../extension/view/types/UILayerType"
import { vehicleUpStarLv_Vehicle_C2S } from "../../proxy/proto/VehicleProto"
import { VehicleProxy } from "../../proxy/proxy/VehicleProxy"
import { BagModule } from "../bag/BagModule"
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent"
import { CommonButtonComponent } from "../common/component/CommonButtonComponent"
import { EntityDataLoader } from "../common/entites/EntityDataLoader"
import { IEntityData } from "../common/entites/base/IEntityData"
import { HeroStarComponent } from "../hero/HeroStarComponent"
import { HaloModule } from "./HaloModule"
import { HaloEventType, HaloItemCompData, HaloStatus } from "./comp/HaloEventType"
import { HaloSkillItemComp, HaloSkillItemCompData } from "./comp/HaloSkillItemComp"
import { HaloUpStarAttrItemComp, HaloUpStarAttrItemCompData } from "./comp/HaloUpStarAttrItemComp"

export interface HaloUpStarSubViewData {
    haloData: HaloItemCompData
}

@RefClass
export class HaloUpStarSubView extends BaseView {
    private _upStarBtn: CommonButtonComponent;

    private _maxStarNode: cc.Node;
    private _unMaxStarNode: cc.Node;
    private _upStarBgAttr: cc.Node;
    private _haloname: GameLabel;
    private _heroStarBig1: HeroStarComponent;
    private _heroStarBig2: HeroStarComponent;

    private _costNum: GameLabel;
    private _costIcon: GameSprite;

    private _attrList: ListView;
    private _heroSkillMax: ListView;
    private _attrListMax: ListView;
    private _haloSkillItem1: HaloSkillItemComp;
    private _haloSkillItem2: HaloSkillItemComp;
    private _viewData: HaloUpStarSubViewData = undefined;
    private _tempCode: number = undefined;

    private _curSelectnum: number = 0;
    private _curstarconfig: HaloUpstarLO = undefined;

    public constructor() {
        super()
        this.skinName = 'halo/prefabs/haloUpStarSubView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._upStarBtn = this.ResBase.getComponent("upStarBtn", CommonButtonComponent);
        this._haloname = this.ResBase.getComponent("haloname", GameLabel);

        this._unMaxStarNode = this.ResBase.getNode("unMaxStarNode");
        this._upStarBgAttr = this.ResBase.getNode("upStarBgAttr");

        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(HaloUpStarAttrItemComp);
        this._attrListMax = this.ResBase.getComponent("attrListMax", ListView);
        this._attrListMax.setItemComponent(HaloUpStarAttrItemComp);
        this._haloSkillItem1 = this.ResBase.getComponent("haloSkillItem1", HaloSkillItemComp);
        this._haloSkillItem2 = this.ResBase.getComponent("haloSkillItem2", HaloSkillItemComp);
        this._heroSkillMax = this.ResBase.getComponent("heroSkillMax", ListView);
        this._heroSkillMax.setItemComponent(HaloSkillItemComp)

        this._heroStarBig1 = this.ResBase.getComponent("heroStarBig1", HeroStarComponent);
        this._heroStarBig2 = this.ResBase.getComponent("heroStarBig2", HeroStarComponent);

        this._maxStarNode = this.ResBase.getNode("maxStarNode");

        this._costIcon = this.ResBase.getComponent("costIcon", GameSprite);
        this._costNum = this.ResBase.getComponent("costNum", GameLabel);
    }
    public updateView(args: HaloUpStarSubViewData): void {
        if (!args) return;
        this._viewData = args;
        this._updateMainNode();
        this._updateAttr();
        // this._udpateSkillNode();
    }

    private _updateMainNode() {
        let haloInfo = this._getHaloUpLevelConifg();
        let curStar = haloInfo.star;
        let haloCode = this._viewData.haloData.haloConfig.code;
        let maxLv = HaloModule.Ins.getHaloMaxStarLv(haloCode);
        if (curStar == maxLv) {
            this._curstarconfig = HaloModule.Ins.getHaloUpStarDataByCodeAndStar(haloCode, curStar);
        } else {
            this._curstarconfig = HaloModule.Ins.getHaloUpStarDataByCodeAndStar(haloCode, curStar + 1);

        }

        if (curStar != maxLv) {
            this._maxStarNode.active = false;
            this._unMaxStarNode.active = true;
        }
        else {
            this._maxStarNode.active = true;
            this._unMaxStarNode.active = false;
        }

        this._haloname.string = this._viewData.haloData.haloConfig.name;
        let type = Number(this._curstarconfig.costHalo[0][0]);
        let code = Number(this._curstarconfig.costHalo[0][1]);
        let starloader = EntityDataLoader.Ins.getDataLoader({ type: type, code: code });
        this._costIcon.source = starloader.icon;
        this._costNum.string = `${this._curSelectnum}/${this._curstarconfig.costHalo[0][2]}`;

    }


    private _updateAttr() {
        let haloInfo = this._getHaloUpLevelConifg();
        let curStar = haloInfo.star;
        let haloCode = this._viewData.haloData.haloConfig.code;
        let dataList: HaloUpStarAttrItemCompData[] = [];

        let maxDataList: HaloUpStarAttrItemCompData[] = [];

        let curAttDic = HaloModule.Ins.getHaloStarArrDic(haloCode, curStar);
        this._heroStarBig1.setData(curStar);
        let maxStarlv = HaloModule.Ins.getHaloMaxStarLv(haloCode);
        if (curStar != 0 && curStar < maxStarlv) {
            this._heroStarBig2.setData(curStar + 1);
            this._heroStarBig1.node.active = true;
            this._heroStarBig2.node.active = true;
        } else if (curStar == 0) {
            this._heroStarBig1.node.active = false;
            this._heroStarBig2.node.active = true;
            this._heroStarBig2.setData(curStar + 1);

        } else {

        }
        if (curStar != maxStarlv) {
            let nextAttDic = HaloModule.Ins.getHaloStarArrDic(haloCode, curStar + 1);

            nextAttDic.foreach((key, value) => {
                let type = key;
                let attName = GeneralConfig.getAttrName(type);
                let dd = GeneralConfig.getAttrSuffix(type);
                let preNum = curAttDic.getValue(type) ?? 0;
                let attIcon = GeneralConfig.getAttrIcon(type);
                let curNum = GeneralConfig.getAttrValue(type, preNum);
                let midString = '';

                if (preNum == 0) {
                    midString = `<color=#83D47A><outline color=#3E2718  width=3>0</color></outline>`;
                }
                else {
                    // let pro = value / preNum;
                    let a = `<color=#FFD7A3><outline color=#3E2718  width=3>${curNum}${dd}</color></outline>`;
                    // let b = i18n`<color=#83D47A><outline color=#3E2718  width=3>${Math.round(pro * 100)}%</color></outline>`
                    // let c = `<color=#FFD7A3><outline color=#3E2718  width=3>)</color></outline>`;
                    midString = a //+ b + c;
                }
                if (preNum != value && value > preNum) {
                    //数值发生改变
                    let endNum = GeneralConfig.getAttrValue(type, value);



                    let cc: HaloUpStarAttrItemCompData = {
                        iconSource: attIcon,
                        iconName: attName,
                        midString: midString,
                        endNum: endNum,
                        suffix: dd
                    }
                    dataList.push(cc);
                }
                else {
                    let cc: HaloUpStarAttrItemCompData = {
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
                let cc: HaloUpStarAttrItemCompData = {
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
        let haloInfo = this._getHaloUpLevelConifg();
        let curStar = haloInfo.star;
        let haloCode = this._viewData.haloData.haloConfig.code;
        let curStarConfig = HaloModule.Ins.getHaloUpStarDataByCodeAndStar(haloCode, curStar);
        let curSkill: number[] = JSON.parse(curStarConfig.skill)
        if (curStarConfig.costs) {
            let nextStarConfig = HaloModule.Ins.getHaloUpStarDataByCodeAndStar(haloCode, curStar + 1);
            let nextSkill: number[] = JSON.parse(nextStarConfig.skill);

            //技能升级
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
                this._haloSkillItem1.data = { skillCode: leftSkill, isUnLock: true };
                this._haloSkillItem1.node.active = true;
            }
            else {
                this._haloSkillItem1.node.active = false
            }
            if (rightSkill) {
                this._haloSkillItem2.node.active = true;
                this._haloSkillItem2.data = { skillCode: rightSkill, isUnLock: true };
            }
            else {
                this._haloSkillItem2.node.active = false;
            }


        }
        else {
            let skill = HaloModule.Ins.getHaloSkillState(this._viewData.haloData.haloProxyData.code);
            let dataList: HaloSkillItemCompData[] = [];
            let codeArr = Object.keys(skill);

            let curLevel = HaloModule.Ins.getReallyLevel();


            if (codeArr && codeArr.length > 0) {
                codeArr.forEach((value, index) => {
                    let lockNum = skill[value];
                    let info: HaloSkillItemCompData = {
                        skillCode: Number(value),
                        isUnLock: curLevel >= lockNum,
                        lockTips: i18n`宠物达到${lockNum}解锁`
                    }
                    dataList.push(info);
                })
            }
            this._heroSkillMax.dataProvider = dataList;
        }


    }



    private _getHaloUpLevelConifg(): { code: number, level: number, isGet: boolean, star: number } {
        let haloCode = this._viewData.haloData.haloConfig.code;
        let status = this._viewData.haloData.status;

        let c = {
            code: haloCode,
            level: HaloModule.Ins.haloMainLevel,
            isGet: false,
            star: 0
        }
        if (status == HaloStatus.weared || status == HaloStatus.actived) {
            c.isGet = true;
            c.star = this._viewData.haloData.haloProxyData.starLevel;
        }
        return c
    }



    protected addEvents(): void {
        this._upStarBtn.addListener(BtnEventType.OnTouchEnd, this._upStarFun, this);
        HaloModule.Ins.addListener(HaloEventType.haloUpdate, this._haloUpdate, this);

    }

    protected removeEvents(): void {
        this._upStarBtn.removeListener(BtnEventType.OnTouchEnd, this._upStarFun, this);
        HaloModule.Ins.removeListener(HaloEventType.haloUpdate, this._haloUpdate, this);
        // if (this._tempCode) {
        //     BagModule.Ins.removeItemListen(this._tempCode, this._updateCostBtn, this);
        //     this._tempCode = undefined;
        // }
    }

    private _haloUpdate() {
        this._updateMainNode();

        //要更新，不然道具数量不对
        // this._updateCostBtn();
        this._updateAttr();
        // this._udpateSkillNode();
    }

    private _upStarFun() {
        // let haloInfo = this._getHaloUpLevelConifg();

        // let loader = EntityDataLoader.Ins.getDataLoader(cost);
        // if (loader.hasNum >= cost.num) {
        //     let data: vehicleUpStarLv_Vehicle_C2S = {
        //         code: this._viewData.haloData.haloProxyData.code
        //     }
        //     VehicleProxy.Ins.vehicleUpStarLvRequest(data);
        // }
        // else {
        //     let haloConfig = this._viewData.haloData.haloConfig;
        //     let map = HaloModule.Ins.heroColor2UpStarItemCodeMap;
        //     if (map[haloConfig.color]) {
        //         let boxCode = map[haloConfig.color];
        //         let boxLoader = EntityDataLoader.Ins.getDataLoader({ type: 3, code: boxCode });
        //         let needNum = -(loader.hasNum - cost.num);
        //         if (boxLoader.hasNum >= needNum) {

        //         }
        //     }
        //     PopMgr.Ins.show('道具不足')
        // }

    }
}





