

const { ccclass, property } = cc._decorator;

@ccclass
export class BatterBulletComp extends cc.Component {


    public _myTween: cc.Tween<cc.Node> = undefined


    protected onEnable(): void {

    }

    protected onDisable(): void {
        this.stopTween()

    }

    public stopTween() {
        if (this._myTween) {
            this._myTween.stop();
            this._myTween = undefined
        }
    }



}
