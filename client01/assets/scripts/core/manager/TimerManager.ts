import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../extension/pool/IPoolInstance";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { AgentMgr } from "../agent/AgentMgr";
import { GameMgr } from "./GameMgr";

/**
 * Created by yangsong on 2014/11/23.
 * Timer管理器
 */
@RefClass
export class TimerManager {
	private _openServerTime: number;
	private _handlers: TimerHandler[];
	private _delHandlers: List<TimerHandler>;
	private _currTime: number;
	private _currFrame: number;
	private _count: number;
	private _timeScale: number;
	private _timeScaleExtra: number;
	private _entranceTimeList: any[];
	private _serverTimeForEntrance: number;

	public num2weekDay = {
		0: "日",
		1: "一",
		2: "二",
		3: "三",
		4: "四",
		5: "五",
		6: "六",
		7: "日",
	};

	public num2week = {
		0: i18n("周日"),
		1: i18n("周一"),
		2: i18n("周二"),
		3: i18n("周三"),
		4: i18n("周四"),
		5: i18n("周五"),
		6: i18n("周六"),
		7: i18n("周日"),
	};
	/**
	 * constTime  ： 要返回 [[开始时间][结束时间][周几？]]   没周几默认全天
	 * OpenFunction： 开启时的回调
	 * CloseFunction：  结束时的回调
	 * needServerDay： 需要服务器开启天数
	 */
	public ENTRANCE_CONFIG = {};

	public static _ins: TimerManager;
	public static get Ins(): TimerManager {
		if (this._ins == null) {
			this._ins = new TimerManager();
		}

		return this._ins;
	}

	/**
	 * 构造函数
	 */
	public constructor() {
		this._handlers = [];
		this._delHandlers = new List<TimerHandler>();
		this._currTime = new Date().getTime();
		this._currFrame = 0;
		this._count = 0;
		this._timeScale = 1;
		this._timeScaleExtra = 1;
		this._entranceTimeList = [];
		// egret.Ticker.getInstance().register(this.onEnterFrame, this);
	}

	/**
	 * 设置时间参数
	 * @param timeScale
	 */
	public setTimeScale(timeScale: number): void {
		this._timeScale = timeScale;
	}

	/**
	 * 设置时间参数2
	 * @param timeScale
	 */
	public setTimeScaleExtra(timeScale: number): void {
		this._timeScaleExtra = timeScale;
	}

	public getTimeScale(): number {
		return this._timeScale * this._timeScaleExtra;
	}

	public updateEntranceTimeList() {
		this._entranceTimeList = [];
		this._serverTimeForEntrance = GameMgr.getInstance().serverTime() - 1;
		for (let index in this.ENTRANCE_CONFIG) {
			let item = this.ENTRANCE_CONFIG[index].constTime();
			let serverTime = GameMgr.getInstance().serverTime(false);
			if (item) {
				if (this.ENTRANCE_CONFIG[index].needServerDay) {
					let serverOpenDt = AgentMgr.Ins.loginGameR.serverOpenDt;
					if (!serverOpenDt) {
						continue;
					}
					let hasOpened = Math.floor((serverTime - serverOpenDt) / (24 * 60 * 60));
					let needOpenDay = this.ENTRANCE_CONFIG[index].needServerDay();
					if (hasOpened < needOpenDay) {
						continue;
					}
				}
				let beginTime = item[0];
				let endTime = item[1];
				let dayTime = item[2];
				if (!dayTime) dayTime = [0, 1, 2, 3, 4, 5, 6];
				dayTime.forEach((v, index) => {
					//基本类型不引用。。。
					if (v == 7) dayTime[index] = 0;
				});

				let date = new Date();
				date.setTime(serverTime * 1000);
				if (beginTime && endTime) {
					if (dayTime.indexOf(date.getDay()) != -1) {
						date.setHours(endTime[0] || 0, endTime[1] || 0, endTime[2] || 0);
						if (date.getTime() / 1000 > serverTime) {
							let end = date.getTime() / 1000;
							let date2 = new Date(serverTime * 1000);
							date2.setHours(beginTime[0] || 0, beginTime[1] || 0, beginTime[2] || 0);
							let begin = date2.getTime() / 1000;
							this._entranceTimeList.push({
								beginTime: begin,
								endTime: end,
								module: index,
								OpenFunction: this.ENTRANCE_CONFIG[index].OpenFunction,
								CloseFunction: this.ENTRANCE_CONFIG[index].CloseFunction,
								hasOpen: false,
							});
						}
					}
				}
			}
		}

		this._entranceTimeList.sort((a: any, b: any) => {
			return a.beginTime - b.beginTime;
		});
	}

