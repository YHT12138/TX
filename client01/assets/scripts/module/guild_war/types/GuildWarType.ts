import { type } from "os";
import { GuildWarStatus_Guild_Enum } from "../../../proxy/proto/GuildProto";

export const GuildWarStatusMap2Color = {
	[GuildWarStatus_Guild_Enum.Close]: 0xbebebe,
	[GuildWarStatus_Guild_Enum.ZoneMatch]: 0xbebebe,
	[GuildWarStatus_Guild_Enum.GuildMatch]: 0xbebebe,
	[GuildWarStatus_Guild_Enum.Adjust]: 0x74e06c,
	[GuildWarStatus_Guild_Enum.LockTeam]: 0x74e06c,
	[GuildWarStatus_Guild_Enum.Battle]: 0xff7538,
	[GuildWarStatus_Guild_Enum.Account]: 0xbebebe,
};

// 路线枚举
export enum RouteType {
	Top = 1,
	Mid = 2,
	Bot = 3,
}

// 战斗过程枚举
export enum GuildWarBattleStatus {
	Waiting, // 等待下一场战斗开始
	Start, // 战斗开始
	Fighting, // 战斗中
	FightEnd, // 某一路战斗结束
	Over, // 胜负结算好了
}

// 各个阶段名称映射
export const PhaseNameMap = {
	[GuildWarStatus_Guild_Enum.Close]: "蝶屋报名阶段",
	[GuildWarStatus_Guild_Enum.ZoneMatch]: "赛区匹配阶段",
	[GuildWarStatus_Guild_Enum.GuildMatch]: "蝶屋匹配阶段",
	[GuildWarStatus_Guild_Enum.Adjust]: "报名布阵阶段",
	[GuildWarStatus_Guild_Enum.LockTeam]: "锁阵阶段",
	[GuildWarStatus_Guild_Enum.Battle]: "战斗阶段",
	[GuildWarStatus_Guild_Enum.Account]: "结算阶段",
	[GuildWarStatus_Guild_Enum.Relax]: "休战阶段",
};

// 战斗结算界面记录
export type GuildWarResultViewCacheType = {
	startDt: number;
	round: number;
	isOpen: boolean;
};

// 路线名称映射
export const RouteMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };

// 退场类型
export enum GuildWarEntityWithdrawType {
	None = -1,
	// 飞走
	FlyAway,
	// 前进
	Advance,
}

export const GuildWarStartViewShowTime: number = 3;


//// 资源 ////
export type GuidlWarResMap = {
	[team: number]: {
		[guildTowerType: number]: {
			UI_Broken: GuidlWarResMapCfg,
			UI_Normal: GuidlWarResMapCfg,
			EFF_Burn: GuidlWarResMapCfg,
			EFF_Halation: GuidlWarResMapCfg,
			EFF_Boom: GuidlWarResMapCfg,
		}
	};
};

// 防御塔类型
export enum GuildTowerType {
	// 防御塔
	Normal,
	// 高地
	Highland,
}


export type GuidlWarResMapCfg = {
	name: string;
	path: string;
}

// 士兵的位置
export type SoldierPosType = {
	[route: number]: {
		[team: number]: cc.Vec3[]
	}
}

// 士兵飞出去的位置
export type FlyTargetPosType = {
	[team: number]: cc.Vec3
}

// 左塔点 右塔点
export const GuildWarTowerPos = {
	1: [cc.v2(-293, 33), cc.v2(-28, 249)],
	2: [cc.v2(-120, -118), cc.v2(87, 73)],
	3: [cc.v2(110, -298), cc.v2(298, -59)]
};

export const GuildWarOverCache: string = "GuildWarOverCache";