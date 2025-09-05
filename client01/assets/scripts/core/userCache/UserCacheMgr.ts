/**
 * @description: 
 * @author: Zeros
 */

import { LogMgr } from "../../extension/log/LogMgr";
import { StreamMgr } from "../../extension/stream/StreamMgr";
import { UserCacheVo } from "../../extension/stream/vos/UserCacheVo";


/**
 * @description: 
 * @author: Zeros
 */
export class UserCacheMgr {
    private static _Ins: UserCacheMgr;
    public static get Ins(): UserCacheMgr {
        if (this._Ins == undefined) {
            this._Ins = new UserCacheMgr();
        }

        return this._Ins;
    }

    private constructor() {
    }

    private _userId?: string;
    //用于修改数据缓存，当版本号变化时，舍弃所有缓存数据
    private _version: number = 2;

    private _dateStr : string;

    public login(id: string) {
        this._userId = id;
    }

    public logout() {
        this._userId = undefined;
    }

    //date
    public setDateStr(str: string){
        this._dateStr = str;
    }

    /**
     * @description: 获取用户数据对象
     * @param key 键值
     * @return: 
     */
    public getData<T>(key: string): T | undefined {
        if (this._userId == undefined) {
            LogMgr.logError("没有登录，无法获取用户数据！")
            return undefined;
        }

        let dataStr = localStorage.getItem(this.getUserKey(key));
        // if (dataStr == undefined) // 不能用 undefined 判断，在微信环境下 localStorage.getItem 有可能取出空字符串。
        if (!dataStr)
            return undefined;

        // console.log("读取数据", key, dataStr)
        return StreamMgr.Ins.getVo(dataStr) as T;
    }

    /**
     * @description: 获取用户数据对象
     * @param key 键值
     * @return: 
     */
    public getBaseTypeData(key: string): number | string {
        if (this._userId == undefined) {
            LogMgr.logError("没有登录，无法获取用户数据！")
            return undefined;
        }

        let dataStr = localStorage.getItem(this.getUserKey(key));
        // if (dataStr == undefined) // 不能用 undefined 判断，在微信环境下 localStorage.getItem 有可能取出空字符串。
        if (!dataStr)
            return undefined;

        // console.log("读取数据", key, dataStr)
        let vo: UserCacheVo = StreamMgr.Ins.getVo(dataStr)
        if (vo) {
            if (vo.type == "number") {
                return parseInt(vo.data)
            } else if (vo.type == "string") {
                return vo.data
            }
        }
        return undefined
    }

    /**
     * @description: 保存用户数据对象
     * @param key 键值
     * @param vo 数据
     */
    public saveData(key: string, vo: object) {
        // console.log("保存数据", key, vo)
        if (this._userId == undefined) {
            LogMgr.logError("没有登录，无法获保存户数据！")
            return undefined;
        }

        if (vo == undefined)
            return;

        let dataStr = StreamMgr.Ins.getByteStr(vo);
        localStorage.setItem(this.getUserKey(key), dataStr);
    }


    /**
     * @description: 保存用户数据对象 
     * @param key 键值
     * @param data 数据
     */
    public saveBaseTypeData(key: string, data: number | string) {
        // console.log("保存数据", key, vo)
        if (this._userId == undefined) {
            LogMgr.logError("没有登录，无法获保存户数据！")
            return undefined;
        }

        if (data == undefined)
            return;

        let vo = new UserCacheVo()
        if (typeof data == "number") {
            vo.data = data + ""
            vo.type = "number"
        } else if (typeof data == "string") {
            vo.data = data
            vo.type = "string"
        }

        let dataStr = StreamMgr.Ins.getByteStr(vo);
        localStorage.setItem(this.getUserKey(key), dataStr);
    }

    /**
     * 删除用户数据
     * @param key 键值
     */
    public removaData(key: string) {
        if (this._userId == undefined) {
            LogMgr.logError("没有登录，无法删除用户数据！")
            return undefined;
        }

        localStorage.removeItem(this.getUserKey(key));
    }

    /**
     * @description: 检查是否有指定的用户数据
     * @param key
     */
    public hasData(key: string): boolean {
        // return localStorage.getItem(this.getUserKey(key)) == undefined; // 不能用 undefined 判断，在微信环境下 localStorage.getItem 有可能取出空字符串。
        return !!localStorage.getItem(this.getUserKey(key));
    }

    /**
     * @description: 获取全局数据对象
     * @param key 键值
     * @return: 
     */
    public getGlobalData<T>(key: string): T | undefined {
        // console.log("获取全局数据", key)
        let dataStr = localStorage.getItem(this.getGlobalKey(key));
        // if (dataStr == undefined) // 不能用 undefined 判断，在微信环境下 localStorage.getItem 有可能取出空字符串。
        if (!dataStr)
            return undefined;

        return StreamMgr.Ins.getVo(dataStr) as T;
    }

    /**
     * @description: 保存全局数据对象
     * @param key 键值
     * @param vo 数据
     * @return: 
     */
    public saveGlobalData(key: string, vo: object) {
        // console.log("保存全局数据", key, vo)
        if (vo == undefined)
            return;

        let dataStr = StreamMgr.Ins.getByteStr(vo);
        localStorage.setItem(this.getGlobalKey(key), dataStr);
    }

    /**
     * @description: 保存用户数据对象
     * @param key 键值
     * @param vo 数据
     * @return: 
     */
    public saveTodayData(key: string, vo: object) {
        // console.log("保存数据", key, vo)
        if (this._userId == undefined) {
            LogMgr.logError("没有登录，无法获保存户数据！")
            return undefined;
        }

        if (vo == undefined)
            return;

        let dataStr = StreamMgr.Ins.getByteStr(vo);
        localStorage.setItem(this.getUserTodayKey(key), dataStr);
    }

    public getTodayData<T>(key: string): T | undefined {
        if (this._userId == undefined) {
            LogMgr.logError("没有登录，无法获取用户数据！")
            return undefined;
        }
        let dataStr = localStorage.getItem(this.getUserTodayKey(key));
        // if (dataStr == undefined) // 不能用 undefined 判断，在微信环境下 localStorage.getItem 有可能取出空字符串。
        if (!dataStr)
            return undefined;

        // console.log("读取数据", key, dataStr)
        return StreamMgr.Ins.getVo(dataStr) as T;
    }

    private getUserKey(key: string) {
        return this._userId + "_" + key + "_" + this._version;
    }

    private getUserTodayKey(key: string) {
        return this._userId + "_" + this._dateStr + "_" + key + "_" + this._version;
    }

    private getGlobalKey(key: string) {
        return key + "_" + this._version;
    }
}