	public checkEntranceTime() {
		this._serverTimeForEntrance++;
		if (this._entranceTimeList[0] && !this._entranceTimeList[0].hasOpen && this._serverTimeForEntrance >= this._entranceTimeList[0].beginTime && this._serverTimeForEntrance <= this._entranceTimeList[0].endTime) {
			this._entranceTimeList[0].OpenFunction && this._entranceTimeList[0].OpenFunction();
			this._entranceTimeList[0].hasOpen = true;
		} else {
			if (this._entranceTimeList[0] && this._serverTimeForEntrance >= this._entranceTimeList[0].endTime) {
				this._entranceTimeList[0].CloseFunction && this._entranceTimeList[0].CloseFunction();
				this._entranceTimeList.shift();
			}
		}
		//会有误差 要同步
		if (this._serverTimeForEntrance % 10 == 0) {
			this._serverTimeForEntrance = GameMgr.getInstance().serverTime() - 1;
		}
	}

	/**
	 * 每帧执行函数
	 * @param frameTime
	 */
	private onEnterFrame(): void {
		this._currFrame++;
		this._currTime = new Date().getTime();
		// egret.log("TimerManager:");
		for (var i: number = 0; i < this._count; i++) {
			var handler: TimerHandler = this._handlers[i];
			var t: number = handler.userFrame ? this._currFrame : this._currTime;
			if (t >= handler.exeTime) {
				// egret.log(handler.method.toString());
				handler.method.call(handler.methodObj, (this._currTime - handler.dealTime) * this._timeScale);
				// egret.log(handler.method.toString());
				handler.dealTime = this._currTime;
				handler.exeTime += handler.delay;
				if (!handler.repeat) {
					if (handler.repeatCount > 1) {
						handler.repeatCount--;
					} else {
						if (handler.complateMethod) {
							handler.complateMethod.apply(handler.complateMethodObj);
						}
						this._delHandlers.push(handler);
					}
				}
			}
		}
		while (this._delHandlers.length) {
			var handler: TimerHandler = this._delHandlers.pop();
			this.remove(handler.method, handler.methodObj);
		}
		// egret.log("TimerManager:");
	}

	private create(useFrame: boolean, delay: number, repeatCount: number, method: Function, methodObj: any, complateMethod: Function, complateMethodObj: any): void {
		//参数监测
		if (delay < 0 || repeatCount < 0 || method == null) {
			return;
		}

		//先删除相同函数的计时
		this.remove(method, methodObj);

		//创建
		var handler: TimerHandler = PoolMgr.Ins.impl(TimerHandler);
		handler.userFrame = useFrame;
		handler.repeat = repeatCount == 0;
		handler.repeatCount = repeatCount;
		handler.delay = delay;
		handler.method = method;
		handler.methodObj = methodObj;
		handler.complateMethod = complateMethod;
		handler.complateMethodObj = complateMethodObj;
		handler.exeTime = delay + (useFrame ? this._currFrame : this._currTime);
		handler.dealTime = this._currTime;
		this._handlers.push(handler);
		this._count++;
	}

	/**
	 *
	 * 定时执行
	 * @param delay 执行间隔:毫秒
	 * @param repeatCount 执行次数, 0为无限次
	 * @param method 执行函数
	 * @param methodObj 执行函数所属对象
	 * @param complateMethod 完成执行函数
	 * @param complateMethodObj 完成执行函数所属对象
	 *
	 */
	public doTimer(delay: number, repeatCount: number, method: Function, methodObj: any, complateMethod: Function = null, complateMethodObj: any = null): void {
		this.create(false, delay, repeatCount, method, methodObj, complateMethod, complateMethodObj);
	}

	/**
	 *
	 * 定时执行
	 * @param delay 执行间隔:帧频
	 * @param repeatCount 执行次数, 0为无限次
	 * @param method 执行函数
	 * @param methodObj 执行函数所属对象
	 * @param complateMethod 完成执行函数
	 * @param complateMethodObj 完成执行函数所属对象
	 *
	 */
	public doFrame(delay: number, repeatCount: number, method: Function, methodObj: any, complateMethod: Function = null, complateMethodObj: any = null): void {
		this.create(true, delay, repeatCount, method, methodObj, complateMethod, complateMethodObj);
	}

	/**
	 * 定时器执行数量
	 * @return
	 *
	 */
	public get count(): number {
		return this._count;
	}

	/**
	 * 清理
	 * @param method 要移除的函数
	 * @param methodObj 要移除的函数对应的对象
	 */
	public remove(method: Function, methodObj: any): void {
		for (var i: number = 0; i < this._count; i++) {
			var handler: TimerHandler = this._handlers[i];
			if (handler.method == method && handler.methodObj == methodObj) {
				this._handlers.splice(i, 1);
				PoolMgr.Ins.recover(handler);
				this._count--;
				break;
			}
		}
	}

	/**
	 * 清理
	 * @param methodObj 要移除的函数对应的对象
	 */
	public removeAll(methodObj: any): void {
		for (var i: number = 0; i < this._count; i++) {
			var handler: TimerHandler = this._handlers[i];
			if (handler.methodObj == methodObj) {
				this._handlers.splice(i, 1);
				PoolMgr.Ins.recover(handler);
				this._count--;
				i--;
			}
		}
	}

