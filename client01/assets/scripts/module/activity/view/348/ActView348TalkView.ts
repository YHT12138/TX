import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";


export interface Actview348TalkViewData {
    question: string
    lb1: string
    lb2: string
    clickCB: (ret: { type: number }) => void;
}

@RefClass
export class Actview348TalkView extends BasePanel {

    private _question: cc.Label;
    private _choose1: GameButton;
    private _choose_lb1: cc.Label;
    private _choose2: GameButton;

    private _choose_lb2: cc.Label;
    private clickCB?: Function;

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/348/ActView348TalkView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._question = this.ResBase.getComponent("question", cc.Label);
        this._choose1 = this.ResBase.getComponent("choose1", GameButton);
        this._choose_lb1 = this.ResBase.getComponent("choose_lb1", cc.Label);
        this._choose2 = this.ResBase.getComponent("choose2", GameButton);
        this._choose_lb2 = this.ResBase.getComponent("choose_lb2", cc.Label);
    }


    public initRunData(args?: Actview348TalkViewData): void {
        let data: Actview348TalkViewData = args
        this._question.string = data.question
        this._choose_lb1.string = data.lb1
        this._choose_lb2.string = data.lb2
        this.clickCB = args.clickCB
    }


    protected addEvents(): void {
        this._choose1.addListener(BtnEventType.OnTouchEnd, this.click1, this)
        this._choose2.addListener(BtnEventType.OnTouchEnd, this.click2, this)

    }

    protected removeEvents(): void {
        this._choose1.removeListener(BtnEventType.OnTouchEnd, this.click1, this)
        this._choose2.removeListener(BtnEventType.OnTouchEnd, this.click2, this)

    }

    click1() {
        this.onClick(1)
    }

    click2() {
        this.onClick(2)

    }

    private onClick(type: number): void {
        this.close();
        if (this.clickCB) {
            this.clickCB({
                type: type
            });
        }
    }


}