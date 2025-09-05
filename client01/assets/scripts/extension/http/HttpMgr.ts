import { GameHttp } from "../../core/http/GameHttp";
import { Dictionary } from "../basecore/Dictionary";
import { LogMgr } from "../log/LogMgr";
import { HttpResponseVo } from "./HttpResponseVo";

/**
 * @description:
 * @author: Zeros
 */
export class HttpMgr {
    private static _Ins: HttpMgr;

    public static get Ins(): HttpMgr {
        if (this._Ins == null) {
            this._Ins = new HttpMgr();
        }
        return this._Ins;
    }

    //回调缓存库
    private _store: Dictionary<string, HttpResponseVo> = new Dictionary<string, HttpResponseVo>();
    //　检查合法性正则
    private reg = /[^\u4e00-\u9fa5a-zA-Z0-9]/gi;


    private emojiReg = /[\ud800-\udbff]|[\udc00-\udfff]/g;

    public isHttps = false;

    /**
     * @description: 请求
     * @param url 请求地址
     * @param callback 回调函数
     * @param args 回调函数
     * @param urlArgs url拼接参数，会以&name=value形式拼接在url之后
     * @param args 回调参数
     */
    public get(url: string, callback?: (err: Error, context: string, args?: any[]) => void, urlArgs?: Dictionary<string, string>, args?: any[], isEncode: boolean = false) {
        if (urlArgs) {
            for (let i = 0; i < urlArgs.length; i++) {
                url += (i == 0 ? "?" : "&") + urlArgs.getKeyByIndex(i) + "=" + urlArgs.getValueByIndex(i);
            }
        }
        //替换掉奇奇怪怪的字符
        url = url.replace(this.emojiReg, (char) => {
            return char.charCodeAt(0).toString(16);
        });

        url = encodeURI(url)

        let hr = new HttpResponseVo();
        hr.callback = callback;
        hr.args = args != undefined && args.length > 0 ? args : undefined;
        hr.isEncode = isEncode;

        let xhr = new XMLHttpRequest();
        if (this._store.contains(url))
            this._store.setValue(url, hr);
        else
            this._store.add(url, hr);

        LogMgr.log("【HttpMgr】get: " + url);
        xhr.onreadystatechange = this.responseHandler.bind(this, xhr, url);
        xhr.open("GET", url);
        if (isEncode) {
            xhr.setRequestHeader("encode", "1");
        }
        xhr.send();
    }


    /**
     * @description: Post消息
     * @param url
     */
    public post(url: string, callback?: (err: Error, context: string, args?: any[]) => void, urlArgs?: Dictionary<string, string>, args?: any[], isEncode: boolean = false) {
        LogMgr.log("【HttpMgr】Post: " + url);

        let paramStr = '';
        for (let i = 0; i < urlArgs.length; i++) {
            paramStr += (i == 0 ? "" : "&") + urlArgs.getKeyByIndex(i) + "=" + urlArgs.getValueByIndex(i);
        }

        //替换掉奇奇怪怪的字符
        url = url.replace(this.emojiReg, (char) => {
            return char.charCodeAt(0).toString(16);
        });
        url = encodeURI(url)

        let hr = new HttpResponseVo();
        hr.callback = callback;
        hr.args = args != undefined && args.length > 0 ? args : undefined;
        hr.isEncode = isEncode;
        
        if (this._store.contains(url + paramStr))
            this._store.setValue(url + paramStr, hr);
        else
            this._store.add(url + paramStr, hr);

        let xhr = new XMLHttpRequest();
        xhr.onreadystatechange = this.responseHandler.bind(this, xhr, url + paramStr);
        xhr.open("post", url);
        if (isEncode) {
            xhr.setRequestHeader("encode", "1");
        }
        if (urlArgs == null)
            xhr.send();
        else {
            xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
            xhr.send(paramStr);
        }

    }

    /**
     * @description: 获取服务器信息
     * @param event
     */
    public responseHandler(xhr: XMLHttpRequest, url: string, event: ProgressEvent): any {
        if (xhr && xhr.readyState === 4) {

            LogMgr.log("【HttpMgr】Response: " + url);
            let info = this._store.remove(url);
            if (info) {
                if (info.callback != undefined) {
                    if (xhr.status >= 200 && xhr.status < 300) {
                        //成功
                        if (info.isEncode) {
                            // 数据解密
                            info.callback(null, xhr.responseText, info.args);
                        } else {
                            info.callback(null, xhr.responseText, info.args);
                        }
                    }
                    else {
                        //失败
                        LogMgr.log("【HttpMgr】请求失败:", url);
                        let err = new Error();
                        err.message = i18n("请求失败");
                        info.callback(err, null, info.args);
                    }
                }
            } else {
                LogMgr.log("【HttpMgr】请求失败:", url);
            }
        }
    }

    //没用目前
    // public static getProtocolPrefix() {
    //     if (HttpMgr.isHttps()) {
    //         return "https://";
    //     } else {
    //         return "http://";
    //     }
    // }



    /**
     * MD5加密
     * @param paramsDic Url请求参数
     * @returns 加密后的字符串
     */
    public encrypyByMD5(paramsDic: Dictionary<string, string>): string {
        let paramsStr = "";

        for (let i = 0, len = paramsDic.length; i < len; i++) {
            paramsStr += "&" + paramsDic.getKeyByIndex(i) + "=" + paramsDic.getValueByIndex(i);
        }
        if (paramsStr.charAt(0) === "&") {
            paramsStr = paramsStr.substring(1);
        }

        return new md5().hex_md5(paramsStr);
    }


    /**
     * 检查字符串是否合法
     * @param str 被检查的字符串
     * @param needTips 是否需要弹出提示
     * @returns 是否合法
     */
    public checkStrLegal(str: string, needTips?: boolean): boolean {
        if ((str.match(this.reg) || str.match(this.emojiReg)) && needTips) {
            console.log("不能包含特殊字符");
            return false;
        } else
            return true;
    }

    /**
     * 检查字符串是否包含emoji
     * @param str 被检查的字符串
     * @param needTips 是否需要弹出提示
     * @returns 是否合法
     */
    public checkStrHasEmoji(str: string, needTips?: boolean): boolean {
        if ((str.match(this.emojiReg)) && needTips) {
            console.log("不能包含特殊字符");
            return false;
        } else
            return true;
    }

}