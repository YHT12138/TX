import { ListView } from "../../component/ui/list/ListView";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameRichText } from "../../extension/game/GameRichText";
import { VehicleProxy } from "../../proxy/proxy/VehicleProxy";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityData } from "../common/entites/base/IEntityData";
import { PopAttrMgr } from "../popAttr/PopAttrMgr";
import { HorseModule } from "./HorseModule";
import { HorseEventType, HorseItemCompData, HorseStatus } from "./comp/HorseEventType";
import { HorseUpStarAttrItemComp, HorseUpStarAttrItemCompData } from "./comp/HorseUpStarAttrItemComp";




export interface HorseRefineSubViewData {
    horseData: HorseItemCompData

}
@RefClass
export class HorseRefineSubView extends BaseView {
    private _heroAttrs: ListView;
    private _upLevelBtn: ColorCostBtnComponent;
    private _preDesc: GameRichText;
    private _aftDesc: GameRichText;

    private _maxLevelTips: GameLabel;
    private _changeIndex: number = undefined;

    private _viewData: HorseRefineSubViewData = undefined;

    public constructor() {
        super()
        this.skinName = 'horse/prefabs/horseRefineSubView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._heroAttrs = this.ResBase.getComponent("heroAttrs", ListView);
        this._heroAttrs.setItemComponent(HorseUpStarAttrItemComp);
        this._maxLevelTips = this.ResBase.getComponent("maxLevelTips", GameLabel);
        this._upLevelBtn = this.ResBase.getComponent("upLevelBtn", ColorCostBtnComponent);
        this._preDesc = this.ResBase.getComponent("preDesc", GameRichText);
        this._aftDesc = this.ResBase.getComponent("aftDesc", GameRichText);

    }

    protected onFocusUpdate(){

    }

    public updateView(args: HorseRefineSubViewData): void {
        if (!args) return;
        this._viewData = args;
        this._updateList();
        this._updateBtn();
        this._updateLevelAttr();
    }

    private _updateList() {
        let data = this._getHorseLevelConifg();
        let refineC = HorseModule.Ins.getHorseRefineConfig(data.level);
        let cur: number[][] = JSON.parse(refineC.attr);
        let dataList: HorseUpStarAttrItemCompData[] = [];
        cur.forEach((value) => {
            let type = value[0];
            let num = value[1];
            let attName = GeneralConfig.getAttrName(type);
            let endNum = num ? GeneralConfig.getAttrValue(type, num) : 0;
            let dd = GeneralConfig.getAttrSuffix(type);
            let ccc: HorseUpStarAttrItemCompData = {
                iconSource: GeneralConfig.getAttrIcon(type),
                iconName: attName,
                midString: '',
                endNum: endNum,
                suffix: dd
            };


            dataList.push(ccc);
        })
        this._heroAttrs.dataProvider = dataList;
    }

    private _getHorseLevelConifg(): { code: number, level: number, isGet: boolean } {
        let horseCode = this._viewData.horseData.horseConfig.code;
        let c = {
            code: horseCode,
            level: HorseModule.Ins.horseMainRefineLevel,
            isGet: false,
        }
        if (HorseModule.Ins.getHorseByCode(horseCode)) {
            c.isGet = true;
        }
        return c;
    }

    private _updateBtn() {
        let data = this._getHorseLevelConifg();
        let config = HorseModule.Ins.getHorseRefineConfig(data.level);
        if (config && config.costs) {
            this._maxLevelTips.node.active = false;
            this._upLevelBtn.node.active = true;
            let c = JSON.parse(config.costs);
            let costInfo: IEntityData = {
                type: c[0][0],
                code: c[0][1],
                num: c[0][2],
            }
            this._upLevelBtn.cost = costInfo;
            this._upLevelBtn.string = i18n('升级');
        }
        else {
            this._maxLevelTips.node.active = true;
            this._upLevelBtn.node.active = false
        }
    }

