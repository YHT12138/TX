import { MagicalLO } from "../../../config/MagicalLO";
import { BaseItemType } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroStarComponent } from "../../hero/HeroStarComponent";


export interface MagicAwakeSuccess1ViewData {
    magical: Magical_GameDef_S2C
}


/**武器觉醒0到1弹窗界面 */
@RefClass
export class MagicAwakeSuccess1View extends BasePanel {
    private _lbToy: GameLabel;
    private _spriteToy: GameSprite;
    private _spineFinishLabel: GameSpine;
    private _spineStarFly: GameSpine;
    private _toyStarItem: HeroStarComponent;

    private _btnSure: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = 'magical/prefabs/magicAwakeSuccess1View'
    }

    protected init(root: cc.Node): void {
        super.init(root);
        this._btnSure = this.ResBase.getComponent("btnSure", CommonButtonComponent);
        this._lbToy = this.ResBase.getComponent("lbToy", GameLabel);
        this._spriteToy = this.ResBase.getComponent("spriteToy", GameSprite);
        this._spineFinishLabel = this.ResBase.getComponent("spineFinishLabel", GameSpine);
        this._spineStarFly = this.ResBase.getComponent("spineStarFly", GameSpine);
        this._toyStarItem = this.ResBase.getComponent("toyStarItem", HeroStarComponent);

    }

    protected addEvents(): void {
        this._btnSure.addListener(BtnEventType.OnTouchEnd, this.close, this);
    }
    protected removeEvents(): void {
        this._btnSure.removeListener(BtnEventType.OnTouchEnd, this.close, this);

    }


    public updateView(args: MagicAwakeSuccess1ViewData): void {
        let config = MagicalLO.get(args.magical.code);
        this._lbToy.string = config.name2;
        this._spriteToy.source = ResPathUtils.getShuzhiPath(config.icon2);
        this._spriteToy.node.scale = 2;


        let data: IEntityData = {
            type: EEntityType_Common_Enum.EEntityTypeMagical,
            code: args.magical.code,
            uuid: args.magical.uuid
        }
        let loader = EntityDataLoader.Ins.getDataLoader(data);
        // 显示中间星级
        this._toyStarItem.node.active = true;
        let renderLoader = loader.getItemRenderData(BaseItemType.Normal);
        let starInfo = renderLoader.starInfo;
        this._toyStarItem.setData(starInfo.starLevel, starInfo.customStarImg, starInfo.customStarEffect);

        // // 播放特效
        // this._spineFinishLabel.source = '';
        // this._spineFinishLabel.source = `toyTransform/ui/finishView/spine/ui_dachengjinjiang_1_01/ui_dachengjinjiang_1_01`;
        // this._spineFinishLabel.setLoadCompletedHandle(() => {
        //     let bone = this._spineFinishLabel.findBone(`biaoti_dachengjinjiang`);
        //     if (bone) bone.active = false;
        //     if (false) {
        //         let bone = this._spineFinishLabel.findBone(`huodechuanshishenqi`);
        //         if (bone) bone.active = false;
        //     } else {
        //         let bone = this._spineFinishLabel.findBone(`huodechuanshiwanju`);
        //         if (bone) bone.active = false;
        //     }
        // });
        // this._spineFinishLabel.play(`ui_dachengjinjiang_1_01`, false, true);

        // this._spineStarFly.source = `toyTransform/ui/finishView/spine/ui_dachengjinjiang_1_02/ui_dachengjinjiang_1_02`;
        // this._spineStarFly.play(`ui_dachengjinjiang_1_02`, true, true);
    }

}