	/**
	 * 检测是否已经存在
	 * @param method
	 * @param methodObj
	 *
	 */
	public isExists(method: Function, methodObj: any): boolean {
		for (var i: number = 0; i < this._count; i++) {
			var handler: TimerHandler = this._handlers[i];
			if (handler.method == method && handler.methodObj == methodObj) {
				return true;
			}
		}
		return false;
	}

	/**3: 传入秒数，返回00:00:00格式的字符串*/
	public getFormatBySecond1(t: number = 0, filtStr = ":"): string {
		var hourst: number = Math.floor(t / 3600);
		var minst: number = Math.floor((t - hourst * 3600) / 60);
		var secondt: number = Math.floor((t - hourst * 3600) % 60);
		var hours: string;
		var mins: string;
		var sens: string;
		if (hourst == 0) {
			hours = "00";
		} else if (hourst < 10) {
			hours = "0" + hourst;
		} else {
			hours = "" + hourst;
		}
		if (minst == 0) {
			mins = "00";
		} else if (minst < 10) {
			mins = "0" + minst;
		} else {
			mins = "" + minst;
		}
		if (secondt == 0) {
			sens = "00";
		} else if (secondt < 10) {
			sens = "0" + secondt;
		} else {
			sens = "" + secondt;
		}
		return `${hours}${filtStr}${mins}${filtStr}${sens}`;
	}

	public getFormatBySecond2(t: number = 0): string {
		if (t > 0) {
			let d = Math.floor(t / 86400);
			t -= d * 86400;
			let h = Math.floor(t / 3600);
			t -= h * 3600;
			let m = Math.floor(t / 60);
			t -= m * 60;
			if (d > 30) {
				return i18n`${Math.floor(d / 30)}个月`;
			} else if (d > 0) {
				if (h > 0) {
					return i18n`${d}天${h}时`;
				} else {
					return i18n`${d}天`;
				}
			} else if (h > 0) {
				if (m > 0) {
					return i18n`${h}时${m}分`;
				} else {
					return i18n`${h}时`;
				}
			} else if (m > 0) {
				return i18n`${m}分钟`;
			} else {
				return i18n`小于1分钟`;
			}
		} else {
			return i18n`0天0小时`;
		}
	}

	// 换成 X时X分X秒
	public getFormatBySecond3(t: number = 0): string {
		if (t > 0) {
			let d = Math.floor(t / 86400);
			t -= d * 86400;
			let h = Math.floor(t / 3600);
			t -= h * 3600;
			let m = Math.floor(t / 60);
			t -= m * 60;
			if (d > 0) {
				return i18n`${d}天${h}时`;
			} else if (h > 0) {
				return i18n`${h}时${m}分`;
			} else if (m > 0) {
				return i18n`${m}分${t}秒`;
			} else {
				return i18n`${t}秒`;
			}
		} else {
			return ``;
		}
	}

	// 换成 xx年xx月xx日
	public getFormatBySecond4(t: number = 0): string {
		if (t > 0) {
			let dateObj = new Date(GameMgr.Ins.changeLocalTime(t) * 1000);
			const year = dateObj.getFullYear();
			let month: number | string = dateObj.getMonth() + 1;
			month = month > 9 ? month + "" : "0" + month;
			let day = dateObj.getDate() > 9 ? dateObj.getDate() : "0" + dateObj.getDate();
			return i18n`${year}年${month}月${day}日`;
		} else {
			return ``;
		}
	}

	// 换成 xx年xx月xx日 00:00:00
	public getFormatBySecond5(t: number = 0): string {
		if (t > 0) {
			let dateObj = new Date(GameMgr.Ins.changeLocalTime(t) * 1000);
			const year = dateObj.getFullYear();
			let month: number | string = dateObj.getMonth() + 1;
			month = month > 9 ? month + "" : "0" + month;
			let day = dateObj.getDate() > 9 ? dateObj.getDate() : "0" + dateObj.getDate();
			let hour = dateObj.getHours() > 9 ? dateObj.getHours() : "0" + dateObj.getHours();
			let mins = dateObj.getMinutes() > 9 ? dateObj.getMinutes() : "0" + dateObj.getMinutes();
			let sec = dateObj.getSeconds() > 9 ? dateObj.getSeconds() : "0" + dateObj.getSeconds();
			return `${year}-${month}-${day} ${hour}:${mins}:${sec}`;
		} else {
			return ``;
		}
	}

