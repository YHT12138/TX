import { UIMgr } from "../../../../core/manager/UIMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { GameHallModule } from "../../GameHallModule";
import { MiniGameSaveGoatView } from "../../miniGame/miniGameSaveGoat/MiniGameSaveGoatView";
import { MiniGameConfigInterface, RegisterMiniGameConfig } from "../MiniGameConfigTools";



@RegisterMiniGameConfig(EMiniGameType_Common_Enum.ProtectSheep)
export class MiniGameSaveGoatConfig implements MiniGameConfigInterface {
    miniGameType = EMiniGameType_Common_Enum.ProtectSheep

    moduleInfo = {

        noticeFunc: (type: number) => {
            let baseRed = GameHallModule.Ins.baseRedPointFun(type)

            return baseRed
        },

        openView: (id: number) => {
            return UIMgr.Ins.open(MiniGameSaveGoatView, UILayerType.View, id)
        }

    }





}