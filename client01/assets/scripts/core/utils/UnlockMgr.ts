/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-06-27 16:04:36
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2024-03-12 15:36:36
 */
import { UnlockLO } from "../../config/UnlockLO";
import { TimerManager } from "../manager/TimerManager";
import { PopMgr } from "../popMessage/PopMgr";
import { MODULE_Common_Enum, UnlockType_Common_Enum } from "../../proxy/proto/CommonProto";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { GameMgr } from "../manager/GameMgr";



export enum UnlockMgrLockType {
	PlayerLevel, //玩家等级
	GuildLevel,  //公会等级
	VipLevel,    //VIP等级
	ChampionNum,  //爬塔
	HangUpSection,  //推图
	ServerOpenDay,  //开服天数
	Activity,   //活动
	HeroCount,   //英雄数量
}
type RelateModule = {
	moduleId: number,
	judgeValue: number,
	handler: Function,
	target: any,
}

type UnlockMgrConfig = {
	getKeyFunc: (params?: any) => number | boolean,
	thisObj: any

	relateModule: RelateModule[]
}

export type CheckPassData = {
	condition: any;
	id: MODULE_Common_Enum | string;
	allow: boolean;
	isCurLevelUnlock: boolean;
	ext: {
		tips: string;
		requestLevel: number;
		viplevel: number;
		openDt: number;
		lockType: string;
		needOpen: number;
	};
};

export class UnlockMgr {
	public skipAllCheckForDebug: boolean;
	public lockByServer = {}; //记录被服务器锁定了的模块

	private __unlockCache = {};

	public static _ins: UnlockMgr;
	public static get Ins(): UnlockMgr {
		if (this._ins == null) {
			this._ins = new UnlockMgr();
		}
		return this._ins;
	}
	public constructor() {
		this.start();
	}

	public start() {
		this.__unlockCache = {};
		for (let key in UnlockType_Common_Enum) {
			this.__unlockCache[key] = {};
		}
	}

	private _config: {
		[key: number]: UnlockMgrConfig
	} = {}
	private _getConfigByType(type: UnlockMgrLockType): UnlockMgrConfig {
		if (!this._config[type]) {
			this._config[type] = {
				getKeyFunc: undefined,
				thisObj: undefined,
				relateModule: []
			}
		}
		return this._config[type]
	}

	/**
	 * @description: 注册获取解锁判断key的函数
	 * @param {UnlockMgrLockType} type
	 * @param {function} getKeyFunc
	 * @param {any} thisObj
	 */
	public registerGetKeyFunc(type: UnlockMgrLockType, getKeyFunc: (params?: any) => number | boolean, thisObj: any) {
		let config = this._getConfigByType(type)
		if (config.getKeyFunc) {
			throw `multi define getKeyFunc. type: ${type}`
		}
		config.getKeyFunc = getKeyFunc
		config.thisObj = thisObj
		return
	}

	private _getKeyByType(type: UnlockMgrLockType, params?: any): number {
		let config = this._getConfigByType(type)
		if (config) {
			return config.getKeyFunc.call(config.thisObj, params)
		}
		return 0
	}

	public cleanAllCache() {
		this.__unlockCache = {};
		for (let key in UnlockType_Common_Enum) {
			this.__unlockCache[key] = {};
		}
	}

	public test = false;
	/**
	 * @description:
	 * @param {string} id
	 * @param {*} needTips default = true
	 * @param {*} fadeJudgeParams  给查看其它玩家信息的时候用的
	 * @returns CheckPassData
	 */
	public checkPass(id: string | MODULE_Common_Enum, needTips: any = true, fadeJudgeParams?: { playerLevel?: number }): CheckPassData {
		let ret: CheckPassData;
		ret = {
			condition: undefined,
			id: id,
			allow: true,
			isCurLevelUnlock: false,
			ext: {
				tips: undefined,
				requestLevel: undefined,
				viplevel: undefined,
				openDt: undefined,
				lockType: undefined,
				needOpen: undefined,
			},
		};
		if (this.skipAllCheckForDebug) return ret;

		let info = undefined;
		let config = UnlockLO.get(Number(id));
		if (config) {
			if (this.lockByServer[id]) {
				// 服务器那边锁定了
				ret.allow = false;
				ret.ext.tips = i18n`未开启`;
				ret.ext.lockType = "server";
			} else {
				info = JSON.parse(config.condition);
				if (fadeJudgeParams) {
					this.checkPassForInfo(info, ret, fadeJudgeParams);
				} else {
					if (this.__unlockCache[info[0]][id]) {
						ret = this.__unlockCache[info[0]][id];
					} else {
						this.checkPassForInfo(info, ret, fadeJudgeParams);
						this.__unlockCache[info[0]][id] = ret;
					}
				}
			}
		}

		if (needTips && !ret.allow) {
			// MsgUtils.addMidMsg(ret.ext.tips)
			PopMgr.Ins.show(ret.ext.tips);
		}
		return ret;
	}

