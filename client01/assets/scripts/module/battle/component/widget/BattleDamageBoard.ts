import { BattleBaseWidget } from "./BattleBaseWidget";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleDamageBoard")
export class BattleDamageBoard extends BattleBaseWidget {


    @property(cc.Label)
    damgage_label: cc.Label = undefined;

    private _animation?: cc.Animation;
    private _entityID: number = 0;
    private _damageCount: number = 0;
    private _state: boolean = false;

    onEnter(): void {
        let c = this.getComponent(cc.Animation);
        if (c) {
            this._animation = c;
        }
        this.setWatchEntityID(0);
    }

    setWatchEntityID(entityID: number) {
        if (this._state) {
            this._state = false;
            this._animation?.play("damage_fadeout");
        }
        this._entityID = entityID;
        this._damageCount = 0;
    }

    onDamaged(idx: number, sourceID: number, entityID: number, pos: cc.Vec3, skillID: number, damage: number, status: number, buffType: number) {
        if (!this._state) {
            this._state = true;
            this._animation?.play("damage_fadein");
        }
        this._damageCount -= damage;
        this.damgage_label.string = i18n`总伤害：${this._damageCount}`;
    }
}
