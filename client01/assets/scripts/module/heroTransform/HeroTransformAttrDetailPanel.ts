import { ListView } from "../../component/ui/list/ListView";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { HeroModule } from "../hero/HeroModule";
import { HeroTransformModule } from "./HeroTransformModule";
import { HeroTransformUtil } from "./utils/HeroTransformUtil";

export interface IHeroTransformAttrDetailPanelData {
    heroUuid: string,
}

@RefClass
export class HeroTransformAttrDetailPanel extends BasePanel {

    private _basicAttrList: ListView;
    private _touchNode: cc.Node;
    private _specialAttrGroup: cc.Node;
    private _specialAttrList: ListView;

    /* ---------- ---------- 一些自用变量 part ---------- ---------- */

	private _data: IHeroTransformAttrDetailPanelData;
    public set data(data: IHeroTransformAttrDetailPanelData) { this._data = data; }
    public get data(): IHeroTransformAttrDetailPanelData { return this._data; }

    /* ---------- ---------- 生命周期函数相关 part ---------- ---------- */
	public constructor() {
		super();
		this.skinName = "heroTransform/prefabs/heroTransformAttrDetailPanel";
	}
	public init(root: cc.Node): void {
		super.init(root);

        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(HeroAttrItemComponent);

        this._touchNode = this.ResBase.getNode("touchNode");

        this._specialAttrGroup = this.ResBase.getNode("specialAttrGroup");
        this._specialAttrList = this.ResBase.getComponent("specialAttrList", ListView);
        this._specialAttrList.setItemComponent(HeroAttrItemComponent);
	}
	public initRunData(): void {
		super.initRunData();
	}
	protected addEvents(): void {
		super.addEvents();
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
	}
	protected removeEvents(): void {
		super.removeEvents();
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
	}
	public updateView(arg?: IHeroTransformAttrDetailPanelData): void {
		super.updateView(arg);
        if (arg) this.data = arg;
        this._updateView();
	}

    private _updateView() {
        let heroInfo = HeroModule.Ins.getHero(this.data.heroUuid);
        if (heroInfo == undefined) return console.error(i18n`无队士信息`);
        let heroTransformInfo = HeroTransformModule.Ins.getHeroTransformInfo(this.data.heroUuid);
        if (heroTransformInfo == undefined) return console.error(i18n`无队士信息`);
        let transformLevel = heroTransformInfo.transformLevel ?? 0;
        let allBasicAttrs: { [type: number]: number } = {};
        let allSpecialAttrs: { [type: number]: number } = {};
        for (let i = 0; i <= transformLevel; ++i) {
            let heroTransformCfg = HeroTransformUtil.getHeroTransformCurCfg(heroInfo.code, i);
            if (heroTransformCfg) {
                let attrCfgs: number[][] = JSON.parse(heroTransformCfg.attr);
                let isSpecial = !!heroTransformCfg.type;
                for (let j = 0; j < attrCfgs.length; ++j) {
                    let attr = attrCfgs[j];
                    let type = attr[0];
                    let value = attr[1];
                    if (isSpecial) {
                        if (allSpecialAttrs[type] == undefined) {
                            allSpecialAttrs[type] = GeneralConfig.denominator + value;
                        } else {
                            let ratio = value / GeneralConfig.denominator + 1;
                            allSpecialAttrs[type] *= ratio;
                        }
                    } else {
                        if (allBasicAttrs[type] == undefined) allBasicAttrs[type] = 0;
                        allBasicAttrs[type] += value;
                    }
                }
            }
        }

        // 基础属性
        let basicListData: IHeroAttrItemComponentData[] = [];
        for (let type in allBasicAttrs) {
            let value = allBasicAttrs[type];
            basicListData.push({
                type: +type,
                value: value ?? 0,
                toFixed: 2
            });
        }
        this._basicAttrList.dataProvider = basicListData;

        let specialListData: IHeroAttrItemComponentData[] = [];
        for (let type in allSpecialAttrs) {
            let value = allSpecialAttrs[type] - GeneralConfig.denominator;
            specialListData.push({
                type: +type,
                value: value ?? 0,
                toFixed: 0
            });
        }
        this._specialAttrList.dataProvider = specialListData;
        this._specialAttrGroup.active = specialListData.length > 0;
    }
}
