import { ListView } from "../../component/ui/list/ListView";
import { HeroTransformLO } from "../../config/HeroTransformLO";
import { BaseItemType } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../hero/HeroModule";
import { HeroStarComponent } from "../hero/HeroStarComponent";
import { ToyTransformBreakViewAttrItem, IToyTransformBreakViewAttrItemData } from "../toyTransform/items/ToyTransformBreakViewAttrItem";
import { HeroTransformUtil } from "./utils/HeroTransformUtil";

export interface IHeroTransformBreakViewData {
    heroUuid: string,
    heroTransformLevel: number,     // 改造时的等级

    preLabel: string,
    nextLabel: string,
    closeCb?(): void,
    justNextLabel?: boolean,
}

@RefClass
export class HeroTransformBreakView extends BasePanel {

    private _listViewAttr: ListView;

    private _spineBreakLabel: GameSpine;
    private _spineStarFly:    GameSpine;
    private _spineHero:       GameSpine;

    private _lbPre:  GameLabel;
    private _lbNext: GameLabel;
    private _spriteArrow: GameSprite;

    private _toyStarItem: HeroStarComponent;




    private _data: IHeroTransformBreakViewData;
    public set data(data: IHeroTransformBreakViewData) {
        this._data = data;
    }
    public get data(): IHeroTransformBreakViewData {
        return this._data;
    }

	public constructor() {
		super();
		this.skinName = "heroTransform/prefabs/heroTransformBreakView";
	}

	public init(root: cc.Node): void {
		super.init(root);

        this._listViewAttr = this.ResBase.getComponent("listViewAttr", ListView);
        this._listViewAttr.setItemComponent(ToyTransformBreakViewAttrItem);
        
        this._spineBreakLabel = this.ResBase.getComponent("spineBreakLabel", GameSpine);
        this._spineStarFly    = this.ResBase.getComponent("spineStarFly",    GameSpine);
        this._spineHero       = this.ResBase.getComponent("spineHero",       GameSpine);

        this._lbPre  = this.ResBase.getComponent("labelPre",  GameLabel);
        this._lbNext = this.ResBase.getComponent("labelNext", GameLabel);
        this._spriteArrow = this.ResBase.getComponent("spriteArrow", GameSprite);

        this._toyStarItem = this.ResBase.getComponent("toyStarItem", HeroStarComponent);
	}

	public initRunData(): void {
		super.initRunData();
	}

	protected addEvents(): void {
		super.addEvents();
	}

	protected removeEvents(): void {
		super.removeEvents();
	}

	public updateView(arg?: IHeroTransformBreakViewData): void {
		super.updateView(arg);
        if (arg) this.data = arg;
        this._updateView();
	}

    private _updateView() {
        let heroInfo = HeroModule.Ins.getHero(this.data.heroUuid);
        let heroLoader = EntityDataLoader.Ins.getDataLoader({
            type: EEntityType_Common_Enum.EEntityTypeHero,
            code: heroInfo.code,
            uuid: heroInfo.uuid
        }) as HeroDataLoader;

        // 更新特效
        this._spineBreakLabel.source = `toyTransform/ui/breakView/spine/ui_tupochenggong_1_01/ui_tupochenggong_1_01`;
        this._spineBreakLabel.setLoadCompletedHandle(() => {
            let bone = this._spineBreakLabel.findBone(`biaoti`);
            if (bone) bone.active = false;
        });
        this._spineBreakLabel.play(`ui_tupochenggong_1_01`, false, true);

        this._spineStarFly.source = `toyTransform/ui/breakView/spine/ui_tupochenggong_1_02/ui_tupochenggong_1_02`;
        this._spineStarFly.play(`ui_tupochenggong_1_02`, true, true);

        // 设置图标
        this._spineHero.node.active = true;
        this._spineHero.node.scale = 0.6;
        this._spineHero.source = heroLoader.model;

        // 设置顶部文字
        let justNext = !!this.data.justNextLabel;
        this._lbPre.node.active = this._spriteArrow.node.active = !justNext;
        this._lbPre.string = this.data.preLabel;
        this._lbNext.string = this.data.nextLabel;

        // 显示属性
        let dataList: IToyTransformBreakViewAttrItemData[] = [];
        let nextCfg: HeroTransformLO = HeroTransformUtil.getHeroTransformNextCfg(heroInfo.code, this.data.heroTransformLevel);
        let nextAttrs = JSON.parse(nextCfg.attr);
        for (let i = 0; i < nextAttrs.length; i++) {
            let nextAttr = nextAttrs[i];
            let name = GeneralConfig.getAttrName(nextAttr[0]);
            let numStr = GeneralConfig.getAttrValueStr(nextAttr[0], nextAttr[1], 2);
            let data: IToyTransformBreakViewAttrItemData = {
                name: name,
                value: `+${numStr}`
            }
            dataList.push(data);
        }
        this._listViewAttr.dataProvider = dataList;

        // 显示中间星级
        this._toyStarItem.node.active = true;
        let renderLoader = heroLoader.getItemRenderData(BaseItemType.Normal);
        let starInfo = renderLoader.starInfo;
        this._toyStarItem.setData(starInfo.starLevel, starInfo.customStarImg, starInfo.customStarEffect);
    }

    public close() {
        super.close();
        if (this.data.closeCb) {
            this.data.closeCb();
        }
    }
}
