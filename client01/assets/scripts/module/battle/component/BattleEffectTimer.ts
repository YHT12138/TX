import { BaseComponent } from '../../../extension/components/BaseComponent';
const { ccclass, property } = cc._decorator;

@ccclass
export class BattleEffectTimer extends BaseComponent {

    @property
    time: number = 5;

    onLoad() {

    }
}