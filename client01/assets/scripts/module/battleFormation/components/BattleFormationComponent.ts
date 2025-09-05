/*
 * @Author: yg
 * @Date: 2022/09/22
 * @Description: 多队伍战斗阵容设置组件
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroFormationView, IHeroFormationViewData } from "../../hero/HeroFormationView";
import { BattleTeamModule } from "../../battleTeam/BattleTeamModule";
import { BattleTeamUtil } from "../../battleTeam/utils/BattleTeamUtil";
import { BattleTeamModuleEventType } from "../../battleTeam/types/BattleTeamModuleEventType";

const { ccclass, property } = cc._decorator;

@ccclass
export class BattleFormationComponent extends BaseComponent {
    @property(CommonButtonComponent)
    public formationBtn: CommonButtonComponent = undefined;
    @property(GameSprite)
    public teamNameBg: GameSprite = undefined;
    @property(cc.Label)
    public teamName: cc.Label = undefined;

    private _moduleId: MODULE_Common_Enum;
    public get moduleId(): MODULE_Common_Enum {
        return this._moduleId;
    }
    public set moduleId(value: MODULE_Common_Enum) {
        this._moduleId = value;
        this._updateState();
    }

    private _notShowUseInfo: boolean = false;
    public get notShowUseInfo(): boolean {
        return this._notShowUseInfo;
    }
    public set notShowUseInfo(value: boolean) {
        this._notShowUseInfo = value;
        this._updateState();
    }

    private _customClickFunc: () => any;
    public setCustomClickFunc(func?: () => any): void {
        this._customClickFunc = func;
    }

    private _updateState(): void {
        let moduleId = this.moduleId;
        if (!this.notShowUseInfo && moduleId && BattleTeamUtil.isBattleTeamModuleUnlock(moduleId, false)) {
            let teamId = BattleTeamModule.Ins.getTeamId(moduleId);
            if (teamId != BattleTeamModule.Ins.MainTeamId) {
                //this.teamNameBg.node.active = true;
                this.teamName.node.active = true;
                this.teamName.string = i18n`${teamId}队`;
            } else {
                //this.teamNameBg.node.active = false;
                this.teamName.node.active = false;
            }
        } else {
            //this.teamNameBg.node.active = false;
            this.teamName.node.active = false;
        }
    }

    public start(): void {
        this._updateState();
    }

    public onEnable(): void {
        this.formationBtn.addListener(BtnEventType.OnTouchTap, this._onFormationClick, this);

        BattleTeamModule.Ins.addListener(BattleTeamModuleEventType.ModuleTeamInfoUpdate, this._onModuleTeamInfoUpdate, this);
    }

    public onDisable(): void {
        this.formationBtn.removeListener(BtnEventType.OnTouchTap, this._onFormationClick, this);

        BattleTeamModule.Ins.removeListener(BattleTeamModuleEventType.ModuleTeamInfoUpdate, this._onModuleTeamInfoUpdate, this);
    }

    private _onFormationClick(): void {
        if (this._customClickFunc) {
            this._customClickFunc();
        } else {
            let param: IHeroFormationViewData = {
                moduleId: this.moduleId,
                notShowUseInfo: this.notShowUseInfo,
            }
            UIMgr.Ins.open(HeroFormationView, UILayerType.View, param);
        }
    }

    private _onModuleTeamInfoUpdate(): void {
        this._updateState();
    }
}