	public checkPassForInfo(info: any, ret: CheckPassData, fadeJudgeParams?: { playerLevel?: number }): void {
		if (!info) return;

		ret.condition = info[0];
		let playerLevel = 0;
		if (fadeJudgeParams) {
			if (fadeJudgeParams.playerLevel != undefined && fadeJudgeParams.playerLevel != null)
				playerLevel = fadeJudgeParams.playerLevel
		}
		if (!playerLevel) {
			playerLevel = this._getKeyByType(UnlockMgrLockType.PlayerLevel)
		}
		switch (info[0]) {
			case UnlockType_Common_Enum.Level: {
				if (playerLevel < info[1]) {
					ret.allow = false;
				}
				ret.ext.requestLevel = info[1];
				ret.ext.tips = i18n`${info[1]}级可开启`;
				break;
			}
			case UnlockType_Common_Enum.GuildLevel: {
				let guildLevel = this._getKeyByType(UnlockMgrLockType.GuildLevel)
				if (guildLevel > 0 && guildLevel < info[1]) {
					ret.allow = false;
				}
				ret.ext.requestLevel = info[1];
				ret.ext.tips = i18n`蝶屋${info[1]}级可开启`;
				break;
			}
			case UnlockType_Common_Enum.VipLevel: {
				let vipLevel = this._getKeyByType(UnlockMgrLockType.VipLevel)
				if (vipLevel < info[1]) {
					ret.allow = false;
				}
				ret.ext.viplevel = info[1];
				ret.ext.tips = i18n`VIP${info[1]}可开启`;
				break;
			}
			case UnlockType_Common_Enum.LevelOrVipLevel: {
				let vipLevel = this._getKeyByType(UnlockMgrLockType.VipLevel)
				if (playerLevel < info[1] && vipLevel < info[2]) {
					ret.allow = false;
				} else if (playerLevel == info[1]) {
					ret.isCurLevelUnlock = true;
				}
				ret.ext.requestLevel = info[1];
				ret.ext.viplevel = info[2];
				ret.ext.tips = i18n`${info[1]}级或VIP${info[2]}可开启`;
				break;
			}
			case UnlockType_Common_Enum.LevelAndVipLevel: {
				let vipLevel = this._getKeyByType(UnlockMgrLockType.VipLevel)
				if (playerLevel < info[1] || vipLevel < info[2]) {
					ret.allow = false;
				} else if (playerLevel == info[1]) {
					ret.isCurLevelUnlock = true;
				}
				// ret.level应该支持返回多个等级，不过用处不多
				ret.ext.requestLevel = info[1];
				ret.ext.viplevel = info[2];
				ret.ext.tips = i18n`${info[1]}级及VIP${info[2]}可开启`;
				break;
			}
			case UnlockType_Common_Enum.ChampionNum: {
				let championId = this._getKeyByType(UnlockMgrLockType.ChampionNum)
				ret.allow = championId > info[1];
				ret.ext.requestLevel = info[1];
				ret.ext.tips = i18n`爬塔通关至${info[1]}关可开启`;
				break;
			}
			case UnlockType_Common_Enum.Task: {

				break;
			}
			case UnlockType_Common_Enum.VipLevelTask: {

				break;
			}
			case UnlockType_Common_Enum.HangUpSection: {
				let sectionId = this._getKeyByType(UnlockMgrLockType.HangUpSection)
				ret.allow = sectionId > info[1];
				ret.ext.tips = i18n`通关${info[1]}可开启`;
				ret.ext.needOpen = info[1];
				break;
			}
			case UnlockType_Common_Enum.ServerOpenDay: {
				ret.allow = TimerManager.Ins.getServerOpenDays() > info[1];
				ret.ext.tips = i18n`开服第${info[1] + 1}天可开启`;
				ret.ext.needOpen = info[1];
				ret.ext.openDt = TimerManager.Ins.getTimeInDaysAfterServerOpen(info[1]);
				break;
			}
			case UnlockType_Common_Enum.LevelAndServerOpenDay: {
				ret.allow = TimerManager.Ins.getServerOpenDays() > info[1] && playerLevel >= info[2];
				ret.ext.tips = i18n`开服第${info[1] + 1}天且角色等级${info[2]}级可开启`;
				ret.ext.needOpen = info[1];
				ret.ext.requestLevel = info[2];
				ret.ext.openDt = TimerManager.Ins.getTimeInDaysAfterServerOpen(info[1]);
				break;
			}
			case UnlockType_Common_Enum.Activity: {
				let isOpen = this._getKeyByType(UnlockMgrLockType.Activity, info[1])
				ret.allow = !!isOpen
				ret.ext.tips = i18n`未开启`;
				break;
			}
			case UnlockType_Common_Enum.Enable: {
				ret.allow = false;
				ret.ext.tips = i18n`敬请期待`;
				break;
			}
			case UnlockType_Common_Enum.HeroCountAndHangUpSection: {
				let needHeroNum = info[1];
				let needHangUp = info[2];

				let heroNum = this._getKeyByType(UnlockMgrLockType.HeroCount)
				let sectionId = this._getKeyByType(UnlockMgrLockType.HangUpSection)

				ret.allow = heroNum >= needHeroNum && sectionId > needHangUp;
				ret.ext.tips = i18n`拥有${needHeroNum}个队士且通关${needHangUp}可开启`;
				break;
			}
			case UnlockType_Common_Enum.ServerOpenDayAndHangUpSection: {
				let needDay = info[1];
				let needHangUp = info[2];

				let passDay = TimerManager.Ins.getServerOpenDays()
				let sectionId = this._getKeyByType(UnlockMgrLockType.HangUpSection)

				ret.allow = passDay >= needDay && sectionId > needHangUp;
				ret.ext.tips = i18n`开服${needDay}天且通关${needHangUp}可开启`;
				break;
			}
		}
	}

