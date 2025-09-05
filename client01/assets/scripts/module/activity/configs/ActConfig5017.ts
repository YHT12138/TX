

import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ChessView } from "../view/chess/ChressView/ChessView";

@RegisterActConfig(EActivityType_Activity_Enum.Activity5017)
export class ActConfig5017 implements ActivityConfigInterface {
    typeCode = EActivityType_Activity_Enum.FairyFlying;
    code = EActivityType_Activity_Enum.Activity5017;
    view = ChessView

}