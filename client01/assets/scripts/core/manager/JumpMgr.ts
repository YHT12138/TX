/*
 * @Author: your name
 * @Date: 2021-04-06 10:57:45
 * @LastEditTime: 2023-02-14 16:32:34
 * @LastEditors: yf
 * @Description: 业务用跳转  打开界面模块
 * @FilePath: /client/assets/scripts/extension/view/JumpMgr.ts
 */

import { RefClass } from "../../extension/basecore/RefDecorator";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { View } from "../../extension/view/compoment/View";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { ActivityModule } from "../../module/activity/ActivityModule";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BaseView } from "../view/compoment/BaseView";
import { UIMgr } from "./UIMgr";

@RefClass
export class JumpMgr {
	private static _Ins: JumpMgr;

	private _activityCode = 1000000
	private _EnumToViewConfig: { [moduleId: number]: Function | { new(...args: any) } | string } = {};
	private needToCloseOthers = [MODULE_Common_Enum.CityMain, MODULE_Common_Enum.Hero, MODULE_Common_Enum.Risk, MODULE_Common_Enum.Bag, MODULE_Common_Enum.Guild]

	public static get Ins(): JumpMgr {
		if (this._Ins == null) {
			this._Ins = new JumpMgr();
		}
		return this._Ins;
	}

	/**
	 * @description: 打开界面都能用这个 适配枚举、类 有特别需求的可以调用 UIMgr.Ins.open
	 * @param {object} classInfo
	 * @param {any} viewParams
	 * @return {*}
	 */
	public jumpTo<T extends View>(classInfo: { new(...args: any): T } | Number | string, viewParams?: any): boolean {
		if (classInfo)
			if (typeof classInfo == "number") {
				if (this.needToCloseOthers.indexOf(classInfo) >= 0) {
					UIMgr.Ins.closeAllViewAndPanel()
				}
				if (classInfo > this._activityCode) {
					let actCode = classInfo % this._activityCode;
					ActivityModule.Ins.openViewByCode(actCode)
					return
				}
				let config = this.getModuleJumpConfig(classInfo);
				if (config) {
					//不能直接判断是不是函数  new(): T 这个也是函数
					if (jsInstanceof(config, BaseView)) {
						this.jumpTo(<any>config, viewParams);
					} else if (typeof config == "string") {
						let clazz = ClassUtils.getClass(config);
						UIMgr.Ins.open(clazz, UILayerType.View, viewParams);
					} else {
						(<Function>config)();
					}
					return true;
				} else {
					console.log(`模块${classInfo}跳转配置不存在`);
				}
			} else {
				if (typeof classInfo == "string") {
					classInfo = ClassUtils.getClass(classInfo);
				}
				UIMgr.Ins.open(<any>classInfo, UILayerType.View, viewParams);
				return true;
			}
		return false;
	}

	/**
	 * @description: 把模块id和打开操作绑定的函数
	 * @param {Number} num_module
	 * @param {object} config
	 * @return {*}
	 */
	public addModuleJumpConfig<T extends View>(num_module: Number, config: { new(): T } | Function | string): void {
		let str_module = num_module.toString();
		if (!this._EnumToViewConfig[str_module]) {
			this._EnumToViewConfig[str_module] = config;
		} else {
			console.log(`模块${num_module}跳转配置已存在`);
		}
	}

	public remoModuleJumpConfig<T extends View>(num_module: Number, config: { new(): T } | Function | string): void {
		let str_module = num_module.toString();
		if (this._EnumToViewConfig[str_module] && this._EnumToViewConfig[str_module] == config) {
			this._EnumToViewConfig[str_module] = null;
		}
	}

	public getModuleJumpConfig<T extends View>(num_module: Number): { new(): T } | Function | string {
		let str_module = num_module.toString();
		return this._EnumToViewConfig[str_module];
	}

	public close<T extends View>(classInfo: { new(...args: any): T } | string, isPlayAnimation: boolean = true, isDestroy: boolean = false) {
		UIMgr.Ins.close(classInfo, isDestroy);
	}
}

export function jsInstanceof(child: any, parent: any): Boolean {
	const SP = parent.prototype.__classname__; //构造函数原型

	while (child !== null) {
		//===严格比较，同类型同值
		if (child.prototype && child.prototype.__classname__ === SP) return true;

		child = child.__proto__; // 沿着原型链重新赋值
	}
	return false;
}