	/**
	 * @usage 玩法入口添加判定（可开启条件+活动开启时间），一般模块可开启不需要用到这里，用上面的checkPass
	 *
	 * // let ret = {
	//     "isOpen": true,
	//     "isWillOpenToday": true,
	//     "openTime": openTime,
	//     "endTime": endTime,
	//     "endTimeDt": 0,
	//     "openTimeDt": 0,
	//     "openDay": openDay,
	//     "openDayTip": "",
	//     condition: undefined,
	//     id: id,
	//     allow: true,
	//     ext: {
	//         tips: undefined,
	//         requestLevel: undefined
	//     }
	// }
	 * Aug 6, 2019 3:10 PM
	 * @author CHLINXXOO <haolin.chen1991@gmail.com>
	 */
	public getOpenInfo(id: string | number) {
		let notAllowOpenTmTips = undefined;
		let lockInfo = UnlockMgr.Ins.checkPass(id, false);

		let c = EntranceTimeLO.get(Number(id));
		if (!c) {
			return {
				isOpen: true,
				isWillOpenToday: true,
				openDayTip: i18n("每天"),
			};
		}
		let time_s = JSON.parse(c.timeConfig);
		let curTime = GameMgr.getInstance().serverTime(false);
		let ret = null;
		let minTime = 99999999999;
		for (var i = 0; i < time_s.length; i++) {
			let t_ret = TimerManager.Ins.checkIsOpen_FormatA(time_s[i]) as any;
			if (t_ret.isOpen) {
				//已开启
				ret = t_ret;
				ret.roundIndex = i;
				break;
			} else {
				//未开启，选择距离最近的
				if (!ret || (t_ret.openTimeDt > curTime && t_ret.openTimeDt <= minTime)) {
					ret = t_ret;
					minTime = t_ret.openTimeDt;
				}
			}
		}
		for (let key in lockInfo) {
			ret[key] = lockInfo[key];
		}

		return ret;
	}

	/**
	 * 根据type清空所有对应该type的cache信息
	 */
	public clearCacheByType(types: Array<number>) {
		types.forEach((type) => {
			this.__unlockCache[type] = {};
		});
	}

	/**
	 * 根据type清空未可开启的信息，适用于一旦可开启了就不会变的可开启类型
	 */
	public clearLockedInfoByType(types: Array<number>) {
		types.forEach((type) => {
			let cache = this.__unlockCache[type];
			for (let id in cache) {
				if (!cache[id].allow) {
					delete cache[id];
				}
			}
		});
	}



