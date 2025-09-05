// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class Role_Login_S2C implements IS2C {
	//optional int64 playerId = 1; 
	playerId?:number;

	//optional string name = 2;
	name?:string;

	//会话key，登陆game验证用
	sessionkey?:string;

	//ip:port, 登陆game用
	gameUrl?:string;

	// 创号时间
	createDt?:number;

	//ip:port, 登陆game用, 走wss 
	sGameUrl?:string;
}

export class Login_Login_C2S implements IC2S {
	//账号
	username?:string;

	//跟php验证完，带一个token回来
	token?:string;

	//内部用密码，跳过php用
	clientPasswd?:string;

	//平台代号
	platform?:string;

	//设备code
	osCode?:number;

	//设备id
	deviceId?:string;

	//代码版本
	codeVersion?:string;

	//area
	serverId?:number;

	//平台代号
	subPlatform?:string;

	//optional string userAgent = 10;
	userAgent?:string;

	// 推荐人id，保留字段可能后面需要
	recommendId?:number;

	// 推荐渠道名
	recommendPlatform?:string;

	// unitServer
	unitServerId?:number;

	// 登录透传字段
	ext?:string;
}

export class LoginR_Login_S2C implements IS2C {
	//@receiveErr = True

	//错误码
	err?:number;

	//角色信息,当err为0的时候才有
	role?:Role_Login_S2C;

	// 是否新号
	newRole?:boolean;

	// 是否已合服
	isMerged?:boolean;
}