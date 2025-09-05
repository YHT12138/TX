import { ListView } from "../../component/ui/list/ListView";
import { VehiclesLO } from "../../config/VehiclesLO";
import { VehiclesUpgradeLO } from "../../config/VehiclesUpgradeLO";
import { VehiclesUpgradeTotalLO } from "../../config/VehiclesUpgradeTotalLO";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { vehicleUpGrade_Vehicle_C2S } from "../../proxy/proto/VehicleProto";
import { BagProxy } from "../../proxy/proxy/BagProxy";
import { VehicleProxy } from "../../proxy/proxy/VehicleProxy";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityData } from "../common/entites/base/IEntityData";
import { HorseModule } from "./HorseModule";
import { HorseEventType, HorseItemCompData, HorseStatus } from "./comp/HorseEventType";
import { HorseSkillItemComp, HorseSkillItemCompData } from "./comp/HorseSkillItemComp";


export interface HorseUpLevelSubViewData {
    horseData: HorseItemCompData

}

@RefClass
export class HorseUpLevelSubView extends BaseView {
    private _upLevelBtn: ColorCostBtnComponent;
    private _heroAttrs: ListView;
    private _maxLevelTips: GameLabel;

    private _skillList: ListView;

    private _attBg: cc.Node;
    // private _horseLevelUse: MathLabel;
    // private _barUse: cc.Node;

    private _allProgressNum: GameLabel;
    private _barmark: cc.Node;
    private _damageNum: GameLabel;



    private _viewData: HorseUpLevelSubViewData = undefined;

    private _canUplevel: number = 1;

    private _tweenMark: cc.Tween = undefined;

    public constructor() {
        super()
        this.skinName = 'horse/prefabs/horseUpLevelSubView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._upLevelBtn = this.ResBase.getComponent("upLevelBtn", ColorCostBtnComponent);
        this._heroAttrs = this.ResBase.getComponent("heroAttrs", ListView);
        this._heroAttrs.setItemComponent(HeroAttrItemComponent);
        this._attBg = this.ResBase.getNode("attBg");
        // this._horseLevelUse = this.ResBase.getComponent("horseLevelUse", MathLabel);
        // this._barUse = this.ResBase.getNode("bar");

        this._allProgressNum = this.ResBase.getComponent("allProgressNum", GameLabel);
        this._damageNum = this.ResBase.getComponent("damageNum", GameLabel);

        this._maxLevelTips = this.ResBase.getComponent("maxLevelTips", GameLabel);
        this._barmark = this.ResBase.getNode("barmark");

        this._skillList = this.ResBase.getComponent("skillList", ListView);
        this._skillList.setItemComponent(HorseSkillItemComp);

    }

    private _stopTween() {
        if (this._tweenMark) {
            this._tweenMark.stop();
            this._tweenMark = undefined;
        }
    }

    public updateView(args: HorseUpLevelSubViewData): void {
        this._stopTween();
        if (!args) return;
        this._viewData = args;
        this._updateAttr();
        this._updateSkill();
        this._updateBtn();
        let lv = HorseModule.Ins.getReallyLevel();
        this._damageNum.string = i18n`宠物Lv.${lv}`;

    }

    private _updateAttr() {
        let horseInfo = this._getHorseUpLevelConifg();
        let upLevelConfig = HorseModule.Ins.getHorseUpLevelDataByCodeAndLevel(horseInfo.level);
        let configArr: number[][] = JSON.parse(upLevelConfig.attr);
        let dataList: IHeroAttrItemComponentData[] = [];
        // this._horseLevelUse.string = `Lv.${horseInfo.level}`;
        configArr.forEach((value) => {
            let type = value[0];
            let num = value[1];
            let c: IHeroAttrItemComponentData = {
                type: type,
                value: num,
                formatValue: true
            }
            dataList.push(c);
        })
        this._heroAttrs.dataProvider = dataList;
        this._attBg.active = true;
    }

    private _updateSkill() {
        let horseInfo2 = this._getHorseUpLevelConifg();
        let upStarConfig = HorseModule.Ins.getHorseUpStarDataByCodeAndStar(horseInfo2.code, horseInfo2.star);
        let dataList: HorseSkillItemCompData[] = [];

        let config = VehiclesLO.get(horseInfo2.code);
        let lockArr = JSON.parse(config.unlock);

        if (upStarConfig.skill) {
            let c = JSON.parse(upStarConfig.skill);
            if (c && c.length > 0) {
                c.forEach((value: number, index: number) => {
                    let targetLv = lockArr[index];
                    let unLock = false;
                    let tips = i18n`宠物达到${targetLv}级后解锁`;
                    if (horseInfo2.isGet && HorseModule.Ins.getReallyLevelByNum(horseInfo2.level) >= targetLv) {
                        unLock = true;
                    }
                    let useDa: HorseSkillItemCompData = {

                        skillCode: value,
                        // horseCode: horseInfo2.code,
                        isUnLock: unLock,
                        lockTips: tips
                    }
                    dataList.push(useDa);
                })
            }
        }
        this._skillList.dataProvider = dataList;
    }

