/*
 * @Author: yg
 * @Date: 2023/07/24
 * @Description: 职业塔解锁界面
 */

import { ConstLO } from "../../../config/ConstLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { ChampionView } from "../../champion/ChampionView";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ITowerEntranceViewData, TowerEntranceView } from "./TowerEntranceView";

export interface IProfTowerUnlockViewData {
    
}

@RefClass
export class ProfTowerUnlockView extends BasePanel {
    private _tipsTxt: cc.RichText;
    private _openBtn: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = "profTower/prefabs/profTowerUnlockView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tipsTxt = this.ResBase.getComponent("tipsTxt", cc.RichText);
        this._openBtn = this.ResBase.getComponent("openBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._openBtn.addListener(BtnEventType.OnTouchTap, this._onOpenBtnClick, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._openBtn.removeListener(BtnEventType.OnTouchTap, this._onOpenBtnClick, this);
    }

    public updateView(arg?: IProfTowerUnlockViewData): void {
        super.updateView(arg);
        this._tipsTxt.string = i18n(ConstLO.get('ProfPagodaTips')?.constValue ?? '');
    }

    private _onOpenBtnClick(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign);
        let param: ITowerEntranceViewData = {
            showCloudEffect: true,
        }
        UIMgr.Ins.open(TowerEntranceView, UILayerType.FullScreen, param);
        UIMgr.Ins.close(ChampionView);
        this.close();
    }
}