/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-08-01 14:32:08
 * @LastEditors: yf
 * @LastEditTime: 2023-08-22 16:58:38
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { BaseItemType } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { EAttrType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroStarComponent } from "../HeroStarComponent";

@RefClass
export class HeroVoidBindPreviewPanel extends BasePanel {
    private _gp_oldHero: cc.Node;
    private _gp_newHero: cc.Node;
    private _btn_cancel: CommonButtonComponent;
    private _btn_confirm: CommonButtonComponent;

    private _gp_attr: cc.Node;



    private _oldInfo: Hero_GameDef_S2C
    private _newInfo: Hero_GameDef_S2C
    private _bindUuid = ""
    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroVoid/heroVoidBindPreViewPanel`
    }

    protected init(root: cc.Node): void {
        super.init(root)
        this._gp_oldHero = this.ResBase.getNode("gp_oldHero");
        this._gp_newHero = this.ResBase.getNode("gp_newHero");
        this._btn_cancel = this.ResBase.getComponent("btn_cancel", CommonButtonComponent);
        this._btn_confirm = this.ResBase.getComponent("btn_confirm", CommonButtonComponent)
        this._gp_attr = this.ResBase.getNode("gp_attr");

    }

    public initRunData(args?: any): void {
        if (args) {
            this._oldInfo = args.oldInfo
            this._newInfo = args.newInfo
            this._bindUuid = args.bindUuid
        }
    }

    public updateView(args: any): void {
        {
            let info = this._oldInfo
            this._gp_oldHero.children[0].getComponent(BaseItem).isShowNameLabel = true
            this._gp_oldHero.children[0].getComponent(BaseItem).data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: info.code, originData: info }
        }
        {
            let info = this._newInfo
            this._gp_newHero.children[0].getComponent(BaseItem).isShowNameLabel = true
            this._gp_newHero.children[0].getComponent(BaseItem).data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: info.code, originData: info }
        }

        let attrsOld = this._oldInfo.attr || new Dictionary()
        let attrsNew = this._newInfo.attr || new Dictionary()

        {
            let gp = this._gp_attr.children[0]
            {
                let star = gp.children[1].getComponent(HeroStarComponent)
                let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._oldInfo.code, uuid: this._oldInfo.uuid, originData: this._oldInfo }) as HeroDataLoader;
                star.data = loader.getItemRenderData(BaseItemType.Normal).starInfo
            }
            {
                let star = gp.children[3].getComponent(HeroStarComponent)
                let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._newInfo.code, uuid: this._newInfo.uuid, originData: this._newInfo }) as HeroDataLoader;
                star.data = loader.getItemRenderData(BaseItemType.Normal).starInfo
            }
        }


        let attrTypes = [EAttrType_Battle_Enum.Atk, EAttrType_Battle_Enum.Life, EAttrType_Battle_Enum.Defence, EAttrType_Battle_Enum.Speed]
        for (let i = 0; i < attrTypes.length; i++) {
            let attrType = attrTypes[i]
            let gp = this._gp_attr.children[i + 1]
            {
                let lb_attr = gp.children[1].getComponent(GameLabel)
                let attr = GeneralConfig.getAttrValue(attrType, attrsOld.getValue(attrType) || 0)
                lb_attr.string = NumberFormatUtils.formatNumStyle1(attr)
            }
            {
                let lb_attr = gp.children[2].getComponent(GameLabel)
                let attr = GeneralConfig.getAttrValue(attrType, attrsNew.getValue(attrType) || 0)
                lb_attr.string = NumberFormatUtils.formatNumStyle1(attr)
            }

        }

    }

    protected addEvents() {
        this._btn_confirm.addListener(BtnEventType.OnTouchTap, this._onBtnConfirmTap, this)
        this._btn_cancel.addListener(BtnEventType.OnTouchTap, this._onBtnCancelTap, this)
    }
    protected removeEvents() {
        this._btn_confirm.removeListener(BtnEventType.OnTouchTap, this._onBtnConfirmTap, this)
        this._btn_cancel.removeListener(BtnEventType.OnTouchTap, this._onBtnCancelTap, this)
    }


    private _onBtnCancelTap() {
        this.close()
    }

    private _onBtnConfirmTap() {
        // let costs = JSON.parse(ConstLO.get(`VoidHeroUnbindCosts`).constValue)
        HeroProxy.Ins.BindVoidHeroRequest({ voidHeroUuid: this._oldInfo.uuid, boundHeroUuid: this._bindUuid })
        this.close()
        // UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
        //     commonTips: i18n("绑定传说队士，两个不可一起上阵"),
        //     clickCB: (ret) => {
        //         if (ret.type === 1) {
        //         }
        //     },
        // });
    }
}