	/**
	 * 获取离线时间
	 *  0：显示在线
	 *  不满1分钟时：显示1分钟，如：离线：1分钟
	 *	不满1小时时：显示X分钟，如：离线：X分钟
	 *	不满1天时：显示X小时X分钟，如：离线：X小时X分钟
	 *	不满1个月时：显示X天X小时X分，如：离线：X天X小时X分
	 *	当离线超过月后：显示为 N月前，如：离线：X月
	 */
	public getOfflineDescBySecond(t: number = 0): string {
		let ret = i18n("在线");
		let hourst: number = Math.floor(t / 3600);
		let minst: number = Math.floor((t - hourst * 3600) / 60);
		let secondt: number = Math.floor((t - hourst * 3600) % 60);
		if (hourst > 24 * 30) {
			return i18n`离线：${Math.floor(hourst / 24 / 30)}月`;
		} else if (hourst > 24) {
			return i18n`离线: ${Math.floor(hourst / 24)}天`; //) + Math.floor(hourst / 24).toString() + (i18n('天'))
		} else if (hourst > 1) {
			return i18n`离线：${hourst}小时`; //') + hourst + ('小时')
		} else if (minst > 1) {
			return i18n`离线：${minst}分钟`; //') + minst + ('分钟')
		} else if (secondt > 1) {
			return i18n("离线：1分钟");
		}
		return ret;
	}

	/**
	 * 获取离线时间
	 *  0：显示在线
	 *  不满1分钟时：显示1分钟前，如：1分钟前
	 *	不满1小时时：显示X分钟前，如：X分钟前
	 *	不满1天时：显示X小时前，如：X小时前
	 *	不满1个月时：显示X天前，如：X天前
	 *	当离线超过月后：显示为 N月前，如：X月前
	 */
	public getTimeLeftDescBySecond(t: number = 0): string {
		let ret = i18n("在线");
		let hourst: number = Math.floor(t / 3600);
		let minst: number = Math.floor((t - hourst * 3600) / 60);
		let secondt: number = Math.floor((t - hourst * 3600) % 60);
		if (hourst >= 24 * 30) {
			return Math.floor(hourst / 24 / 30).toString() + i18n("个月前");
		} else if (hourst >= 24) {
			return Math.floor(hourst / 24).toString() + i18n("天前");
		} else if (hourst >= 1) {
			return hourst + i18n("小时前");
		} else if (minst >= 1) {
			return minst + i18n("分钟前");
		} else if (secondt > 1) {
			return i18n("1分钟前");
		}
		return ret;
	}

	/**服务器时间 */
	public getServerTime(isServerUTC = true): number {
		return GameMgr.getInstance().serverTime(isServerUTC);
	}

	/**开服时间，该方法返回开服当天0点的时间戳 */
	public getOpenServerTime(): number {
		// if (!this._openServerTime) {
		// 	// chl 服务器返回的开服时间固定是开服当天的0点
		// 	this._openServerTime = AgentMgr.Ins.loginGameR?.serverOpenDt;
		// 	// let dt = game.GameMVC.loginPy.loginGameVO.serverOpenDt
		// 	// let date = new Date(dt * 1000)
		// 	// date.setHours(0, 0, 0, 0)
		// 	// this._openServerTime = date.getTime() / 1000
		// }

		//切换号会留下数据，改成每次都去拿
		let dt = GameMgr.getInstance().changeLocalTime(AgentMgr.Ins.loginGameR?.serverOpenDt);
		let date = new Date(dt * 1000)
		date.setHours(0, 0, 0, 0)
		this._openServerTime = date.getTime() / 1000
		return this._openServerTime;
	}

	public getTimeInDaysAfterServerOpen(day: number) {
		return this.getOpenServerTime() + day * 86400;
	}

	/**返回开服天数 */
	public getServerOpenDays(): number {
		return Math.ceil((this.getServerTime() - this.getOpenServerTime()) / 86400);
	}

