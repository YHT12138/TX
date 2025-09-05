import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { IBTPlayerObjts } from "../../../../core/behavior_tree/componets/render/IBTPlayerObj";
import { List } from "../../../../extension/basecore/List";
import { BattleData, BattleTeamData, BattleEntityData } from "../../data/BattleDataDefine";
import { BattleHUD } from "../BattleHUD";
import { IBattleWidget } from "./IBattleWidget";

const { ccclass, requireComponent, property} = cc._decorator;

/**
 * 基础组件
 * @export
 * @class BattleBaseWidget
 * @extends {BattleBaseWidget}
 */
@ccclass
export abstract class BattleBaseWidget extends BaseComponent implements IBattleWidget, IBTPlayerObjts {

    @property(cc.Node)
    hud: cc.Node = undefined;

    private _nodeEnable: boolean = false;

    protected onLoad(): void {
        if(!this.hud){
            console.warn("未指定HUD");
        }else{
            let hud = this.hud.getComponent(BattleHUD);
            hud.addBattleWidget(this);
        }
    }

    protected onEnable(): void {
        this._nodeEnable = true;
        this.onEnter();
    }

    protected onDisable(): void {
        this.onExit();
        this._nodeEnable = false;
    }

    protected get isEnable(): boolean{
        return this._nodeEnable;
    }

    protected onEnter(): void{}
    protected onExit(): void{}

    public play(){};
    public pause() {};
    public onBattleDataChanged(battleData: BattleData) {};
    public onTeamInfoChanged(teamDatas: List<BattleTeamData>) {};
    public onEntitiesDataChanged( entityDatas: List<BattleEntityData> ) {};
    public onDamaged(idx: number, sourceID: number, entityID: number, pos: cc.Vec3, skillID: number, value: number, status: number, buffType: number) {};
    public onDead(entityID: number, status: number) {};
    public onEntityStartAction(entityID: number) {};
    public onEntityFinishAction(entityID: number) {};
    public reset(){};
    public clear(){};
    public onBattleEnd(){};

    private _timeScale: number = 1;
    public setTimeScale(value: number) {
        this._timeScale = value;
    };
    public get timeScale(): number{
        return this._timeScale;
    }

    private _isBackground: boolean = false;
    public onBackgroundStatusChanged(v: boolean): void {
        this._isBackground = v;
    }
    public get isBackground() : boolean{
        return this._isBackground;
    }
}
