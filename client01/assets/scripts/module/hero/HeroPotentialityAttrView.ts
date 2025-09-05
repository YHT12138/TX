import { RefClass } from "../../extension/basecore/RefDecorator";
import { ListView } from "../../component/ui/list/ListView";
import { BaseView } from "../../core/view/compoment/BaseView";
import { GameLabel } from "../../extension/game/GameLabel";
import { HeroModule } from "./HeroModule";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { HeroFosterLO } from "../../config/HeroFosterLO";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { HeroPotentialityAttrItem } from "../common/component/HeroPotentialityAttrItem";


@RefClass
export class HeroPotentialityAttrView extends BaseView {
    private _basicAttrList: ListView;
    private _touchNode: cc.Node;
    private _labTitle: GameLabel;

    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroPotentialityAttrView`;
    }


    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._labTitle = this.ResBase.getComponent("labTitle", GameLabel);
        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(HeroPotentialityAttrItem);
        this._touchNode = this.ResBase.getNode("touchNode");
    }

    protected addEvents(): void {
        super.addEvents();
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
    }

    public updateView(arg?: Hero_GameDef_S2C) {
        super.updateView(arg);

        let curHero: Hero_GameDef_S2C = arg;
        let lv: number = curHero.fosterLevel || 1;
        this._labTitle.string = `【潜能等级】 Lv.${lv}`;

        // 基础属性
        let basicListData: any[] = [];
        let heroFosterCfg = HeroModule.Ins.getHeroFosterCfg(curHero.code, lv);
        let forsterAttr: number[][] = JSON.parse(heroFosterCfg.fosterAttr);
        let temp: number = forsterAttr.length;
        forsterAttr = forsterAttr.concat(JSON.parse(heroFosterCfg.upgradeAttr));
        let curAttr = curHero.fosterAttr;
        let len: number = forsterAttr.length;

        for (let i = 0; i < len; i++) {
            let num: number = curAttr && curAttr[i + 1] ? curAttr[i + 1] : 0;
            let type: number = forsterAttr[i][0];
            basicListData.push({
                name: i < temp ? `${GeneralConfig.getAttrName(type)}上限：` : `${GeneralConfig.getAttrName(type)}：`,
                value: i < temp ? num : (forsterAttr[i][1] / 100 + "%"),
                addValue: i < temp ? `(上限${forsterAttr[i][1]})` : ``,
            })
        }
        this._basicAttrList.dataProvider = basicListData;
    }

}