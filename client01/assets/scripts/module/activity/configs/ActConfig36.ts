import { BTN_COLOR, ON_SHOW_DATA_TYPE } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonTipsDialog } from "../../common/view/CommonTipsDialog";
import { MailMainPanel } from "../../mail/view/MailMainPanel";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView36_1 } from "../view/ActView36_1";


@RegisterActConfig(EActivityType_Activity_Enum.QqXyxRedPacket)
export class ActConfig36 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.QqXyxRedPacket;
    view = ActView36_1;

    moduleInfo = {
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)

            if (!info || !data) {
                console.error("没有活动数据,code:", this.code);
                return;
            }

            let targeted = data.targeted || []
            let type = 1
        
            //直接打开 应该还没关
            let _window: any = window
            if (_window && _window.onShowQuery && _window.onShowQuery[ON_SHOW_DATA_TYPE.QQGift]) {
                UIMgr.Ins.open(ActView36_1, UILayerType.View)
            }
        },
    }
}