	/**
	 * @description:
	 * @param {number} moduleId
	 * @param {Function} callBack
	 * @param {any} thisObj
	 * @return {*} retun true为添加成功，可等待回调执行； false为失败（一般是没有配置）,业务需要自选决定后续操作
	 */
	public addRelateModule(moduleId: number, callBack: Function, thisObj: any): boolean {
		let unlockConfig = UnlockLO.get(moduleId)
		if (unlockConfig) {
			let condition = JSON.parse(unlockConfig.condition)
			let unlockType = condition[0]
			switch (unlockType) {
				case UnlockType_Common_Enum.Level: {
					this._addRelateModuleByType(UnlockMgrLockType.PlayerLevel, condition[1], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.GuildLevel: {
					//没有相关的配置  先不管
					throw `unfinish unlock code; type: UnlockType_Common_Enum.GuildLevel`
					// this._addRelateModuleByType(UnlockMgrLockType.GuildLevel, condition[1], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.VipLevel: {
					//没有相关的配置  先不管
					throw `unfinish unlock code; type: UnlockType_Common_Enum.VipLevel`
					// this._addRelateModuleByType(UnlockMgrLockType.VipLevel, condition[1], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.LevelOrVipLevel: {
					//没有相关的配置  先不管
					throw `unfinish unlock code; type: UnlockType_Common_Enum.LevelOrVipLevel`
					// this._addRelateModuleByType(UnlockMgrLockType.PlayerLevel, condition[1], moduleId, callBack, thisObj)
					// this._addRelateModuleByType(UnlockMgrLockType.VipLevel, condition[2], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.LevelAndVipLevel: {
					//没有相关的配置  先不管
					throw `unfinish unlock code; type: UnlockType_Common_Enum.LevelAndVipLevel`
					// this._addRelateModuleByType(UnlockMgrLockType.PlayerLevel, condition[1], moduleId, callBack, thisObj)
					// this._addRelateModuleByType(UnlockMgrLockType.VipLevel, condition[2], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.ChampionNum: {
					this._addRelateModuleByType(UnlockMgrLockType.ChampionNum, condition[1], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.Task: {
					throw `unfinish unlock code; type: UnlockType_Common_Enum.Task`
					//没有  先不管
					break;
				}
				case UnlockType_Common_Enum.VipLevelTask: {
					throw `unfinish unlock code; type: UnlockType_Common_Enum.VipLevelTask`
					//没有  先不管
					break;
				}
				case UnlockType_Common_Enum.HangUpSection: {
					this._addRelateModuleByType(UnlockMgrLockType.HangUpSection, condition[1], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.ServerOpenDay: {
					this._addRelateModuleByType(UnlockMgrLockType.ServerOpenDay, condition[1], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.LevelAndServerOpenDay: {
					this._addRelateModuleByType(UnlockMgrLockType.ServerOpenDay, condition[1], moduleId, callBack, thisObj)
					this._addRelateModuleByType(UnlockMgrLockType.PlayerLevel, condition[2], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.Activity: {
					//没有相关的配置  先不管
					throw `unfinish unlock code; type: UnlockType_Common_Enum.Activity`
					this._addRelateModuleByType(UnlockMgrLockType.Activity, condition[1], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.Enable: {
					//永不解锁类型
					return true
				}
				case UnlockType_Common_Enum.HeroCountAndHangUpSection: {
					this._addRelateModuleByType(UnlockMgrLockType.HeroCount, condition[1], moduleId, callBack, thisObj)
					this._addRelateModuleByType(UnlockMgrLockType.HangUpSection, condition[2], moduleId, callBack, thisObj)
					break;
				}
				case UnlockType_Common_Enum.ServerOpenDayAndHangUpSection: {
					this._addRelateModuleByType(UnlockMgrLockType.ServerOpenDay, condition[1], moduleId, callBack, thisObj)
					this._addRelateModuleByType(UnlockMgrLockType.HangUpSection, condition[2], moduleId, callBack, thisObj)
					break;
				}
			}
			return true
		} else {
			return false
		}
	}

	public removeRelateModule(moduleId: number) {
		let unlockConfig = UnlockLO.get(moduleId)
		if (unlockConfig) {
			let condition = JSON.parse(unlockConfig.condition)
			let unlockType = condition[0]
			switch (unlockType) {
				case UnlockType_Common_Enum.Level: {
					this._removeRelateModuleByType(UnlockMgrLockType.PlayerLevel, moduleId)
					break;
				}
				case UnlockType_Common_Enum.GuildLevel: {
					this._removeRelateModuleByType(UnlockMgrLockType.GuildLevel, moduleId)
					break;
				}
				case UnlockType_Common_Enum.VipLevel: {
					this._removeRelateModuleByType(UnlockMgrLockType.VipLevel, moduleId)
					break;
				}
				case UnlockType_Common_Enum.LevelOrVipLevel: {
					this._removeRelateModuleByType(UnlockMgrLockType.PlayerLevel, moduleId)
					this._removeRelateModuleByType(UnlockMgrLockType.VipLevel, moduleId)
					break;
				}
				case UnlockType_Common_Enum.LevelAndVipLevel: {
					this._removeRelateModuleByType(UnlockMgrLockType.PlayerLevel, moduleId)
					this._removeRelateModuleByType(UnlockMgrLockType.VipLevel, moduleId)
					break;
				}
				case UnlockType_Common_Enum.ChampionNum: {
					this._removeRelateModuleByType(UnlockMgrLockType.ChampionNum, moduleId)
					break;
				}
				case UnlockType_Common_Enum.Task: {
					throw `unfinish unlock code; type: UnlockType_Common_Enum.Task`
					//没有  先不管
					break;
				}
				case UnlockType_Common_Enum.VipLevelTask: {
					throw `unfinish unlock code; type: UnlockType_Common_Enum.VipLevelTask`
					//没有  先不管
					break;
				}
				case UnlockType_Common_Enum.HangUpSection: {
					this._removeRelateModuleByType(UnlockMgrLockType.HangUpSection, moduleId)
					break;
				}
				case UnlockType_Common_Enum.ServerOpenDay: {
					this._removeRelateModuleByType(UnlockMgrLockType.ServerOpenDay, moduleId)
					break;
				}
				case UnlockType_Common_Enum.LevelAndServerOpenDay: {
					this._removeRelateModuleByType(UnlockMgrLockType.ServerOpenDay, moduleId)
					this._removeRelateModuleByType(UnlockMgrLockType.PlayerLevel, moduleId)
					break;
				}
				case UnlockType_Common_Enum.Activity: {
					this._removeRelateModuleByType(UnlockMgrLockType.Activity, moduleId)
					break;
				}
				case UnlockType_Common_Enum.Enable: {
					//永不解锁类型
					return true
				}
				case UnlockType_Common_Enum.HeroCountAndHangUpSection: {
					this._removeRelateModuleByType(UnlockMgrLockType.HeroCount, moduleId)
					this._removeRelateModuleByType(UnlockMgrLockType.HangUpSection, moduleId)
					break;
				}
				case UnlockType_Common_Enum.ServerOpenDayAndHangUpSection: {
					this._removeRelateModuleByType(UnlockMgrLockType.ServerOpenDay, moduleId)
					this._removeRelateModuleByType(UnlockMgrLockType.HangUpSection, moduleId)
					break;
				}
			}
			return true
		} else {
			return false
		}
	}

	private _removeRelateModuleByType(type: UnlockMgrLockType, moduleId: number,) {
		let config = this._getConfigByType(type)
		let index = config.relateModule.findIndex((e) => {
			return e.moduleId == moduleId
		})
		if (index >= 0) {
			config.relateModule.splice(index, 1);
		}
	}

	private _addRelateModuleByType(type: UnlockMgrLockType, judgeValue: number, moduleId: number, callBack: Function, thisObj: any) {
		let config = this._getConfigByType(type)
		let index = config.relateModule.findIndex((e) => {
			return e.moduleId == moduleId
		})
		if (index >= 0) {
			throw `multi addRelateModule. moduleId: ${moduleId}`
		}
		config.relateModule.push({
			moduleId: moduleId,
			handler: callBack,
			target: thisObj,
			judgeValue: judgeValue
		})
		config.relateModule.sort((a, b) => {
			if (a.judgeValue != b.judgeValue)
				return a.judgeValue - b.judgeValue
			return a.moduleId - b.moduleId
		})
	}


	/**
	 * @description:当解锁条件关联的数据更新的时候调用 注意要在清理缓存（clearCacheByType）之后调用
	 * @param {UnlockMgrLockType} type
	 */
	public onRelateDataUpdate(type: UnlockMgrLockType) {
		let config = this._getConfigByType(type)
		let key = config.getKeyFunc?.call(config.thisObj)

		let list = config.relateModule
		if (list != null && list.length > 0) {
			//需要派发的时间要放到临时库中，避免受到遍历过程中数组被修改的问题
			let once: RelateModule[] = []
			for (let i = 0; i < list.length; i++) {
				//考虑到派发事件的频度，不使用对象池
				once.push(list[i]);
			}
			while (once.length > 0) {
				let vo = once.shift();
				if (vo.judgeValue > key) {
					//第一个还是没解锁的
					break
				}
				vo.handler.call(vo.target, this);
				this._removeRelateModuleByType(type, vo.moduleId)
			}
		}
	}
}