	/**
	 * 格式A  [[开始时间][结束时间][周几？]]  没有周几表示每一天
	 * ret :    "isOpen": 是否在开启时间,
	 *          "isWillOpenToday": 是否会在今天内开启,
	 *          "openTime": 开始时间,
	 *          "endTime": 结束时间,
	 *          "endTimeDt": 结束时间戳,
	 *          "openTimeDt": 开启时间戳,
	 *          "openDay": 周几的数组表示,
	 *          openDayTip: 周几的中文表示
	 */
	public checkIsOpen_FormatA(timeJson) {
		let time = timeJson;
		if (typeof timeJson == "string") {
			time = JSON.parse(timeJson);
		}
		let openTime = time[0];
		let endTime = time[1];
		let openDay = time[2] || [1, 2, 3, 4, 5, 6, 7];
		let ret = {
			isOpen: true,
			isWillOpenToday: true,
			openTime: openTime,
			endTime: endTime,
			endTimeDt: 0,
			openTimeDt: 0,
			openDay: openDay,
			openDayTip: "",
		};
		let serverTime = TimerManager.Ins.getServerTime(false);
		let dateObj = new Date();
		dateObj.setTime(serverTime * 1000);
		let today = dateObj.getDay();
		if (today == 0) today = 7;

		{
			let date = new Date(serverTime * 1000);
			date.setHours(openTime[0] || 0, openTime[1] || 0, openTime[2] || 0);
			if (serverTime < date.getTime() / 1000) {
				ret.isOpen = false;
			}
		}
		{
			let date = new Date(serverTime * 1000);
			date.setHours(endTime[0] || 0, endTime[1] || 0, endTime[2] || 0);
			if (serverTime > date.getTime() / 1000) {
				ret.isOpen = false;
			}
		}

		if (ret.isOpen) {
			if (openDay && openDay.indexOf(today) == -1) {
				ret.isOpen = false;
			}
		}

		if (openDay && openDay.indexOf(today) == -1) {
			ret.isWillOpenToday = false;
		} else {
			//今天过期了没
			dateObj.setTime(serverTime * 1000);
			dateObj.setHours(endTime[0] || 0, endTime[1] || 0, endTime[2] || 0);
			if (dateObj.getTime() / 1000 < serverTime) {
				ret.isWillOpenToday = false;
			}
		}

		if (!openDay || openDay.length == 7) {
			ret.openDayTip = i18n("每天");
		} else {
			for (let index in openDay) {
				let item = openDay[index];
				if (item == 0) item = 7;
			}
			openDay.sort((a: any, b: any) => {
				return a - b;
			});
			let days = [];
			let begin = openDay[0];
			let end = openDay[0];
			openDay.push(openDay[openDay.length - 1]);
			for (let i = 1; i < openDay.length; i++) {
				if (openDay[i]) {
					if (openDay[i] == end + 1) {
						end = openDay[i];
					} else {
						if (begin == end) {
							days.push(i18n(this.num2week[begin]));
						} else {
							days.push(i18n`${i18n(this.num2week[begin])}到${i18n(this.num2week[end])}`);
						}
						begin = end = openDay[i];
					}
				} else {
					break;
				}
			}
			ret.openDayTip = i18n`每`;
			for (let index in days) {
				let item = days[index];
				ret.openDayTip += item + "、";
			}
			//去掉结尾顿号
			ret.openDayTip = ret.openDayTip.slice(0, ret.openDayTip.length - 1);
		}

		let offsetHour = 0;
		if (ret.isWillOpenToday) {
		} else {
			let nextOpenDay = today;
			let found = false;
			for (let day of openDay) {
				if (day > nextOpenDay) {
					found = true;
					nextOpenDay = day;
					break;
				}
			}

			if (!found) {
				// chl 没有找到下一个开启时间，说明轮回了
				offsetHour = 7 - today + openDay[0] * 24;
			} else offsetHour = (nextOpenDay - today) * 24;
		}

		dateObj.setTime(serverTime * 1000);
		dateObj.setHours(endTime[0] + offsetHour, endTime[1] || 0, endTime[2] || 0);
		ret.endTimeDt = dateObj.getTime() / 1000;

		dateObj.setTime(serverTime * 1000);
		dateObj.setHours(openTime[0] + offsetHour, openTime[1] || 0, openTime[2] || 0);
		ret.openTimeDt = dateObj.getTime() / 1000;

		return ret;
	}
	/**
	 * 格式B  [星期几, 持续时间, [[开始时间], [结束时间]], 单双周？]
	 * ret :    "isOpen": 是否在开启时间,
	 *          "latestOpenDt": 最近的开启时间,
	 *          "latestEndDt": 最近的结束时间
	 */
	public checkIsOpen_FormatB(timeJson: string | number): { latestOpenDt: number; latestEndDt: number; isOpen: boolean } {
		let time = (typeof timeJson == "string" && JSON.parse(timeJson)) || timeJson;
		let openWeekDay = time[0];
		let openDuration = time[1];
		let openTime = time[2][0];
		let endTime = time[2][1];

		let isOddWeek;
		if (time[3] != undefined) {
			isOddWeek = TimerManager.Ins.isOddWeek();
		}

		let serverTime = TimerManager.Ins.getServerTime(false);
		let ret = {
			isOpen: false,
			latestOpenDt: 0,
			latestEndDt: 0,
		};

		if (isOddWeek != undefined) {
			let oddSatisfy = isOddWeek == (time[3] != 0);
			let inRange = (dateA: Date, dateB: Date) => {
				return serverTime >= dateA.getTime() / 1000 && serverTime < dateB.getTime() / 1000;
			};

			let openDate = new Date(serverTime * 1000);
			let endDate = new Date(serverTime * 1000);

			let curWeekDay = openDate.getDay() || 7;

			openDate.setDate(openDate.getDate() - (curWeekDay - openWeekDay));
			openDate.setHours(openTime[0], openTime[1], 0, 0);

			endDate.setTime(openDate.getTime());
			endDate.setDate(openDate.getDate() + openDuration - 1);
			endDate.setHours(endTime[0], endTime[1], 0, 0);

			if (!oddSatisfy) {
				openDate.setDate(openDate.getDate() - 7);
				endDate.setDate(endDate.getDate() - 7);
			}

			if (!inRange(openDate, endDate)) {
				if (serverTime >= endDate.getTime() / 1000) {
					openDate.setDate(openDate.getDate() + 14);
					endDate.setDate(endDate.getDate() + 14);
				}
			}

			ret.latestOpenDt = openDate.getTime() / 1000;
			ret.latestEndDt = endDate.getTime() / 1000;
			ret.isOpen = inRange(openDate, endDate);
		} else {
			let date = new Date(serverTime * 1000);

			let day = date.getDay() == 0 ? 7 : date.getDay();

			date.setDate(day >= openWeekDay && day <= openWeekDay + openDuration - 1 ? date.getDate() + openDuration - 1 - day + openWeekDay : date.getDate()); //date.setDate(date.getDate() + openDuration - 1)
			date.setHours(endTime[0], endTime[1], 0, 0);
			ret.latestEndDt = day >= openWeekDay && day <= openWeekDay + openDuration - 1 ? date.getTime() / 1000 : 0;

			// date = new Date(serverTime * 1000)
			date.setTime(serverTime * 1000);
			date.setDate(day > openWeekDay && day < openWeekDay + openDuration - 1 ? (ret.latestEndDt - serverTime > 0 ? date.getDate() : day - openWeekDay > 0 ? date.getDate() + openWeekDay + 7 - date.getDay() : date.getDate() + openWeekDay - date.getDay()) : day - openWeekDay > 0 ? date.getDate() + openWeekDay + 7 - day : date.getDate() + openWeekDay - day);
			date.setHours(openTime[0], openTime[1], 0, 0);
			ret.latestOpenDt = day > openWeekDay && day < openWeekDay + openDuration - 1 ? 0 : ret.latestEndDt - serverTime > 0 ? 0 : date.getTime() / 1000;

			ret.isOpen = serverTime >= ret.latestOpenDt && serverTime < ret.latestEndDt;
		}

		// ret.isOpen = true
		// ret.latestOpenDt = 0
		// ret.latestEndDt = this.getServerTime() + 100000
		return ret;
	}

