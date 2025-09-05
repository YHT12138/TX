import { GameSprite } from "../../../../extension/game/GameSprite";
import { BattleData } from "../../data/BattleDataDefine";
import { BATTLE_DEFAULT_TIME_SCALE } from "../../define/BattleClientDef";
import { BattlePathUtils } from "../../utils/BattlePathUtils";
import { BattleBaseWidget } from "./BattleBaseWidget";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleWidget1")
export class BattleWidget1 extends BattleBaseWidget {

    @property(cc.Label)
	RuondLabel: cc.Label = undefined;

	@property(GameSprite)
	Sprite_speed: GameSprite = undefined;

    private _data: BattleData =  undefined;
    private _speed: number = 1;

    protected onEnter(): void {
        this._cacheSpeed = -1;
        this._update();
    }

    private _cacheSpeed: number = -1;
    _update() {
        if (this.isEnable && this._data ) {
            if (this.RuondLabel) {
                let roundTxt = i18n`回合${this._data.round}`;
                if (this._data.maxRound > 0) {
                    roundTxt += `/${this._data.maxRound}`;
                }
                this.RuondLabel.string = roundTxt;
            }
            if (this.Sprite_speed && this._cacheSpeed != this._speed) {
                if((this._speed / BATTLE_DEFAULT_TIME_SCALE) <= 1){
                    this.Sprite_speed.source = BattlePathUtils.getUIPath("common_btn_yibeisu");
                }else{
                    this.Sprite_speed.source = BattlePathUtils.getUIPath("common_btn_erbeisu");
                }
                this._cacheSpeed = this._speed
            }
        }
    }
    public setTimeScale(value: number) {
        this._speed = value;
        this._update();
    };

    public onBattleDataChanged(battleData: BattleData) {
        this._data = battleData;
        this._update();
    };
}
