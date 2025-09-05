import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { ChessView } from "../view/chess/ChressView/ChessView";


@RegisterActConfig(8017)
export class ActConfig8017 implements ActivityConfigInterface {
    typeCode = EActivityType_Activity_Enum.FairyFlying;
    code = 8017;
    view = ChessView

}