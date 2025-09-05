
import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { BaseItemType } from "../../core/constant/ClientEnum";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C, Magical_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroArtifactDataLoader } from "../common/entites/loader/HeroArtifactDataLoader";
import { MagicalDataLoader } from "../common/entites/loader/MagicalDataLoader";
import { HeroStarComponent } from "../hero/HeroStarComponent";

export interface IToyTransformFinishViewData {
    transformInfo: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C
    closeCb?(): void
}

@RefClass
export class ToyTransformFinishView extends BasePanel {

    private _btnSure: CommonButtonComponent;
    private _spriteToy: GameSprite;
    private _lbToy: GameLabel;
    private _spineFinishLabel: GameSpine;
    private _spineStarFly: GameSpine;
    
    private _toyStarItem: HeroStarComponent;


    private _data: IToyTransformFinishViewData;
    public set data(data: IToyTransformFinishViewData) {
        this._data = data;
    }
    public get data(): IToyTransformFinishViewData {
        return this._data;
    }

	public constructor() {
		super();
		this.skinName = "toyTransform/prefabs/toyTransformFinishView";
	}

	public init(root: cc.Node): void {
		super.init(root);
        this._btnSure = this.ResBase.getComponent("btnSure", CommonButtonComponent);
        this._spriteToy = this.ResBase.getComponent("spriteToy", GameSprite);
        this._lbToy = this.ResBase.getComponent("lbToy", GameLabel);
        this._spineFinishLabel = this.ResBase.getComponent("spineFinishLabel", GameSpine);
        this._spineStarFly = this.ResBase.getComponent("spineStarFly", GameSpine);

        this._toyStarItem = this.ResBase.getComponent("toyStarItem", HeroStarComponent);
	}

	public initRunData(): void {
		super.initRunData();
	}

	protected addEvents(): void {
		super.addEvents();
        this._btnSure.addListener(BtnEventType.OnTouchTap, this._onClickSure, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
        this._btnSure.removeListener(BtnEventType.OnTouchTap, this._onClickSure, this);
	}

	public updateView(arg?: IToyTransformFinishViewData): void {
		super.updateView(arg);
        if (arg) this.data = arg;
        this._updateView();
	}

    private _updateView() {
        let transformInfo = this.data.transformInfo;
        let isToy = transformInfo instanceof HeroArtifact_GameDef_S2C;
        let data: IEntityData = {
            type: isToy ? EEntityType_Common_Enum.EEntityTypeHeroArtifact : EEntityType_Common_Enum.EEntityTypeMagical,
            code: transformInfo.code,
            uuid: transformInfo.uuid
        }
        let loader = EntityDataLoader.Ins.getDataLoader(data) as MagicalDataLoader | HeroArtifactDataLoader;

        // 播放特效
        this._spineFinishLabel.source = '';
        this._spineFinishLabel.source = `toyTransform/ui/finishView/spine/ui_dachengjinjiang_1_01/ui_dachengjinjiang_1_01`;
        this._spineFinishLabel.setLoadCompletedHandle(() => {
            let bone = this._spineFinishLabel.findBone(`biaoti_dachengjinjiang`);
            if (bone) bone.active = false;
            if (isToy) {
                let bone = this._spineFinishLabel.findBone(`huodechuanshishenqi`);
                if (bone) bone.active = false;
            } else {
                let bone = this._spineFinishLabel.findBone(`huodechuanshiwanju`);
                if (bone) bone.active = false;
            }
        });
        this._spineFinishLabel.play(`ui_dachengjinjiang_1_01`, false, true);

        this._spineStarFly.source = `toyTransform/ui/finishView/spine/ui_dachengjinjiang_1_02/ui_dachengjinjiang_1_02`;
        this._spineStarFly.play(`ui_dachengjinjiang_1_02`, true, true);

        // 设置图标
        this._spriteToy.source = loader.icon2;
        this._spriteToy.scale = 2;

        // 显示风物志名称
        this._lbToy.string = loader.name;

        // 显示中间星级
        this._toyStarItem.node.active = true;
        let renderLoader = loader.getItemRenderData(BaseItemType.Normal);
        let starInfo = renderLoader.starInfo;
        this._toyStarItem.setData(starInfo.starLevel, starInfo.customStarImg, starInfo.customStarEffect);
    }

    private _onClickSure() {
        this.close();
    }

    public close() {
        super.close();
        if (this.data.closeCb) {
            this.data.closeCb();
        }
    }
}
