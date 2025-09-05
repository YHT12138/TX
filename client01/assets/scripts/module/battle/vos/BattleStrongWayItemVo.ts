import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { IButtonData } from "../../common/component/CommonButtonComponent";

export class BattleStrongWayItemVo {
	buttonData: IButtonData;
	module: MODULE_Common_Enum;
	clickFunc: () => void;
}