	/**
	 * 格式C  [ [开始时间, 结束时间] ]
	 * 此接口认为是每天都开的 更具体的判断各模块各自判断
	 * ret :    "isOpen": 是否在开启时间,
	 *          "nextStatusDt": 最近的开启时间,
	 *          "status":0:错误   1 还没开  2开了还没结束
	 */
	public checkIsOpen_FormatC(timeJson) {
		let time = (typeof timeJson == "string" && JSON.parse(timeJson)) || timeJson;
		let timeConfig = [];
		let serverTime = TimerManager.Ins.getServerTime(false);
		let isOpen = false;
		let nextStatusDt = 0;
		let status = 0;
		for (let index in time) {
			let item = time[index];
			let date = new Date(serverTime * 1000);
			date.setHours(item[0][0], item[0][1], item[0][2] || 0);
			let openTime = Math.floor(date.getTime() / 1000);
			date.setHours(item[1][0], item[1][1], item[1][2] || 0);
			let endTime = Math.floor(date.getTime() / 1000);
			timeConfig.push(openTime);
			timeConfig.push(endTime);
		}

		if (serverTime < timeConfig[0]) {
			//第一轮还没开
			status = 1;
			nextStatusDt = timeConfig[0];
		} else if (serverTime > timeConfig[timeConfig.length - 1]) {
			//今天一轮结束了
			status = 1;
			nextStatusDt = timeConfig[0] + 24 * 86400;
		} else {
			for (let i = 0; i < timeConfig.length - 1; i++) {
				if (serverTime > timeConfig[i] && serverTime < timeConfig[i + 1]) {
					if (i % 2 == 0) {
						status = 2;
					} else {
						status = 1;
					}
					nextStatusDt = timeConfig[i + 1];
					break;
				}
			}
		}
		return {
			isOpen: status == 2,
			nextStatusDt: nextStatusDt,
			status: status,
		};
	}

	// openInfo来自checkIsOpen_FormatA的返回
	public getPopTipsByOpenTime(openInfo: any) {
		let h1 = openInfo.openTime[0];
		if (h1 < 10) h1 = `0${h1}`;
		let m1 = openInfo.openTime[1] || 0;
		if (m1 < 10) m1 = `0${m1}`;
		let s1 = openInfo.openTime[2] || 0;
		if (s1 < 10) s1 = `0${s1}`;

		let h2 = openInfo.endTime[0];
		if (h2 < 10) h2 = `0${h2}`;
		let m2 = openInfo.endTime[1] || 0;
		if (m2 < 10) m2 = `0${m2}`;
		let s2 = openInfo.endTime[2] || 0;
		if (s2 < 10) s2 = `0${s2}`;
		return `${openInfo.openDayTip}${h1}:${m1}:${s1}-${h2}:${m2}:${s2}`;
	}

