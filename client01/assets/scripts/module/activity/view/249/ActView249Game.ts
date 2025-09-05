import { UIMgr } from "../../../../core/manager/UIMgr";
import { LogMgr } from "../../../../extension/log/LogMgr";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { BattleMgr } from "../../../battle/BattleMgr";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { ActivityModule } from "../../ActivityModule";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView249Reward } from "./ActView249Reward";

export class ActView249Game {
	private static _ins: ActView249Game;

	// 主循环时间间隔
	private LoopTimeDt: number = 2;

	/**
	 * static Instance:ActView249Game
	 */
	public static get Ins(): ActView249Game {
		if (this._ins == null) {
			this._ins = new ActView249Game();
		}
		return this._ins;
	}

	private _loopTimer: number = 0;
	// 活动code
	private code: EActivityType_Activity_Enum = EActivityType_Activity_Enum.BeachDiaoBao;
	// 是否开启自动合成
	public isOpenAuto: boolean = false;
	// 是否播放达标奖励特效
	public isShowEffect: boolean = false;
	// // 是否打开达标界面
	// public isOpenStandard: boolean = false;
	// 状态
	public autoStatus: number = 0;
	
	public pos_list = [];

	/**
	 * 开始执行逻辑
	 */
	public start() {
		this._clearLoopTimer();

		// this._mainLoop();
		this._loopTimer = TimeMgr.Ins.callInterval(this.LoopTimeDt, this._mainLoop.bind(this));

		ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
	}

	/**
	 * 停止执行逻辑
	 */
	public stop() {
		this._clearLoopTimer();

		ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
	}

	/**
	 * 逻辑主循环
	 */
	private _mainLoop() {
		// "{"id":3,"num":0,"info":[[1,6],[2,4],[5,9],[7,8]]}"

		let actData = ActivityModule.Ins.getData(this.code);
		let actInfo = ActivityModule.Ins.getInfo(this.code);
		if (!actData || !actInfo) {
			this.stop();
			LogMgr.logWarning(`【ActView249Game】${this.code} 活动未开启`);
			return;
		}

		let landInfo = actData.landInfo;
		if (!(landInfo instanceof Array)) {
			landInfo = [];
		}

		// 当前盘子上最高等级
		let curMaxLevel = 0;
		landInfo.forEach((info: number[]) => {
			if (info[1] > curMaxLevel) {
				curMaxLevel = info[1];
			}
		});

		// 当前雪场达标配置
		let curLevelCfg = null;
		for (let i = 0, len = actInfo.config?.[10]?.length; i < len; i++) {
			let levelCfg = actInfo.config[10][i];
			if (levelCfg[0] == actData.placeLevel) {
				curLevelCfg = levelCfg;
				break;
			}
		}

		if (actData.targeted && !(actData.targeted instanceof Array)) {
			actData.targeted = [];
		}

		// 是否达标
		if (curLevelCfg && curMaxLevel == curLevelCfg[3] && actData.targeted && actData.targeted.indexOf(actData.placeLevel) == -1) {
			// 升级了
			if (BattleMgr.Ins.isInBattleExceptHangup()) {
				return;
			} else {
				this.isOpenAuto = false;
				this.autoStatus = 0;
				// UIMgr.Ins.open(ActView249Reward, UILayerType.View, { activityCode: this.code });
				this.stop();
				return;
			}
		}

		///////////////////////////// 合成 /////////////////////////////
		let posArr = [];
		let levelArr = [];
		landInfo.forEach((info: number[]) => {
			posArr.push(info[0]);
			levelArr.push(info[1]);
		});

		// 可合成数据
		let infoArr = [];
		for (let i = 0, len = posArr.length; i < len; i++) {
			let pos1 = posArr[i];
			let level1 = levelArr[i];
			levelArr[i] = -1;
			if (level1 == -1) {
				continue;
			}

			let pos2Index = levelArr.indexOf(level1);
			if (pos2Index == -1) {
				continue;
			}

			infoArr.push([pos1, posArr[pos2Index]]);
			levelArr[pos2Index] = -1;
		}

		if (infoArr.length) {
			this.autoStatus = 2;
			this.pos_list = infoArr;
			ActivityModule.Ins.doCommonOperation({
				code: actInfo.code,
				jsonArgs: JSON.stringify({ id: 3, num: 0, info: infoArr }),
			});
		}

		LogMgr.log(`【ActView249Game】可合成数据 ${infoArr}`);
		/*****************************************************************/

		///////////////////////////// 养殖 /////////////////////////////
		// 没有可合成的，则养殖
		if (infoArr.length == 0) {
			let cost = actInfo.config[0];

			let costLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0][0], cost[0][1]);

			if (costLoader.hasNum == 0) {
				this.stop();
				this.isOpenAuto = false;
				return;
			}

			let plantArr = [];
			let maxNum = curLevelCfg ? curLevelCfg[1] : 0;

			// 计算可养殖数据
			for (let i = 1; i <= maxNum; i++) {
				if (posArr.indexOf(i) == -1 && plantArr.length + 1 <= costLoader.hasNum) {
					plantArr.push(i);
				}
			}

			if (plantArr.length) {
				this.autoStatus = 1;
				ActivityModule.Ins.doCommonOperation({
					code: actInfo.code,
					jsonArgs: JSON.stringify({ id: 1, num: 0, info: plantArr }),
				});
			}

			LogMgr.log(`【ActView249Game】可养殖数据 ${plantArr}`);
		}
		/*****************************************************************/
	}

	private _clearLoopTimer() {
		if (this._loopTimer) {
			TimeMgr.Ins.remove(this._loopTimer);
		}
	}

	private commonOperationHandle(source: any, args: any[]) {
		if (!args[0] || !args[0][0]) {
			console.error("需要在调起协议的时候额外在args传入客户端参数");
			return;
		}
		let code = args[0][0].code;
		if (!code || code != this.code) return;
		let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1];
		let data = JSON.parse(s2c.info);
		let params = JSON.parse(args[0][0].jsonArgs);
		ActivityModule.Ins.setData(code, data);
		switch (params.id) {
			case 1:
				EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
				break;
			case 3:
				EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
				break;
		}
	}
}