    //激活还是升级
    private _updateBtn(needTween: boolean = false) {
        this._stopTween();
        //this._useSpine11.setCompleteListener(null);
        let horseInfo2 = this._getHorseUpLevelConifg();
        let costInfo: { type: number, code: number, num: number } = undefined;
        if (horseInfo2.isGet) {
            let upLevelConfig = HorseModule.Ins.getHorseUpLevelDataByCodeAndLevel(horseInfo2.level);
            if (upLevelConfig.costs) {
                let c = JSON.parse(upLevelConfig.costs);
                if (c && c.length > 0) {
                    costInfo = {
                        type: c[0][0],
                        code: c[0][1],
                        num: c[0][2],
                    }
                }
            }
            if (costInfo) {
                this._upLevelBtn.node.active = true;
                this._maxLevelTips.node.active = false;

                this._barmark.parent.active = true;


                //显示进度条
                let reallyLevel = HorseModule.Ins.getReallyLevel();
                let txe = VehiclesUpgradeTotalLO.get(reallyLevel);
                let store = VehiclesUpgradeTotalLO.store;
                let myNumLevel = horseInfo2.level;
                store.forEach((oneData) => {
                    if (oneData.level < reallyLevel) {
                        myNumLevel -= oneData.times;
                    }
                })

                let left = myNumLevel * txe.cosNumber;
                let right = txe.cosNumber * txe.times;

                let endWidth = 550 * left / right;
                //动作进度条
                if (needTween) {
                    let moveWidth = endWidth;
                    if (left == 0) {
                        moveWidth = 550;
                        this._allProgressNum.string = `${right}/${right}`;
                    };
                        if (left == 0) {
                            let lv = HorseModule.Ins.getReallyLevel();
                            this._damageNum.string = i18n`宠物Lv.${lv}`;
                            this._barmark.width = endWidth;
                            this._stopTween();
                        }
                        else {
                            this._barmark.width = endWidth;
                            this._stopTween();
                        }
                        this._allProgressNum.string = `${left}/${right}`;
                }
                else {
                    this._barmark.width = endWidth;
                    this._allProgressNum.string = `${left}/${right}`;

                }



                //一次最大升到多少级
                let maxUpNum = txe.times - myNumLevel;
                let itemLoader = EntityDataLoader.Ins.getDataLoader(costInfo);
                let hasNum = itemLoader.hasNum;
                hasNum -= costInfo.num;
                this._canUplevel = 1;
                while (true) {
                    if (this._canUplevel >= maxUpNum) break;
                    let costConfig = HorseModule.Ins.getHorseUpLevelDataByCodeAndLevel(horseInfo2.level + this._canUplevel);
                    if (costConfig) {
                        let c = JSON.parse(upLevelConfig.costs);
                        let costNum: number = c[0][2];
                        hasNum -= costNum;
                        if (hasNum >= 0) {
                            this._canUplevel++;
                            costInfo.num += costNum;
                        }
                        else {
                            break;
                        }
                    }
                    else {
                        break;
                    }
                }

                this._upLevelBtn.cost = costInfo;
                this._upLevelBtn.string = i18n`升级${this._canUplevel}次`;
            }
            else {
                this._upLevelBtn.node.active = false;
                this._maxLevelTips.node.active = true;
                this._barmark.parent.active = false;
            }
        }
        else {
            this._barmark.parent.active = false;
            let horseConfig = VehiclesLO.get(horseInfo2.code);
            let rew = JSON.parse(horseConfig.reward);
            if (rew && rew.length > 0) {
                costInfo = {
                    type: rew[0][0],
                    code: rew[0][1],
                    num: rew[0][2],
                }
            }

            this._upLevelBtn.node.active = true;
            this._maxLevelTips.node.active = false;
            this._upLevelBtn.string = i18n('激活');
            this._upLevelBtn.cost = costInfo;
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
        this._upLevelBtn.addListener(BtnEventType.OnTouchEnd, this._upLevelFun, this);
        HorseModule.Ins.addListener(HorseEventType.horseUpdate, this._horseUpdate, this);


    }

    protected removeEvents(): void {
        this._upLevelBtn.removeListener(BtnEventType.OnTouchEnd, this._upLevelFun, this);
        HorseModule.Ins.removeListener(HorseEventType.horseUpdate, this._horseUpdate, this);
        this._stopTween();
    }

    private _horseUpdate(args, args1) {
        this._updateAttr();
        this._updateSkill();
        if (args1 && args1[0] && args1[0].isAct) {
            this._updateBtn(false);
        }
        else {
            this._updateBtn(true);
        }

    }

    private _upLevelFun() {
        if (this._tweenMark) {
            return;
        }
        let cost = this._upLevelBtn.cost;
        let loaderUse = EntityDataLoader.Ins.getDataLoader(cost);
        if (loaderUse.hasNum >= cost.num) {
            let horseInfo = this._getHorseUpLevelConifg();
            if (horseInfo.isGet) {
                let upData: vehicleUpGrade_Vehicle_C2S = {
                    lv: this._canUplevel
                }
                VehicleProxy.Ins.vehicleUpGradeRequest(upData);
            }
            else {
                //激活
                BagProxy.Ins.CompoundRequest({ code: cost.code, num: 1 });
                // VehicleProxy.Ins.vehicleUpGradeRequest(upData);
            }
        }
        else {
            PopMgr.Ins.show(i18n('道具不足'));
        }
    }




}