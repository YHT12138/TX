import { UIMgr } from "../../../../core/manager/UIMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { GameHallModule } from "../../GameHallModule";
import { MiniGameMatch3View } from "../../miniGame/miniGameMatch3/MiniGameMatch3View";
import { MiniGameConfigInterface, RegisterMiniGameConfig } from "../MiniGameConfigTools";



@RegisterMiniGameConfig(EMiniGameType_Common_Enum.Alpaca)
export class MiniGameMatch3Config implements MiniGameConfigInterface {
    miniGameType = EMiniGameType_Common_Enum.Alpaca

    moduleInfo = {

        noticeFunc: (type: number) => {
            let baseRed=GameHallModule.Ins.baseRedPointFun(type)

            return baseRed
        },

        openView: (id: number) => {
            return UIMgr.Ins.open(MiniGameMatch3View, UILayerType.View, id)
        }

    }





}