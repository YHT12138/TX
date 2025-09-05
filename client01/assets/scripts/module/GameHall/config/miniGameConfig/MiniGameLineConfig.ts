import { UIMgr } from "../../../../core/manager/UIMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { GameHallModule } from "../../GameHallModule";
import { MiniGameLineView } from "../../miniGame/miniGameLine/MiniGameLineView";
import { MiniGameConfigInterface, RegisterMiniGameConfig } from "../MiniGameConfigTools";



@RegisterMiniGameConfig(EMiniGameType_Common_Enum.MineGameLine)
export class MiniGameLineConfig implements MiniGameConfigInterface {
    miniGameType = EMiniGameType_Common_Enum.MineGameLine

    moduleInfo = {

        noticeFunc: (type: number) => {
            let baseRed=GameHallModule.Ins.baseRedPointFun(type)

            return baseRed
        },

        openView: (id: number) => {
            return UIMgr.Ins.open(MiniGameLineView, UILayerType.View, id)
        }

    }





}