    private _btnFun() {
        let horseCode = this._viewData.horseData.horseConfig.code;
        let horseP = HorseModule.Ins.getHorseByCode(horseCode);
        if (horseP) {
            let cost = this._upLevelBtn.cost;
            let loaderUse = EntityDataLoader.Ins.getDataLoader(cost);
            if (loaderUse.hasNum >= loaderUse.num) {
                //升级
                VehicleProxy.Ins.vehicleRefineRequest({ lv: 1 })
            }
            else {
                PopMgr.Ins.show(i18n('道具不足'));
            }
        }
        else {
            PopMgr.Ins.show(i18n('未激活'));
        }
    }

    //找到对应升级的那一条
    private _updateLevelAttr() {
        this._changeIndex = undefined;
        let data = this._getHorseLevelConifg();
        let config = HorseModule.Ins.getHorseRefineConfig(data.level);
        if (config && config.costs) {
            let curAttr: number[][] = JSON.parse(config.attr);
            let nextConfig = HorseModule.Ins.getHorseRefineConfig(data.level + 1);
            let nextAttr: number[][] = JSON.parse(nextConfig.attr);
            for (let i = 0; i < curAttr.length; i++) {
                let preNum = curAttr[i][1];
                let nextNum = nextAttr[i][1];
                if (preNum != nextNum) {
                    this._changeIndex = i;
                    let type = curAttr[i][0];
                    let typeName = GeneralConfig.getAttrName(type);
                    let typeNumPre = GeneralConfig.getAttrValue(type, preNum);
                    let typeNumNex = GeneralConfig.getAttrValue(type, nextNum);
                    let stuff = GeneralConfig.getAttrSuffix(type);

                    this._preDesc.string = `<color=#2A2A36>Lv.${data.level}</color><color=#21AA92> ${typeName}+${typeNumPre}${stuff}</color>`;
                    this._aftDesc.string = `<color=#2A2A36>Lv.${data.level + 1}</color><color=#21AA92> ${typeName}+${typeNumNex}${stuff}</color>`;


                    break;
                }
            }
            this._preDesc.node.parent.active = true;
        }
        else {
            this._preDesc.node.parent.active = false;
        }

    }


    private _horseUpdate() {
        if (this._changeIndex != undefined) {
            let data = this._getHorseLevelConifg();
            let config = HorseModule.Ins.getHorseRefineConfig(data.level);
            let attr: number[][] = JSON.parse(config.attr)
            let value = attr[this._changeIndex];
            let ccc: HorseUpStarAttrItemCompData = this._heroAttrs.dataProvider[this._changeIndex];
            let type = value[0];
            let num = value[1];
            let endNum = num ? GeneralConfig.getAttrValue(type, num) : 0;
            let dd = GeneralConfig.getAttrSuffix(type);
            ccc.endNum = endNum;
            ccc.suffix = dd;


            let comp = this._heroAttrs.content.node.children[this._changeIndex].getComponent(HorseUpStarAttrItemComp);
            let pos = comp.endNum.node.convertToWorldSpaceAR(cc.Vec3.ZERO);
            // pos.y -= 50;

            let configPre = HorseModule.Ins.getHorseRefineConfig(data.level - 1);
            let attrPre: number[][] = JSON.parse(configPre.attr)
            let prevalue = attrPre[this._changeIndex];

            PopAttrMgr.Ins.showAttrTips(type, num - prevalue[1], pos, 50, 0.7);
            this._heroAttrs.updateOneItem(this._changeIndex, ccc);
        }
        this._updateBtn();
        this._updateLevelAttr();
    }

    protected addEvents(): void {
        this._upLevelBtn.addListener(BtnEventType.OnTouchEnd, this._btnFun, this);
        HorseModule.Ins.addListener(HorseEventType.horseUpdate, this._horseUpdate, this);
    }

    protected removeEvents(): void {
        this._upLevelBtn.removeListener(BtnEventType.OnTouchEnd, this._btnFun, this);
        HorseModule.Ins.removeListener(HorseEventType.horseUpdate, this._horseUpdate, this);
    }


}