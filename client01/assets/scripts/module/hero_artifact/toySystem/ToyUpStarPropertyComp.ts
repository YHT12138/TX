import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface ToyUpStarPropertyData {
    lbName: string,
    lbCurNUm: number | string,
    lbupNUm: number | string,
    showBg?: boolean,
    unShowArrow?: boolean
}

@ccclass
export default class ToyUpStarPropertyComp extends BaseComponent {
    @property(cc.Label)
    lbName = undefined;

    @property(cc.Label)
    lbCurNum = undefined;

    @property(cc.Label)
    lbUpNum = undefined;

    @property(GameSprite)
    bgIcon = undefined

    @property(GameSprite)
    arrow = undefined





    private ProperData: ToyUpStarPropertyData
    set data(value: ToyUpStarPropertyData) {
        if (!value) {
            return;
        }
        this.ProperData = value;
        //更新基础的页面信息
        this.updateHorseInfo()
    }



    private updateHorseInfo() {
        let data = this.ProperData
        this.lbName.string = data.lbName + ' :';
        this.lbCurNum.string = data.lbCurNUm;

        if (this.arrow) {
            this.arrow.node.opacity = data?.unShowArrow ? 0 : 255

        }



        if (this.bgIcon) {
            this.bgIcon.node.active = data.showBg;
        }
        if (!data.lbupNUm || !this.lbUpNum) {
            return;
        }
        this.lbUpNum.string = data.lbupNUm

    }
}
