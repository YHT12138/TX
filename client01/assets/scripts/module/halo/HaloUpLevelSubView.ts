import { ListView } from "../../component/ui/list/ListView";
import { HaloLO } from "../../config/HaloLO";
import { HaloUpgradeTotalLO } from "../../config/HaloUpgradeTotalLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { UpGradeHalo_Halo_C2S } from "../../proxy/proto/HaloProto";
import { BagProxy } from "../../proxy/proxy/BagProxy";
import { HaloProxy } from "../../proxy/proxy/HaloProxy";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HaloModule } from "./HaloModule";
import { HaloUpStarSubView, HaloUpStarSubViewData } from "./HaloUpStarSubView";
import { HaloEventType, HaloItemCompData, HaloStatus } from "./comp/HaloEventType";
import { HaloSkillItemComp, HaloSkillItemCompData } from "./comp/HaloSkillItemComp";


export interface HaloUpLevelSubViewData {
    haloData: HaloItemCompData

}

@RefClass
export class HaloUpLevelSubView extends BaseView {
    private _upLevelBtn: ColorCostBtnComponent;
    private _heroAttrs: ListView;
    private _maxLevelTips: GameLabel;

    private _skillList: ListView;

    // private _attBg: cc.Node;
    // private _haloLevelUse: MathLabel;
    // private _barUse: cc.Node;

    private _upstarbtn: CommonButtonComponent;
    private _allProgressNum: GameLabel;
    private _barmark: cc.Node;
    private _useSpine11: GameSpine;

    private _damageNum: GameLabel;
    private _OnlySkillItem: HaloSkillItemComp;

    private _viewData: HaloUpLevelSubViewData = undefined;

    private _canUplevel: number = 1;

    private _tweenMark: cc.Tween = undefined;

    public constructor() {
        super()
        this.skinName = 'halo/prefabs/haloUpLevelSubView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._upLevelBtn = this.ResBase.getComponent("upLevelBtn", ColorCostBtnComponent);
        this._heroAttrs = this.ResBase.getComponent("heroAttrs", ListView);
        this._heroAttrs.setItemComponent(HeroAttrItemComponent);
        // this._attBg = this.ResBase.getNode("attBg");
        // this._haloLevelUse = this.ResBase.getComponent("haloLevelUse", MathLabel);
        // this._barUse = this.ResBase.getNode("bar");

        this._allProgressNum = this.ResBase.getComponent("allProgressNum", GameLabel);
        this._barmark = this.ResBase.getNode("barmark");
        this._useSpine11 = this.ResBase.getComponent("useSpine11", GameSpine);
        this._damageNum = this.ResBase.getComponent("damageNum", GameLabel);

        this._maxLevelTips = this.ResBase.getComponent("maxLevelTips", GameLabel);
        this._OnlySkillItem = this.ResBase.getComponent("OnlySkillItem", HaloSkillItemComp);
        this._skillList = this.ResBase.getComponent("skillList", ListView);
        this._skillList.setItemComponent(HaloSkillItemComp);
        this._upstarbtn = this.ResBase.getComponent("upstarbtn", CommonButtonComponent);
    
    }

    private _stopTween() {
        if (this._tweenMark) {
            this._tweenMark.stop();
            this._tweenMark = undefined;
        }
    }

    public updateView(args: HaloUpLevelSubViewData): void {
        this._stopTween();
        if (!args) return;
        this._viewData = args;
        this._updateAttr();
        // this._updateSkill();
        this._updateBtn();
        let lv = HaloModule.Ins.getReallyLevel();
        this._damageNum.string = `光环Lv.${lv}`;;

    }

    private _updateAttr() {
        let haloInfo = this._getHaloUpLevelConifg();
        let upLevelConfig = HaloModule.Ins.getHaloUpLevelDataByCodeAndLevel(haloInfo.level);
        let configArr: number[][] = JSON.parse(upLevelConfig.attr);
        let dataList: IHeroAttrItemComponentData[] = [];
        // this._haloLevelUse.string = `Lv.${haloInfo.level}`;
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
    }

