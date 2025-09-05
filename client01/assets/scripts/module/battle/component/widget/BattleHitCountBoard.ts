import { EaseType } from "../../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { BattleBaseWidget } from "./BattleBaseWidget";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleHitCountBoard")
export class BattleHitCountBoard extends BattleBaseWidget {

    @property(cc.Label)
    hit_label ?: cc.Label = undefined;

    @property(cc.Node)
    hit_node ?: cc.Node = undefined;

    private _entityID: number = 0;
    private _skillID: number = 0;
    private _hitNum: number = 0
    private _mask = {}

    private _tween : cc.Tween= undefined;

    onEnter(): void {
        this.setRecordHit(0, 0);
        this._mask = {}
    }

    setRecordHit(entityID: number, skillID: number = 0){
        if(entityID == 0 || entityID != this._entityID){
            this._hitNum = 0;
            //结束
            this.node.opacity = 0;
            this.hit_node.stopAllActions();
            this.hit_node.scale = 1;
            this._mask = {}
        }
        this._entityID = entityID;
        this._skillID = skillID;
    }

    onDamaged(idx: number, sourceID: number, entityID: number, pos: cc.Vec3, skillID: number,  damage: number, status: number, buffType: number) {

        if(this._entityID > 0 && this._entityID == sourceID && damage < 0 && this._skillID == skillID && !this._mask[idx]){
            this._hitNum ++;
            this._mask[idx] = true;
            if(this._hitNum > 0){
                this.node.opacity = 255;
                this.hit_label.string = i18n`x${this._hitNum}`;

                this.hit_node.stopAllActions();
                    cc.tween(this.hit_node)
                    // .to(0.02, { scale: 1 }, EaseUtils.GetEaseData(EaseType.OutBack))
                    .to(0.06, { scale: 1.3 }, EaseUtils.GetEaseData(EaseType.OutBack))
                    .to(0.06, { scale: 0.8 }, EaseUtils.GetEaseData(EaseType.OutBack))
                    .to(0.06, { scale: 1.1 }, EaseUtils.GetEaseData(EaseType.OutBack))
                    .to(0.06, { scale: 1 }, EaseUtils.GetEaseData(EaseType.OutBack))
                    .start();
                // }else{
                    // cc.tween(this.hit_node)
                    // .to(0.3, { scale: 1.5 }, EaseUtils.GetEaseData(EaseType.OutElastic))
                    // .to(0.05, { scale: 1 }, EaseUtils.GetEaseData(EaseType.OutBack))
                    // .start();
                // }
                

            }
        }
    }
}
