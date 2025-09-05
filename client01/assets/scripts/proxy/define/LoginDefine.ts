// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { Role_Login_S2C } from "../proto/LoginProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class LoginDefine {
	
	public static Role_Login_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"sessionkey", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"gameUrl", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"createDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(6, {n:"sGameUrl", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static Login_Login_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"username", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"token", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"clientPasswd", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"platform", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"osCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(6, {n:"deviceId", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(7, {n:"codeVersion", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(8, {n:"serverId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(9, {n:"subPlatform", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(10, {n:"userAgent", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(11, {n:"recommendId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(12, {n:"recommendPlatform", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(13, {n:"unitServerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(14, {n:"ext", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static LoginR_Login_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"role", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Role_Login_S2C});
		dic.add(3, {n:"newRole", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(4, {n:"isMerged", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}

}