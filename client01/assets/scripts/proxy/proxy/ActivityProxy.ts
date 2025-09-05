// 此代码自动生成,只允许修改处理方法. @version:24;
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { ActivityModuleEventType } from "../../module/activity/types/ActivityModuleEventType";
import { ActivityModule } from "../../module/activity/ActivityModule";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { Activity_Activity_S2C, ActivityBaseTargetedInfo_Activity_S2C, ActivityBaseInfo_Activity_S2C, ActivityBaseInfoP_Activity_S2C, GetActivityList_Activity_C2S, GetActivityListR_Activity_S2C, ActivityPush_Activity_S2C, PushActivityP_Activity_S2C, GetActivityStartDt_Activity_C2S, GetActivityStartDtR_Activity_S2C, GetCommonActivityInfo_Activity_C2S, GetCommonActivityInfoR_Activity_S2C, GetCommonReward_Activity_C2S, GetCommonRewardR_Activity_S2C, CommonActivityInfoP_Activity_S2C, DoCommonOperation_Activity_C2S, DoCommonOperationR_Activity_S2C, ActivityListP_Activity_S2C, SActivityImg_Activity_S2C, GetActivityImgList_Activity_C2S, GetActivityImgListR_Activity_S2C, GetCommonActivityInfoList_Activity_C2S, GetCommonActivityInfoListR_Activity_S2C, GetCommonDetailInfo_Activity_C2S, GetCommonDetailInfoR_Activity_S2C } from "../proto/ActivityProto";
import { ActivityDefine } from "../define/ActivityDefine";


