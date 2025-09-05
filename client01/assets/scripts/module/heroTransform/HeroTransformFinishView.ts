import { BaseItemType } from "../../core/constant/ClientEnum";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { RoleSpine } from "../../extension/game/RoleSpine";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { HeroStarComponent } from "../hero/HeroStarComponent";

export interface IHeroTransformFinishViewData {
    heroInfo: Hero_GameDef_S2C
    closeCb?(heroInfo: Hero_GameDef_S2C): void
}

@RefClass
export class HeroTransformFinishView extends BasePanel {

    private _btnSure: CommonButtonComponent;
    private _spineHero: RoleSpine;
    private _lbToy: GameLabel;
    private _spineFinishLabel: GameSpine;
    private _spineStarFly: GameSpine;

    private _data: IHeroTransformFinishViewData;
    public set data(data: IHeroTransformFinishViewData) {
        this._data = data;
    }
    public get data(): IHeroTransformFinishViewData {
        return this._data;
    }

	public constructor() {
		super();
		this.skinName = "heroTransform/prefabs/heroTransformFinishView";
	}

	public init(root: cc.Node): void {
		super.init(root);
        this._btnSure = this.ResBase.getComponent("btnSure", CommonButtonComponent);
        this._spineHero = this.ResBase.getComponent("spineHero", RoleSpine);
        this._lbToy = this.ResBase.getComponent("lbToy", GameLabel);
        this._spineFinishLabel = this.ResBase.getComponent("spineFinishLabel", GameSpine);
        this._spineStarFly = this.ResBase.getComponent("spineStarFly", GameSpine);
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

	public updateView(arg?: IHeroTransformFinishViewData): void {
		super.updateView(arg);
        if (arg) this.data = arg;
        this._updateView();
	}

    private _updateView() {
        let heroInfo = this.data.heroInfo;
        let heroLoader = EntityDataLoader.Ins.getDataLoader({
            type: EEntityType_Common_Enum.EEntityTypeHero,
            code: heroInfo.code,
            uuid: heroInfo.uuid
        }) as HeroDataLoader;

        // 播放特效
        this._spineFinishLabel.source = `toyTransform/ui/finishView/spine/ui_dachengjinjiang_1_01/ui_dachengjinjiang_1_01`;
        this._spineFinishLabel.setLoadCompletedHandle(() => {
            let bone = this._spineFinishLabel.findBone(`huodechuanshiwanju`);
            if (bone) bone.active = false;
            let bone2 = this._spineFinishLabel.findBone(`huodechuanshishenqi`);
            if (bone2) bone2.active = false;
        });
        this._spineFinishLabel.play(`ui_dachengjinjiang_1_01`, false, true);

        this._spineStarFly.source = `toyTransform/ui/finishView/spine/ui_dachengjinjiang_1_02/ui_dachengjinjiang_1_02`;
        this._spineStarFly.play(`ui_dachengjinjiang_1_02`, true, true);

        // 设置模型
        this._spineHero.source = heroLoader.model;

        // 显示宠物名称
        this._lbToy.string = heroLoader.name;
    }

    private _onClickSure() {
        this.close();
    }

    public close() {
        super.close();
        if (this.data.closeCb) {
            this.data.closeCb(this.data.heroInfo);
        }
    }
}
