import { SGuildActionLog_Guild_S2C } from "../../../proxy/proto/GuildProto";

export class GuildLogItemVo {
	logInfo: SGuildActionLog_Guild_S2C;
	partition: boolean;
	operDateStr: string;
}