	/**
	 * 单服模式专用
	 */
	public checkIsOpenForSingleServer(timeJson): { latestOpenDt: number; latestEndDt: number; isOpen: boolean } {
		let time = JSON.parse(timeJson);
		let openDay = time[0];
		let openDuration = time[1];
		let openTime = time[2][0];
		let endTime = time[2][1];

		let serverTime = TimerManager.Ins.getServerTime(false);
		let ret = {
			isOpen: false,
			latestOpenDt: 0,
			latestEndDt: 0,
		};

		let date = new Date(serverTime * 1000);

		let serverOpenDays = this.getServerOpenDays();
		if (serverOpenDays >= openDuration) {
			openDay = 1;
			serverOpenDays = ((serverOpenDays - 1) % openDuration) + 1;
		}

		date.setHours(openTime[0], openTime[1], 0, 0);
		date.setDate(date.getDate() + (openDay - serverOpenDays));
		ret.latestOpenDt = date.getTime() / 1000;

		date.setHours(endTime[0], endTime[1], 0, 0);
		date.setDate(date.getDate() + openDuration - 1);
		ret.latestEndDt = date.getTime() / 1000;

		if (serverTime > ret.latestEndDt) {
			date.setHours(openTime[0], openTime[1], 0, 0);
			date.setDate(date.getDate() + 1);
			ret.latestOpenDt = date.getTime() / 1000;

			date.setHours(endTime[0], endTime[1], 0, 0);
			date.setDate(date.getDate() + openDuration - 1);
			ret.latestEndDt = date.getTime() / 1000;
		}

		ret.isOpen = ret.latestOpenDt <= serverTime && ret.latestEndDt > serverTime;

		return ret;
	}

	/**
	 * endTime : [20:0:0]格式
	 * return  剩余时间的秒数
	 */
	public getLeftTime(endTime) {
		// let dateObj = new Date();
		// let serverTimer = TimerManager.Ins.getServerTime(false);
		// dateObj.setTime(serverTimer * 1000);
		// dateObj.setHours(endTime[0]);
		// dateObj.setMinutes(endTime[1]);
		// dateObj.setSeconds(endTime[2]);
		// return dateObj.getTime() / 1000 - serverTimer;

		return this.getLeftTime2(TimerManager.Ins.getServerTime(false), endTime);
	}

	/**
	 * 
	 * @param startTime number
	 * @param endTime [20:0:0]格式
	 * @returns 剩余时间的秒数
	 */
	public getLeftTime2(startTime: number, endTime: number[]) {
		let dateObj = new Date();
		let serverTimer = startTime;
		dateObj.setTime(serverTimer * 1000);
		dateObj.setHours(endTime[0]);
		dateObj.setMinutes(endTime[1]);
		dateObj.setSeconds(endTime[2]);
		return dateObj.getTime() / 1000 - serverTimer;
	}

	public createWeeklySchedule(): WeeklySchedule {
		return new WeeklySchedule();
	}

	/**
	 * return  第二天的时间
	 */
	public getNextDayTime(nowTime) {
		let date = new Date(nowTime * 1000);

		date.setDate(date.getDate());
		date.setHours(24.0, 0, 0);

		return date.getTime() / 1000;
	}

	/** 判断单双周*/
	public isOddWeek(dt?) {
		let curDate = new Date((dt || this.getServerTime(false)) * 1000);
		let curWeekDay = curDate.getDay() || 7;
		curDate.setDate(curDate.getDate() - curWeekDay + 1);
		let curIsOdd = Math.floor(curDate.getTime() / 1000 / 7 / 86400) % 2 == 1;
		return curIsOdd;
	}

	public caculateRound(startDt: number, oneRoundTime: number) {
		let servertime = TimerManager.Ins.getServerTime();
		if (servertime < startDt) return 0;
		return Math.ceil((servertime - startDt) / oneRoundTime);
	}
}

class TimerHandler implements IPoolInstance {
	/**执行间隔*/
	public delay: number = 0;
	/**是否重复执行*/
	public repeat: boolean;
	/**重复执行次数*/
	public repeatCount: number = 0;
	/**是否用帧率*/
	public userFrame: boolean;
	/**执行时间*/
	public exeTime: number = 0;
	/**处理函数*/
	public method: Function;
	/**处理函数所属对象*/
	public methodObj: any;
	/**完成处理函数*/
	public complateMethod: Function;
	/**完成处理函数所属对象*/
	public complateMethodObj: any;
	/**上次的执行时间*/
	public dealTime: number = 0;

	/**清理*/
	public clear(): void {
		this.method = null;
		this.methodObj = null;
		this.complateMethod = null;
		this.complateMethodObj = null;
	}

	public impl() {
		this.clear();
	}

	public recover() {
		this.clear();
	}
}

class WeeklySchedule {
	private _schedule: any;

	public constructor() {
		this._schedule = {};
	}

	/**加入时间表
	 * @param status 该时间段对应的状态
	 * @param days 该时间段包含的日期（weekDay），多天就传数组
	 * @param interval 时间区间，格式：[[开始时，开始分]，[结束时，结束分]]
	 */
	public addSchedule(status: any, days: Array<number> | number, interval: Array<any>, isOddWeek?) {
		if (!Array.isArray(days)) days = [days];
		if (!this._schedule[status]) this._schedule[status] = [];
		this._schedule[status].push({ status: status, days: days, interval: interval, isOddWeek: isOddWeek });
	}

