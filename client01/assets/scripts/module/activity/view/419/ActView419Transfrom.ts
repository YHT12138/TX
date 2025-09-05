import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { BTN_COLOR, BaseItemType } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";

import { GameLabel } from "../../../../extension/game/GameLabel";
import { DoCommonOperation_Activity_C2S } from "../../../../proxy/proto/ActivityProto";
import { EAttrType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { ColorCostBtnComponent } from "../../../common/component/ColorCostBtnComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { HeroDataLoader } from "../../../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../../../hero/HeroModule";
import { HeroStarComponent } from "../../../hero/HeroStarComponent";
import { EHeroEventType } from "../../../hero/types/EHeroEventType";
import { ActivityModule } from "../../ActivityModule";

export interface ActView419TransfromData {
    oldInfo: Hero_GameDef_S2C,
    cost: number[][]
    useFun(oldHero: Hero_GameDef_S2C, newHero: Hero_GameDef_S2C): Function
    c2s: DoCommonOperation_Activity_C2S
}

@RefClass
export class ActView419Transfrom extends BasePanel {
    private _gp_oldHero: cc.Node;
    private _gp_newHero: cc.Node;

    private _btn_preview: ColorCostBtnComponent;

    private _gp_attr: cc.Node;
    private _oldInfo: Hero_GameDef_S2C
    private _newInfo: Hero_GameDef_S2C
    private _viewData: ActView419TransfromData = undefined;
    private _cost;

    private _proxyCb: boolean;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/419/ActView419Transfrom`
    }

    protected init(root: cc.Node): void {
        super.init(root)
        this._gp_oldHero = this.ResBase.getNode("gp_oldHero");
        this._gp_newHero = this.ResBase.getNode("gp_newHero");

        this._btn_preview = this.ResBase.getComponent("btn_preview", ColorCostBtnComponent);
        this._gp_attr = this.ResBase.getNode("gp_attr");

    }

    public initRunData(args?: ActView419TransfromData): void {
        this._viewData = args;
        if (args) {
            this._cost = args.cost
            let data: IEntityData = {
                type: this._cost[0][0],
                code: this._cost[0][1],
                num: this._cost[0][2],
            }
            this._oldInfo = args.oldInfo
            this._btn_preview.btnColor = BTN_COLOR.YELLOW
            this._btn_preview.cost = data;
            this._btn_preview.label.string = i18n("转 换")

            this._proxyCb = false;
            args.c2s && ActivityModule.Ins.doCommonOperation(args.c2s);

        }
    }

    private updateInfo(target: any, args: any) {
        this._proxyCb = true;

        let info = args
        this._newInfo = info[0][0]
        // let heroAvator = HeroModule.Ins.getAvatorFromCode(this._newInfo.code)
        let leftBaseComp = this._gp_newHero.children[0].getComponent(BaseItem);
        leftBaseComp.data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: info.code, originData: this._newInfo }
        leftBaseComp.isShowNameLabel = true;

        let gp = this._gp_attr.children[0]
        let star = gp.children[3].getComponent(HeroStarComponent)
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._newInfo.code, uuid: this._newInfo.uuid, originData: this._newInfo }) as HeroDataLoader;
        star.data = loader.getItemRenderData(BaseItemType.Normal).starInfo
        let attrsNew = this._newInfo.attr || new Dictionary()
        let attrTypes = [EAttrType_Battle_Enum.Atk, EAttrType_Battle_Enum.Life, EAttrType_Battle_Enum.Defence, EAttrType_Battle_Enum.Speed]
        for (let i = 0; i < attrTypes.length; i++) {
            let attrType = attrTypes[i]
            let gp = this._gp_attr.children[i + 1]

            {
                let lb_attr = gp.children[2].getComponent(GameLabel)
                let attr = GeneralConfig.getAttrValue(attrType, attrsNew.getValue(attrType) || 0)
                lb_attr.string = NumberFormatUtils.formatNumStyle1(attr)

            }
        }

        // let oldHeroAvator = HeroModule.Ins.getAvatorFromCode(this._oldInfo.code)
        let rightBaseComp = this._gp_oldHero.children[0].getComponent(BaseItem);
        rightBaseComp.data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: this._oldInfo.code, originData: this._oldInfo }
        rightBaseComp.isShowNameLabel = true;
        let attrsOld = this._oldInfo.attr || new Dictionary()

        let gps = this._gp_attr.children[0]

        let starLeft = gps.children[1].getComponent(HeroStarComponent)
        let loaderLeft = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._oldInfo.code, uuid: this._oldInfo.uuid, originData: this._oldInfo }) as HeroDataLoader;
        starLeft.data = loaderLeft.getItemRenderData(BaseItemType.Normal).starInfo

        let attrTypesLeft = [EAttrType_Battle_Enum.Atk, EAttrType_Battle_Enum.Life, EAttrType_Battle_Enum.Defence, EAttrType_Battle_Enum.Speed]
        for (let i = 0; i < attrTypesLeft.length; i++) {
            let attrType = attrTypesLeft[i]
            let gps = this._gp_attr.children[i + 1]
            {
                let lb_attr = gps.children[1].getComponent(GameLabel)
                let attr = GeneralConfig.getAttrValue(attrType, attrsOld.getValue(attrType) || 0)
                lb_attr.string = NumberFormatUtils.formatNumStyle1(attr)
            }
        }

    }

    protected addEvents() {
        this._btn_preview.addListener(BtnEventType.OnTouchTap, this._onBtnConfirmTap, this)

        HeroModule.Ins.addListener(EHeroEventType.HeroPreview, this.updateInfo, this);
    }
    protected removeEvents() {
        this._btn_preview.removeListener(BtnEventType.OnTouchTap, this._onBtnConfirmTap, this)

        HeroModule.Ins.removeListener(EHeroEventType.HeroPreview, this.updateInfo, this);
    }




    private _onBtnConfirmTap() {
        if (!this._proxyCb) return;

        let itemData: IEntityData = {
            type: this._cost[0][0],
            code: this._cost[0][1],
            num: this._cost[0][2],
        }
        let loaderInfo = EntityDataLoader.Ins.getDataLoader(itemData)
        if (loaderInfo.hasNum < this._cost[0][2]) {
            PopMgr.Ins.show(i18n("道具不足"));
            return;
        }


        this.close()
        if (this._viewData.useFun) {
            this._viewData.useFun(this._oldInfo, this._newInfo);
        }
    }
}