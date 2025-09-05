// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class Subscriber_HangUpSubscriber_C2S implements IC2S {
	//optional string appId = 1;
	appId?:string;

	//optional string cchId = 2;
	cchId?:string;

	//    optional string openId = 3;
	openId?:string;

	//挂机收益推送
	templateId?:string;

	//版本更新推送
	templateId2?:string;
}

export class SubscriberR_HangUpSubscriber_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;
}

export class CancelSubscriber_HangUpSubscriber_C2S implements IC2S {
}

export class CancelSubscriberR_HangUpSubscriber_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;
}