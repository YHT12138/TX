import { UIMgr } from "../../../../core/manager/UIMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { GameHallModule } from "../../GameHallModule";
import { MiniGameWaterPipeView } from "../../miniGame/miniGameWaterPipe/MiniGameWaterPipeView";
import { MiniGameConfigInterface, RegisterMiniGameConfig } from "../MiniGameConfigTools";



@RegisterMiniGameConfig(EMiniGameType_Common_Enum.MiniGamePipe)
export class MiniGamePipeConfig implements MiniGameConfigInterface {
    miniGameType = EMiniGameType_Common_Enum.MiniGamePipe

    moduleInfo = {

        noticeFunc: (type: number) => {
            let baseRed = GameHallModule.Ins.baseRedPointFun(type)

            return baseRed
        },

        openView: (id: number) => {

            return UIMgr.Ins.open(MiniGameWaterPipeView, UILayerType.View, id)
        }

    }





}