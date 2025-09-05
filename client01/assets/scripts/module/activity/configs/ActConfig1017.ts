
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView336 } from "../view/336/ActView336";
import { ChessView } from "../view/chess/ChressView/ChessView";

@RegisterActConfig(EActivityType_Activity_Enum.Elimination)
export class ActConfig1017 implements ActivityConfigInterface {
    typeCode = EActivityType_Activity_Enum.FairyFlying;
    code = EActivityType_Activity_Enum.Elimination;
    view = ChessView
    
}