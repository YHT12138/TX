// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { Task_Task_S2C, SecondAchievementTask_Task_S2C, STargetTask_Task_S2C, DailyTask_Task_S2C, WeekTask_Task_S2C, GetTaskInfoR_Task_S2C } from "../proto/TaskProto";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class TaskDefine {
	
	public static Task_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"key", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"isTarget", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(4, {n:"targetTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"index", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SecondAchievementTask_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"levelTargeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(3, {n:"exp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTaskInfo_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"condKey", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTaskInfoR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"tasks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Task_Task_S2C});
		return dic;
	}
	
	public static GetTaskReward_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTaskRewardR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"tasks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Task_Task_S2C});
		dic.add(4, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static TaskP_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"tasks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Task_Task_S2C});
		return dic;
	}
	
	public static GetTaskDone_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTaskDoneR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"tasks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Task_Task_S2C});
		return dic;
	}
	
	public static DoneTaskP_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"tasks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Task_Task_S2C});
		return dic;
	}
	
	public static GetTaskAllReward_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTaskAllRewardR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"tasks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Task_Task_S2C});
		dic.add(4, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetSecondAchievementTaskR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"secondAchievementTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SecondAchievementTask_Task_S2C});
		return dic;
	}
	
	public static GetSecondAchievementLevelReward_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetSecondAchievementLevelRewardR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"secondAchievementTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SecondAchievementTask_Task_S2C});
		return dic;
	}
	
	public static STargetTask_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"chapterTargeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTargetTaskInfo_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTargetTaskInfoR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:STargetTask_Task_S2C});
		return dic;
	}
	
	public static GetTargetTaskChapterReward_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"chapterCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTargetTaskChapterRewardR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"targetTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:STargetTask_Task_S2C});
		return dic;
	}
	
	public static DailyTask_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"exp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"boxTargeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static GetDailyTask_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetDailyTaskR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"dailyTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:DailyTask_Task_S2C});
		return dic;
	}
	
	public static ReceieveDailyTaskBoxReward_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pros", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(2, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ReceieveDailyTaskBoxRewardR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"dailyTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:DailyTask_Task_S2C});
		return dic;
	}
	
	public static DailyTaskP_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"dailyTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:DailyTask_Task_S2C});
		dic.add(3, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static WeekTask_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"exp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"boxTargeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static GetWeekTask_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetWeekTaskR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"weekTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WeekTask_Task_S2C});
		return dic;
	}
	
	public static ReceieveWeekTaskBoxReward_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pros", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(2, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ReceieveWeekTaskBoxRewardR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"weekTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WeekTask_Task_S2C});
		return dic;
	}
	
	public static WeekTaskP_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"weekTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WeekTask_Task_S2C});
		dic.add(3, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SecondAchievementTaskP_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"secondAchievementTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SecondAchievementTask_Task_S2C});
		return dic;
	}
	
	public static GetTaskModuleInfoR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"tasks", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.object, refCls:GetTaskInfoR_Task_S2C});
		dic.add(3, {n:"dailyTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:DailyTask_Task_S2C});
		dic.add(4, {n:"weekTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WeekTask_Task_S2C});
		dic.add(5, {n:"secondAchievementTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SecondAchievementTask_Task_S2C});
		return dic;
	}
	
	public static ReplaceFishTask_Task_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ReplaceFishTaskR_Task_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"tasks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Task_Task_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}

}