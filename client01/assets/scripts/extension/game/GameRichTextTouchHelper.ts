
import { BaseComponent } from "../components/BaseComponent";

const { ccclass, menu } = cc._decorator

@ccclass
@menu("UI/GameRichTextTouchHelper(富文本点击辅助组件)")
export class GameRichTextTouchHelper extends BaseComponent {
    //点击事件
    public openUrl(touchEvent: cc.Event.EventTouch, param: string) {
        if (param)
            cc.sys.openURL(param);
    }
}