export class ActivityProxy {
	private static m_Ins:ActivityProxy;
	public static get Ins():ActivityProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ActivityProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 13;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ActivityProxy");
		this._s.register(this._m, 1, "Activity", Activity_Activity_S2C, ActivityDefine.Activity_Activity_S2C_Def);
		this._s.register(this._m, 2, "ActivityBaseTargetedInfo", ActivityBaseTargetedInfo_Activity_S2C, ActivityDefine.ActivityBaseTargetedInfo_Activity_S2C_Def);
		this._s.register(this._m, 3, "ActivityBaseInfo", ActivityBaseInfo_Activity_S2C, ActivityDefine.ActivityBaseInfo_Activity_S2C_Def);
		this._s.register(this._m, 4, "ActivityBaseInfoP", ActivityBaseInfoP_Activity_S2C, ActivityDefine.ActivityBaseInfoP_Activity_S2C_Def, this.ActivityBaseInfoPPush.bind(this));
		this._s.register(this._m, 5, "GetActivityList", GetActivityList_Activity_C2S, null);
		this._s.register(this._m, 6, "GetActivityListR", GetActivityListR_Activity_S2C, ActivityDefine.GetActivityListR_Activity_S2C_Def, this.GetActivityListRResponse.bind(this));
		this._s.register(this._m, 7, "ActivityPush", ActivityPush_Activity_S2C, ActivityDefine.ActivityPush_Activity_S2C_Def);
		this._s.register(this._m, 8, "PushActivityP", PushActivityP_Activity_S2C, ActivityDefine.PushActivityP_Activity_S2C_Def, this.PushActivityPPush.bind(this));
		this._s.register(this._m, 9, "GetActivityStartDt", GetActivityStartDt_Activity_C2S, null);
		this._s.register(this._m, 10, "GetActivityStartDtR", GetActivityStartDtR_Activity_S2C, ActivityDefine.GetActivityStartDtR_Activity_S2C_Def, this.GetActivityStartDtRResponse.bind(this));
		this._s.register(this._m, 11, "GetCommonActivityInfo", GetCommonActivityInfo_Activity_C2S, ActivityDefine.GetCommonActivityInfo_Activity_C2S_Def);
		this._s.register(this._m, 12, "GetCommonActivityInfoR", GetCommonActivityInfoR_Activity_S2C, ActivityDefine.GetCommonActivityInfoR_Activity_S2C_Def, this.GetCommonActivityInfoRResponse.bind(this), false, true);
		this._s.register(this._m, 13, "GetCommonReward", GetCommonReward_Activity_C2S, ActivityDefine.GetCommonReward_Activity_C2S_Def);
		this._s.register(this._m, 14, "GetCommonRewardR", GetCommonRewardR_Activity_S2C, ActivityDefine.GetCommonRewardR_Activity_S2C_Def, this.GetCommonRewardRResponse.bind(this));
		this._s.register(this._m, 15, "CommonActivityInfoP", CommonActivityInfoP_Activity_S2C, ActivityDefine.CommonActivityInfoP_Activity_S2C_Def, this.CommonActivityInfoPPush.bind(this));
		this._s.register(this._m, 16, "DoCommonOperation", DoCommonOperation_Activity_C2S, ActivityDefine.DoCommonOperation_Activity_C2S_Def);
		this._s.register(this._m, 17, "DoCommonOperationR", DoCommonOperationR_Activity_S2C, ActivityDefine.DoCommonOperationR_Activity_S2C_Def, this.DoCommonOperationRResponse.bind(this));
		this._s.register(this._m, 18, "ActivityListP", ActivityListP_Activity_S2C, ActivityDefine.ActivityListP_Activity_S2C_Def, this.ActivityListPPush.bind(this));
		this._s.register(this._m, 19, "SActivityImg", SActivityImg_Activity_S2C, ActivityDefine.SActivityImg_Activity_S2C_Def);
		this._s.register(this._m, 20, "GetActivityImgList", GetActivityImgList_Activity_C2S, ActivityDefine.GetActivityImgList_Activity_C2S_Def);
		this._s.register(this._m, 21, "GetActivityImgListR", GetActivityImgListR_Activity_S2C, ActivityDefine.GetActivityImgListR_Activity_S2C_Def, this.GetActivityImgListRResponse.bind(this));
		this._s.register(this._m, 22, "GetCommonActivityInfoList", GetCommonActivityInfoList_Activity_C2S, ActivityDefine.GetCommonActivityInfoList_Activity_C2S_Def);
		this._s.register(this._m, 23, "GetCommonActivityInfoListR", GetCommonActivityInfoListR_Activity_S2C, ActivityDefine.GetCommonActivityInfoListR_Activity_S2C_Def, this.GetCommonActivityInfoListRResponse.bind(this));
		this._s.register(this._m, 24, "GetCommonDetailInfo", GetCommonDetailInfo_Activity_C2S, ActivityDefine.GetCommonDetailInfo_Activity_C2S_Def);
		this._s.register(this._m, 25, "GetCommonDetailInfoR", GetCommonDetailInfoR_Activity_S2C, ActivityDefine.GetCommonDetailInfoR_Activity_S2C_Def, this.GetCommonDetailInfoRResponse.bind(this));
	}
	//获取活动列表		
	public GetActivityListRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	// info信息与接口都直接放最后，以防止客户端协议刷新不及时报错		 info信息与接口都直接放最后，以防止客户端协议刷新不及时报错		 info信息与接口都直接放最后，以防止客户端协议刷新不及时报错		 用于客户端设置活动开启时间的定时器		
	public GetActivityStartDtRequest(args?:any[]) {
		this._s.send(this._m, 9, null, args);
	}

	// 通用获取活动信息		
	public GetCommonActivityInfoRequest(c2s:GetCommonActivityInfo_Activity_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 领取评论点赞奖励		
	public GetCommonRewardRequest(c2s:GetCommonReward_Activity_C2S, args?:any[]) {
		this._s.send(this._m, 13, c2s, args);
	}

	// 通用活动操作		
	public DoCommonOperationRequest(c2s:DoCommonOperation_Activity_C2S, args?:any[]) {
		this._s.send(this._m, 16, c2s, args);
	}

	public GetActivityImgListRequest(c2s:GetActivityImgList_Activity_C2S, args?:any[]) {
		this._s.send(this._m, 20, c2s, args);
	}

	// 通用获取活动信息		
	public GetCommonActivityInfoListRequest(c2s:GetCommonActivityInfoList_Activity_C2S, args?:any[]) {
		this._s.send(this._m, 22, c2s, args);
	}

	// 通用获取活动部分信息		
	public GetCommonDetailInfoRequest(c2s:GetCommonDetailInfo_Activity_C2S, args?:any[]) {
		this._s.send(this._m, 24, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ActivityBaseInfoPPush(s2c:ActivityBaseInfoP_Activity_S2C, args:any[]) {
		ActivityModule.Ins.setInfo(s2c.code, s2c.info)
		if (s2c.clientReward)
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetActivityListRResponse(s2c:GetActivityListR_Activity_S2C, args:any[], cmd:number = 6) {

		ActivityModule.Ins.setInfos(s2c.activityList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//活动更新下推
	private PushActivityPPush(s2c:PushActivityP_Activity_S2C, args:any[]) {
		//无用接口

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetActivityStartDtRResponse(s2c:GetActivityStartDtR_Activity_S2C, args:any[], cmd:number = 10) {
		//无用接口

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCommonActivityInfoRResponse(s2c:GetCommonActivityInfoR_Activity_S2C, args:any[], cmd:number = 12) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			console.log("拉取活动数据失败，活动code：", args[0])
			return;
		}
		let code = args[0].code
		let data = JSON.parse(s2c.info)
		ActivityModule.Ins.setData(code, data)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCommonRewardRResponse(s2c:GetCommonRewardR_Activity_S2C, args:any[], cmd:number = 14) {

		let code = args[0].code
		let data = JSON.parse(s2c.info)
		ActivityModule.Ins.setData(code, data)
		ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.ON_OPE_CB, args, s2c)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 通用活动信息下推
	private CommonActivityInfoPPush(s2c:CommonActivityInfoP_Activity_S2C, args:any[]) {
		let data = JSON.parse(s2c.info)
		ActivityModule.Ins.setData(s2c.code, data)
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DoCommonOperationRResponse(s2c:DoCommonOperationR_Activity_S2C, args:any[], cmd:number = 17) {

		let code = args[0].code
		let data = JSON.parse(s2c.info)
		ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.ON_OPE_CB, args, s2c)

		ActivityModule.Ins.setData(code, data)
		// ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.LIST_SCROLL,args,s2c)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 活动列表下推
	private ActivityListPPush(s2c:ActivityListP_Activity_S2C, args:any[]) {
		ActivityModule.Ins.setInfos(s2c.activityList, false)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetActivityImgListRResponse(s2c:GetActivityImgListR_Activity_S2C, args:any[], cmd:number = 21) {

		ActivityModule.Ins.updateActivityImgVo(s2c.list)
	}	
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCommonActivityInfoListRResponse(s2c:GetCommonActivityInfoListR_Activity_S2C, args:any[], cmd:number = 23) {

		let infos = JSON.parse(s2c.infoList) || []
		// 把 {} 转换成 []
		if(!infos.length) return
		ActivityModule.Ins.onGetCommonActivityInfoListResponse(infos)
	}
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCommonDetailInfoRResponse(s2c:GetCommonDetailInfoR_Activity_S2C, args:any[], cmd:number = 25) {

		if (args && args[0] instanceof Function) args[0](s2c);

	}
}