/*
 * @Author: lmx 
 * @Date: 2023-10-25 13:57:40 
 * @Last Modified by: lmx
 * @Last Modified time: 2023-10-27 16:43:41
 */
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { ListView } from "../../component/ui/list/ListView";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "./items/HeroUpgradeAttrItem";
import { HeroModule } from "./HeroModule";
import { HeroFosterLO } from "../../config/HeroFosterLO";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroProxy } from "../../proxy/proxy/HeroProxy";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { CommonModule } from "../common/CommonModule";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { HeroFosterUpGradeR_Hero_S2C } from "../../proxy/proto/HeroProto";
import { HeroUpPotentialitySuccessView } from "./HeroUpPotentialitySuccessView";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";



@RefClass
export class HeroPotentialityLevelView extends BasePanel {

    private _upSectionButton: ColorCostBtnComponent;
    private _listAttr: ListView;

    // private _uuid: string;
    private _curHero: Hero_GameDef_S2C;

    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroPotentialityLevelView`;
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node): void {
        super.init(root);

        this._upSectionButton = this.ResBase.getComponent("upSectionButton", ColorCostBtnComponent);

        this._listAttr = this.ResBase.getComponent("listAttr", ListView);
        this._listAttr.setItemComponent(HeroUpgradeAttrItem);
    }

    public updateView(args: Hero_GameDef_S2C): void {
        super.updateView(args);
        this._curHero = args;

        let lv: number = this._curHero.fosterLevel || 1;
        let heroFosterCfg = HeroModule.Ins.getHeroFosterCfg(this._curHero.code, lv);
        let upgradeCosts: number[] = JSON.parse(heroFosterCfg.upgradeCosts)[0];

        if (upgradeCosts) {
            let dataLevel: IEntityData = {
                type: upgradeCosts[0],
                code: upgradeCosts[1],
                num: upgradeCosts[2],
            }
            this._upSectionButton.cost = dataLevel;
        }


        let dataList: IHeroUpgradeAttrItemData[] = [];
        dataList.push({ name: i18n("品阶："), leftAttr: lv, rightAttr: lv + 1, showBackground: true });

        let forsterAttr: number[][] = JSON.parse(heroFosterCfg.fosterAttr);
        let temp: number = forsterAttr.length;
        forsterAttr = forsterAttr.concat(JSON.parse(heroFosterCfg.upgradeAttr));

        let nextHeroCfg = HeroModule.Ins.getHeroFosterCfg(this._curHero.code, lv + 1);
        let nextHeroAttr: number[][] = JSON.parse(nextHeroCfg.fosterAttr);
        nextHeroAttr = nextHeroAttr.concat(JSON.parse(nextHeroCfg.upgradeAttr));

        let len: number = nextHeroAttr.length;
        for (let i = 0; i < len; i++) {
            let type: number = nextHeroAttr[i][0];
            let leftAttr = forsterAttr[i] && forsterAttr[i][1] ? forsterAttr[i][1] : 0;
            dataList.push({
                name: i < temp ? `${GeneralConfig.getAttrName(type)}上限：` : `${GeneralConfig.getAttrName(type)}：`,
                leftAttr: i < temp ? leftAttr : leftAttr / 100, //GeneralConfig.getAttrValue(type, forsterAttr[i][1]),
                leftAttrSuffix: GeneralConfig.getAttrSuffix(type),
                rightAttr: i < temp ? nextHeroAttr[i][1] : nextHeroAttr[i][1] / 100,
                rightAttrSuffix: GeneralConfig.getAttrSuffix(type),
                showBackground: i % 2 == 1,
            });
        }
        this._listAttr.dataProvider = dataList;
    }

    private _onUpSectionBtnClick(): void {


        if (HeroModule.Ins.isHeroInResetState(this._curHero.uuid)) {
			return;
		}

        let cost = this._upSectionButton?.cost;
        if (EntityDataLoader.Ins.checkEnough([[cost?.type, cost?.code, cost?.num]], true)) {
            HeroProxy.Ins.HeroFosterUpGradeRequest({ uuid: this._curHero?.uuid }, [
                (s2c: HeroFosterUpGradeR_Hero_S2C) => {
                    if (!s2c.err) {
                        this.close();
                        UIMgr.Ins.open(HeroUpPotentialitySuccessView, UILayerType.View, HeroModule.Ins.getHero(this._curHero.uuid));
                    }
                },
            ]);


        }
    }

    protected addEvents(): void {
        this._upSectionButton.addListener(BtnEventType.OnTouchTap, this._onUpSectionBtnClick, this);
        CommonModule.Ins.addListener(CommonModuleEventType.ItemAccessJump, this.close, this);
    }

    protected removeEvents(): void {
        this._upSectionButton.removeListener(BtnEventType.OnTouchTap, this._onUpSectionBtnClick, this);
        CommonModule.Ins.removeListener(CommonModuleEventType.ItemAccessJump, this.close, this);
    }
}