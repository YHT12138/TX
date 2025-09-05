import { ListView } from "../../../component/ui/list/ListView";
import { AvatarLO } from "../../../config/AvatarLO";
import { HeroDermaLO } from "../../../config/HeroDermaLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { HeroDermaProxy } from "../../../proxy/proxy/HeroDermaProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { IResourseBarData, ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HorseUpStarAttrItemComp, HorseUpStarAttrItemCompData } from "../../horse/comp/HorseUpStarAttrItemComp";
import { HeroDermaModule } from "../HeroDermaModule";
import { HeroDermaModuleEventType } from "../types/HeroDermaModuleEventType";






@RefClass
export class HeroSkinUPLevelView extends BasePanel {

    private _attrList: ListView;
    private _attrListMax: ListView;
    private _heroDynamicModel: HeroDynamicModel;
    private _baseSpine: GameSpine;
    private _maxLevelTips: GameLabel;

    private _resourceBar: ResourceBarComponent;

    private _operateBtn: ColorCostBtnComponent;
    private _heroName: GameLabel;
    private _img_back: GameButton;

    private _curCode: number = 0;

    public constructor() {
        super();
        this.skinName = 'heroDerma/prefabs/heroSkinUpLevelView';
    }



    public init(root: cc.Node) {
        super.init(root);
        this._operateBtn = this.ResBase.getComponent("operateBtn", ColorCostBtnComponent);
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrListMax = this.ResBase.getComponent("attrListMax", ListView);
        this._attrList.setItemComponent(HorseUpStarAttrItemComp);
        this._attrListMax.setItemComponent(HorseUpStarAttrItemComp);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._heroName = this.ResBase.getComponent("heroName", GameLabel);
        this._img_back = this.ResBase.getComponent("img_back", GameButton);
        this._baseSpine = this.ResBase.getComponent("baseSpine", GameSpine);
        this._maxLevelTips = this.ResBase.getComponent("maxLevelTips", GameLabel);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);

    }


    public updateView(args: { code: number, name: string }): void {
        this._curCode = args.code;
        this.updateView2()

        this._heroName.string = args.name;
    }



    private updateView2() {
        let info1 = HeroDermaModule.Ins.getSkinBaseSpine(this._curCode);
        if (info1) {
            this._baseSpine.node.active = true;
            this._baseSpine.source = info1.source;
            this._baseSpine.play(info1.aniName, true, true);

        }
        else {
            this._baseSpine.node.active = false;
        }

        // 更新模型
        let avaCfg = AvatarLO.get(this._curCode);
        let model = avaCfg.model;

        this._heroDynamicModel.model = ResPathUtils.getModelPath(`${model}/${model}`);



        let info = HeroDermaModule.Ins.getDermaInfoByCode(this._curCode);
        let level = info?.level ?? 1;
        let curDic = new Dictionary<number, number>();
        let att: number[][] = []
        if (level) {
            let levelInfo = HeroDermaModule.Ins.getHeroSkinUpLevelInfo(this._curCode, level);
            att = JSON.parse(levelInfo.attr);
        }
        else {
            let config = HeroDermaLO.get(this._curCode);
            att = JSON.parse(config.attr);
        }
        att.forEach((value) => {
            let type = value[0];
            let num = value[1];
            curDic.setValue(type, num);
        })

        let dataList: HorseUpStarAttrItemCompData[] = [];

        let nextLevelInfo = HeroDermaModule.Ins.getHeroSkinUpLevelInfo(this._curCode, level + 1);
        if (nextLevelInfo) {
            this._operateBtn.node.active = true;
            let cost = JSON.parse(nextLevelInfo.costs)
            this._operateBtn.cost = { type: cost[0][0], code: cost[0][1], num: cost[0][2] };
            let nextDic = new Dictionary<number, number>();
            att = [];
            att = JSON.parse(nextLevelInfo.attr);
            att.forEach((value) => {
                let type = value[0];
                let num = value[1];
                nextDic.setValue(type, num);
            })
            nextDic.foreach((key, value) => {
                let attIcon = GeneralConfig.getAttrIcon(key);
                let attName = GeneralConfig.getAttrName(key);
                let dd = GeneralConfig.getAttrSuffix(key);

                let preNum = curDic.getValue(key) ?? 0;

                let curNum = GeneralConfig.getAttrValue(key, preNum);

                let a = `<color=#FFD7A3><outline color=#3E2718  width=3>${curNum}${dd}</color></outline>`;
                let oneData: HorseUpStarAttrItemCompData = {
                    iconSource: attIcon,
                    iconName: attName,
                    midString: a,
                    endNum: 0,
                    suffix: dd,
                    needHide: true
                }

                if (preNum != value && value > preNum) {
                    let endNum = GeneralConfig.getAttrValue(key, value);
                    oneData.needHide = false;
                    oneData.endNum = endNum
                }
                dataList.push(oneData);
            })
            this._maxLevelTips.node.active = false

            this._attrListMax.node.active = false;
            this._attrList.node.active = true;
            this._attrList.dataProvider = dataList;

            this._resourceBar.node.active = true;

            let dataaa: IResourseBarData = {
                data: [],
                gap: 35
            }
            let cd = [this._operateBtn.cost.type, this._operateBtn.cost.code, false]
            dataaa.data.push(cd);
            this._resourceBar.setData(dataaa)

        }
        else {
            this._operateBtn.node.active = false;

            curDic.foreach((key, value) => {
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
                dataList.push(cc);
            })

            this._attrListMax.node.active = true;
            this._attrList.node.active = false;

            this._attrListMax.dataProvider = dataList;
            this._maxLevelTips.node.active = true;
            this._resourceBar.node.active = false;

        }





    }

    protected addEvents(): void {
        this._operateBtn.addListener(BtnEventType.OnTouchEnd, this._levelFun, this);
        this._img_back.addListener(BtnEventType.OnTouchEnd, this.close, this);

        HeroDermaModule.Ins.addListener(HeroDermaModuleEventType.DermaInfoUpdate, this.updateView2, this);
    }

    protected removeEvents(): void {
        this._operateBtn.removeListener(BtnEventType.OnTouchEnd, this._levelFun, this);
        HeroDermaModule.Ins.removeListener(HeroDermaModuleEventType.DermaInfoUpdate, this.updateView2, this);
        this._img_back.removeListener(BtnEventType.OnTouchEnd, this.close, this);

    }


    private _levelFun() {
        let loader = EntityDataLoader.Ins.getDataLoader(this._operateBtn.cost);
        if (loader.hasNum >= this._operateBtn.cost.num) {
            let info = HeroDermaModule.Ins.getDermaInfoByCode(this._curCode);
            HeroDermaProxy.Ins.HeroDermaUpLevelRequest({ uuid: info.uuid })
            this.close();
        }
        else {
            PopMgr.Ins.show(`${loader.name}不足`)
        }

    }



}
