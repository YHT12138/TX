/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-08-01 14:32:08
 * @LastEditors: yf
 * @LastEditTime: 2023-08-08 16:45:59
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ConstLO } from "../../../config/ConstLO";
import { HeroLO } from "../../../config/HeroLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonTipsDialog } from "../../common/view/CommonTipsDialog";
import { HeroUtils } from "../utils/HeroUtils";

@RefClass
export class HeroVoidUnbindPanel extends BasePanel {
    private _gp_oldHero: cc.Node;
    private _gp_newHero: cc.Node;
    private _btn_confirm: ColorCostBtnComponent;
    private _btn_cancel: CommonButtonComponent;


    private _oldInfo: Hero_GameDef_S2C
    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroVoid/heroVoidUnbindPanel`
    }

    protected init(root: cc.Node): void {
        super.init(root)
        this._gp_oldHero = this.ResBase.getNode("gp_oldHero");
        this._gp_newHero = this.ResBase.getNode("gp_newHero");
        this._btn_confirm = this.ResBase.getComponent("btn_confirm", ColorCostBtnComponent);
        this._btn_cancel = this.ResBase.getComponent("btn_cancel", CommonButtonComponent);
    }

    public initRunData(args?: any): void {
        if (args) {
            this._oldInfo = args.oldInfo
        }

        let costs = JSON.parse(ConstLO.get(`VoidHeroUnbindCosts`).constValue)
        this._btn_confirm.cost = { type: costs[0][0], code: costs[0][1], num: costs[0][2] }
    }

    public updateView(args: any): void {
        {
            let info = this._oldInfo
            this._gp_oldHero.children[0].getComponent(BaseItem).isShowNameLabel = true
            this._gp_oldHero.children[0].getComponent(BaseItem).data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: info.code, originData: info }
        }
        {
            let info = this._oldInfo
            this._gp_newHero.children[0].getComponent(BaseItem).isShowNameLabel = true
            let subType = HeroLO.get(this._oldInfo.code).subType
            let star1Code = 0
            HeroLO.store.foreach((key, value) => {
                if (star1Code) return
                if (value.subType == subType && value.initStar == 0) {
                    star1Code = value.code
                }
            })
            this._gp_newHero.children[0].getComponent(BaseItem).data = {
                type: EEntityType_Common_Enum.EEntityTypeHero, code: info.code, originData: {
                    uuid: info.uuid,
                    code: star1Code,
                    level: info.level,
                    exp: 0,
                    attr: undefined,
                    pos: info.pos,
                    starLevel: 1,
                    skillList: undefined,
                    sectionLevel: info.sectionLevel,
                    fightCap: 0,
                    awakeLevel: 0,
                    originalUuid: "",
                    haloAttr: undefined,
                    dermaCode: 0,
                    isLocked: false,
                    version: 0,
                    isDead: false,
                    transformLevel: 0,
                    transformBuffList: undefined,
                    fishTankLevel: info.fishTankLevel,
                    boundHeroUuid: ""
                }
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
        let costs = JSON.parse(ConstLO.get(`VoidHeroUnbindCosts`).constValue)
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
            costTips: i18n("解除传说队士的绑定"),
            cost: costs,
            clickCB: (ret) => {
                if (ret.type === 1) {
                    HeroProxy.Ins.UnbindVoidHeroRequest({ voidHeroUuid: this._oldInfo.uuid, })
                    this.close()
                }
            },
        });

    }
}