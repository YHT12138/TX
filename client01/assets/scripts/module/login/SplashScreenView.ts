
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseView } from "../../core/view/compoment/BaseView";

@RefClass
export class SplashScreenView extends BaseView {

    public constructor() {
        super()
        this.skinName = `login/prefabs/view/login/SplashScreenView`;
    }

    public init(root: cc.Node) {
        super.init(root);
    }
}