    private _updateSkill() {
        let haloInfo2 = this._getHaloUpLevelConifg();
        let upStarConfig = HaloModule.Ins.getHaloUpStarDataByCodeAndStar(haloInfo2.code, haloInfo2.star);
        let dataList: HaloSkillItemCompData[] = [];

        let config = HaloLO.get(haloInfo2.code);
        let lockArr = JSON.parse(config.unlock);

        if (upStarConfig.exSkill) {
            let c = JSON.parse(upStarConfig.exSkill);
            if (c && c.length > 0) {
                c.forEach((value: number, index: number) => {
                    let targetLv = lockArr[index];
                    let unLock = false;
                    let tips = `光环达到${targetLv}级后解锁`;
                    if (haloInfo2.isGet && HaloModule.Ins.getReallyLevelByNum(haloInfo2.level) >= targetLv) {
                        unLock = true;
                    }
                    let useDa: HaloSkillItemCompData = {

                        skillCode: value,
                        // haloCode: haloInfo2.code,
                        isUnLock: unLock,
                        lockTips: tips
                    }
                    dataList.push(useDa);
                })
            }
        }
        this._skillList.dataProvider = dataList;
    }

    //升级
    private _updateBtn(needTween: boolean = false) {
        this._stopTween();
        this._useSpine11.setCompleteListener(null);
        let haloInfo2 = this._getHaloUpLevelConifg();
        let costInfo: { type: number, code: number, num: number } = undefined;
        if (haloInfo2.isGet) {
            let upLevelConfig = HaloModule.Ins.getHaloUpLevelDataByCodeAndLevel(haloInfo2.level);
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
                let reallyLevel = HaloModule.Ins.getReallyLevel();
                let txe = HaloUpgradeTotalLO.get(reallyLevel);
                let store = HaloUpgradeTotalLO.store;
                let myNumLevel = haloInfo2.level;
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
                    this._tweenMark = cc.tween(this._barmark)
                        .to(moveWidth / 1500, { width: moveWidth })
                        .call(() => {
                            if (left == 0) {
                                this._useSpine11.play('ui_zaiju_jdt_sj', false, true);
                                this._useSpine11.setCompleteListener(() => {
                                    this._useSpine11.setCompleteListener(null);
                                    let lv = HaloModule.Ins.getReallyLevel();
                                    this._damageNum.string = `光环Lv.${lv}`;
                                    this._useSpine11.play('ui_zaiju_jdt', true, true);
                                    this._barmark.width = endWidth;
                                    this._stopTween();
                                })
                            }
                            else {
                                this._useSpine11.play('ui_zaiju_jdt', true, true);
                                this._barmark.width = endWidth;
                                this._stopTween();
                            }
                            this._allProgressNum.string = `${left}/${right}`;
                        })
                        .start();
                }
                else {
                    this._barmark.width = endWidth;
                    this._useSpine11.play('ui_zaiju_jdt', true, true);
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
                    let costConfig = HaloModule.Ins.getHaloUpLevelDataByCodeAndLevel(haloInfo2.level + this._canUplevel);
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
                this._upLevelBtn.string = `升级${this._canUplevel}次`;
            }
            else {
                this._upLevelBtn.node.active = false;
                this._maxLevelTips.node.active = true;
                this._barmark.parent.active = false;
            }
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
        this._upLevelBtn.addListener(BtnEventType.OnTouchEnd, this._upLevelFun, this);
        HaloModule.Ins.addListener(HaloEventType.haloUpdate, this._haloUpdate, this);
        this._upstarbtn.addListener(BtnEventType.OnTouchEnd, this._upstarFun, this);


    }
    
    private _upstarFun() {
        let c :HaloUpStarSubViewData = {
            haloData: this._viewData.haloData
        }
        UIMgr.Ins.open(HaloUpStarSubView, UILayerType.View, c)

    }

    protected removeEvents(): void {
        this._upLevelBtn.removeListener(BtnEventType.OnTouchEnd, this._upLevelFun, this);
        HaloModule.Ins.removeListener(HaloEventType.haloUpdate, this._haloUpdate, this);
        this._stopTween();
        this._useSpine11.setCompleteListener(null);
        this._upstarbtn.removeListener(BtnEventType.OnTouchEnd, this._upstarFun, this);
    
    }

    private _haloUpdate(args, args1) {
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
            let haloInfo = this._getHaloUpLevelConifg();
            if (haloInfo.isGet) {
                let upData: UpGradeHalo_Halo_C2S = {
                    haloUuid: this._viewData.haloData.haloProxyData.uuid,
                    targetLv: this._canUplevel
                }
                HaloProxy.Ins.UpGradeHaloRequest(upData);
            }
        }
        else {
            PopMgr.Ins.show('道具不足');
        }
    }



    


}