	/**根据加入的时间表得到目前的状态，返回对应状态的数组 */
	public checkCurrentStatus(targetDt?): Array<any> {
		let ret = [];
		let curDate = new Date((targetDt || TimerManager.Ins.getServerTime(false)) * 1000);
		let curWeekDay = curDate.getDay() || 7;
		let curHour = curDate.getHours();
		let curMin = curDate.getMinutes();

		let curIsOdd = TimerManager.Ins.isOddWeek();

		for (let key in this._schedule) {
			let scheduleInfos = this._schedule[key];
			scheduleInfos.forEach((info) => {
				let status = info.status;
				let days = info.days;
				let interval = info.interval;
				let isOddWeek = info.isOddWeek;
				if (ret.indexOf(status) == -1 && days.indexOf(curWeekDay) != -1) {
					if (isOddWeek == undefined || isOddWeek == curIsOdd) {
						if ((curHour > interval[0][0] || (curHour == interval[0][0] && curMin >= interval[0][1])) && (curHour < interval[1][0] || (curHour == interval[1][0] && curMin < interval[1][1]))) {
							ret.push(status);
						}
					}
				}
			});
		}
		return ret;
	}

	/**获取当前所处的时间区间 */
	public getCurrentTimeInterval(targetStatus?) {
		let ret = {
			beginDt: 0,
			endDt: 0,
		};

		let curStatus = targetStatus || this.checkCurrentStatus()[0];
		if (curStatus != undefined) {
			let scheduleInfos = this._schedule[curStatus];

			let timeLine = [];
			let curIsOdd = TimerManager.Ins.isOddWeek();
			scheduleInfos.forEach((info) => {
				let isOddWeek = info.isOddWeek;
				info.days.forEach((day) => {
					if (isOddWeek === undefined) {
						timeLine.push([
							[day, info.interval[0][0], info.interval[0][1]],
							[day, info.interval[1][0], info.interval[1][1]],
						]);
					} else {
						if (isOddWeek === curIsOdd) {
							timeLine.push([
								[day - 14, info.interval[0][0], info.interval[0][1]],
								[day, info.interval[1][0], info.interval[1][1]],
							]);
							timeLine.push([
								[day, info.interval[0][0], info.interval[0][1]],
								[day, info.interval[1][0], info.interval[1][1]],
							]);
							timeLine.push([
								[day + 14, info.interval[0][0], info.interval[0][1]],
								[day, info.interval[1][0], info.interval[1][1]],
							]);
						} else {
							timeLine.push([
								[day - 7, info.interval[0][0], info.interval[0][1]],
								[day - 7, info.interval[1][0], info.interval[1][1]],
							]);
							timeLine.push([
								[day + 7, info.interval[0][0], info.interval[0][1]],
								[day + 7, info.interval[1][0], info.interval[1][1]],
							]);
						}
					}
				});
			});

			let newTimeline = [];
			let serverTime = TimerManager.Ins.getServerTime(false);
			let curDate = new Date(serverTime * 1000);
			let curDateDay = curDate.getDate();
			let curWeekDay = curDate.getDay() || 7;
			timeLine.forEach((timeInterval) => {
				let beginTime = timeInterval[0];
				let endTime = timeInterval[1];

				// 开始时间戳
				curDate.setTime(serverTime * 1000);
				curDate.setDate(curDateDay + beginTime[0] - curWeekDay);
				let beginDt = curDate.setHours(beginTime[1], beginTime[2], 0, 0) / 1000;

				// 结束时间戳
				curDate.setTime(serverTime * 1000);
				curDate.setDate(curDateDay + endTime[0] - curWeekDay);
				let endDt = curDate.setHours(endTime[1], endTime[2], 0, 0) / 1000;

				newTimeline.push([beginDt, endDt]);
			});

			newTimeline.sort((timeA, timeB) => {
				return timeA[0] - timeB[0];
			});

			let curStep = 0;
			while (curStep != newTimeline.length - 1) {
				let curInterval = newTimeline[curStep];
				let nextInterval = newTimeline[curStep + 1];

				if (curInterval[1] >= nextInterval[0]) {
					let newInterval = [Math.min(curInterval[0], nextInterval[0]), Math.max(curInterval[1], nextInterval[1])];
					newTimeline.splice(curStep, 2, newInterval);
				} else {
					curStep += 1;
				}
			}

			newTimeline.forEach((timeInterval) => {
				if (timeInterval[0] <= serverTime && timeInterval[1] > serverTime) {
					ret.beginDt = timeInterval[0];
					ret.endDt = timeInterval[1];
					// return ret
				}
			});
		}

		return ret;
	}

	/**重置时间表 */
	public resetSchedule() {
		for (let key in this._schedule) {
			delete this._schedule[key];
		}
	}
}
