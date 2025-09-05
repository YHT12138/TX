/*
 * @Descripttion: 
 * @version: 
 * @Author: Zeros
 * @Date: 2021-08-19 16:35:07
 * @LastEditors: yf
 * @LastEditTime: 2022-11-08 11:54:26
 */
import { AgentConfig, HostType } from "../../AgentConfig";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { HttpMgr } from "../../extension/http/HttpMgr";
import { AgentMgr } from "../agent/AgentMgr";
import { GameHttpMethodType } from "./GameHttpMethodType";
import { decode, encode } from "iconv-lite";

export class GameHttp {
    // http请求加密
    private static key = "suifengdashabi";

    public static get(hostType: HostType, args: Dictionary<string, string>, callback?: (err: Error, context: string, args?: any[]) => void, sign: boolean = true) {
        if (sign) {
            args.add("serVer", AgentMgr.Ins.serVer);
            args.add("os_code", AgentMgr.Ins.osCode);
            args.add("platform", AgentMgr.Ins.platform);
            args.add("subPlatform", AgentMgr.Ins.subPlatform);
            args.add("pt_id", AgentConfig.Ins.PtId);
            args.add("time", Date.now().toString());
            args.add("sign", GameHttp.calSign(args, GameHttpMethodType.Get));
        }

        let host = AgentConfig.Ins.getHost(hostType)
        if (!host) {
            console.error("host 不存在", hostType)
            return
        }
        let str = "";
        for (let i = 0; i < args.length; i++) {
            str += (i == 0 ? "" : "&") + args.getKeyByIndex(i) + "=" + args.getValueByIndex(i);
        }

        let realArgs = new Dictionary<string, string>();
        realArgs.add("data", encodeURIComponent(this.encode(str)));
        realArgs.add("encode", "1");
        HttpMgr.Ins.post(host, callback, realArgs, null, true);
    }


    public static calSign(params: Dictionary<string, string>, methodType: GameHttpMethodType): string {
        let keys = params.getKeys().cloneJsList();
        keys = keys.filter(item => item !== "sign");
        let sortedArr = keys.sort();
        let index = 1
        let paramsStr = ""
        for (let p in sortedArr) {
            if (index == 1) {
                if (methodType == GameHttpMethodType.Get)
                    paramsStr = paramsStr + `?${sortedArr[p]}=${params[sortedArr[p]]}`
                else
                    paramsStr = paramsStr + `${sortedArr[p]}=${params[sortedArr[p]]}`
            } else {
                paramsStr = paramsStr + `&${sortedArr[p]}=${params[sortedArr[p]]}`
            }
            index++;
        }

        let strMd5 = ""
        if (paramsStr.charAt(0) == '?')
            strMd5 = paramsStr.substring(1) + AgentMgr.Ins.loginKey;
        else
            strMd5 = paramsStr + AgentMgr.Ins.loginKey;
        let sign: string = new flamd5().hex_md5(strMd5);
        return sign.toLowerCase();
    }

    public static encode(str: string) {
        var bytes = encode(str, "utf8");
        var keyBytes = encode(this.key, "utf8");
        for (var i = 0; i < bytes.length; i++) {
            bytes[i] ^= keyBytes[i % keyBytes.length];
        }
        var base64Encoded = this.buffer2base64(bytes.buffer);
        return base64Encoded;
    }

    public static decode(base64String: string) {
        var bytes = this.base642buffer(base64String);
        var keyBytes = encode(this.key, "utf8");
        for (var i = 0; i < bytes.length; i++) {
            bytes[i] ^= keyBytes[i % keyBytes.length];
        }
        return decode(Buffer.from(bytes), "utf8");
    }

    // 将ArrayBuffer转换为Base64编码的字符串
    public static buffer2base64(buffer: ArrayBuffer): string {
        const bytes = new Uint8Array(buffer);
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return btoa(binary);
    }

    public static base642buffer(base64: string): Uint8Array {
        const binaryString = atob(base64);
        const length = binaryString.length;
        const bytes = new Uint8Array(length);

        for (let i = 0; i < length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }

        return bytes;
    }

}