import { BaseComponent } from '../../../extension/components/BaseComponent';
const { ccclass, property } = cc._decorator;

@ccclass
export class CommonFightCapComponent extends BaseComponent {

    @property(cc.Label)
    fightCapLabel: cc.Label = undefined;

    setData(data: number) {
        this.fightCapLabel.string = `${data}`;
    }

    set string(fightCap: number) {
        this.fightCapLabel.string = `${fightCap}`;
    }
}
