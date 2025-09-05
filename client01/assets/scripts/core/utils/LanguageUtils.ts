import { LanguageType } from "../../extension/language/LanguageType";
import { SettingModule } from "../../module/setting/SettingModule";
import { SDKMgr } from "./SDKMgr";

export class LanguageUtils {

    // //找不到key则加载en
    // private static _lanmap = {
    //     // "zh-tw": "TW",
    //     "zh-cn": "cn",
    //     "en": 'en',
    //     "ko-KR": 'gko',
    //     "ko": "gko",
    //     "vi": "vi",
    //     "vi-Vn": "vi",
    //     "ja-jp": "gja",
    //     "ja": "gja",
    // }

    // //多语言资源映射表
    // private static LanCfg = {
    //     "en": {
    //         "res_postfix": 'en',
    //         "staticLan": 'en',
    //         "closemodule": [],
    //     },
    //     "cn": {
    //         "res_postfix": 'cn',
    //         "staticLan": 'cn',
    //         "closemodule": [],
    //     },
    //     "gko": {
    //         "res_postfix": 'ko',
    //         "staticLan": 'ko',
    //         "closemodule": [],
    //     },
    //     "vi": {
    //         "res_postfix": 'vi',
    //         "staticLan": 'vi',
    //         "closemodule": [],
    //     },
    //     "TW": {
    //         "res_postfix": 'TW',
    //         "staticLan": 'TW',
    //         "closemodule": [],
    //     },
    //     "gTW": {
    //         "res_postfix": 'TW',
    //         "staticLan": 'gTW',
    //         "closemodule": [],
    //     },
    //     "ko": {
    //         "res_postfix": 'ko',
    //         "staticLan": 'ko',
    //         "closemodule": [],
    //     },
    //     "ja": {
    //         "res_postfix": 'ja',
    //         "staticLan": 'ja',
    //         "closemodule": [MODULE.HeroDefend, MODULE.Immortal, MODULE.Stock, MODULE.LoseWorld,
    //         MODULE.RoleSkill, MODULE.TribeBattle, MODULE.RiskDifficulty, MODULE.HeroArtifactAddition],
    //     },
    //     "gja": {
    //         "res_postfix": 'ja',
    //         "staticLan": 'gja',
    //         "closemodule": [],
    //     },
    // }

    private static _instance: LanguageUtils;
    constructor() {
        //this.setLanguage("CN")
    }
    public static getInstance(): LanguageUtils {
        if (this._instance == null) {
            this._instance = new LanguageUtils();

            // if ((<any>window).getAgentConfig && (<any>window).getAgentConfig()) {
            //     let config = (<any>window).getAgentConfig();
            //     if (config && config["isChecking"]["language"]) {
            //         LanguageUtils.__FIX_LANGUAGE__ = config["isChecking"]["language"] || 'en';
            //     }
            // }
        }
        return this._instance;
    }

    private _language = '';
    private _language_res_postfix = '';

    private _text = {};
    private _staticMap = {};

    private _currencyMap = {}
    private _currencyCode = ""
    private _price_currency_code = ""
    private _currencyRate = 1
    private _currencyOrder = 0; // 0 数字在前，货币在后

    public static __DEFAULT_LANGUAGE__: string = ''
    public static __FIX_LANGUAGE__: string = null;


    // public get(str: string): string {
    //     let ret = this._staticMap[str]
    //     if (ret) {
    //         return ret;
    //     } else {
    //         // if(this._text[str]){
    //         //     console.log("i18n动态", str)
    //         // }else{
    //         //     console.log("i18n静态", str)
    //         // }
    //         //return this._text[str] ? '@i.'+this._text[str] : str;
    //         ret = this._text[str] || str;
    //         if ((<any>window).__STRING_FILTER__ && (this._language == 'en' || this._language == 'gko')) {
    //             var reg = /[\u4e00-\u9fa5]/g;
    //             if (ret) {
    //                 var p = ret
    //                 ret = ret.replace(reg, "");
    //                 if (p != ret) {
    //                     console.log("cn word", p);
    //                 }
    //             }
    //         }
    //         return ret;
    //     }
    // };

    // public getResForLan(res: string, isEffect = false) {
    //     let ret = res
    //     if (this._language != "") {
    //         if (isEffect) {         // 特效特殊判断
    //             if (this._language == "gko" || this._language == "gja" || this._language == "gTW") {//国际韩语/国际日语多一层翻译处理
    //                 if (RES.getResourceInfo(`${res}_${this._language}_ske_dbbin`) || RES.getResourceInfo(`${res}_${this._language}_skeleton_dbbin`)) {
    //                     ret += `_${this._language}`
    //                 } else if (RES.getResourceInfo(`${res}_${this._language_res_postfix}_ske_dbbin`) || RES.getResourceInfo(`${res}_${this._language_res_postfix}_skeleton_dbbin`)) {
    //                     ret += `_${this._language_res_postfix}`
    //                 }
    //             } else {
    //                 if (RES.getResourceInfo(`${res}_${this._language_res_postfix}_ske_dbbin`)
    //                     || RES.getResourceInfo(`${res}_${this._language_res_postfix}_skeleton_dbbin`)
    //                     || RES.getResourceInfo(`${res}_${this._language_res_postfix}_mc_json`)) {
    //                     ret += `_${this._language_res_postfix}`
    //                 }
    //             }
    //         } else {                // 普通类型
    //             let lanRes = this.getLanRes(res)
    //             if (lanRes != undefined) {
    //                 if (lanRes.indexOf('.') < 0) {
    //                     if (this._language == "gko" || this._language == "gja" || this._language == "gTW") {//国际韩语多一层翻译处理
    //                         let lanRes2 = this.getLanRes(res, this._language)
    //                         if (RES.getResourceInfo(lanRes2)) {
    //                             ret = lanRes2
    //                         } else {
    //                             if (RES.getResourceInfo(lanRes)) {
    //                                 ret = lanRes
    //                             }
    //                         }
    //                     } else {
    //                         if (RES.getResourceInfo(lanRes)) {
    //                             ret = lanRes
    //                         }
    //                     }
    //                 } else {            // 合图类型
    //                     let splits = lanRes.split('.')
    //                     let info = <any>RES.getResourceInfo(splits[0])
    //                     if (info && info.subkeys.indexOf(splits[1]) >= 0) {
    //                         ret = lanRes
    //                     }
    //                 }
    //             }
    //         }
    //     }
    //     return ret
    // }


    // private getLanRes(res: string, postfix: string = "") {
    //     let ret = ""
    //     if (undefined == res) return res;
    //     if (res.indexOf('.') >= 0) {
    //         let split = res.split(".")
    //         ret = `${split[0]}.${split[1]}_${postfix || this._language_res_postfix}`
    //     } else {
    //         let split = res.split("_")
    //         let ext = split.pop()
    //         ret = `${split.join("_")}_${postfix || this._language_res_postfix}_${ext}`
    //     }
    //     return ret;
    // }

    public getLanguage(): string {
        return this._language;
    }

    // public getLanguageResPostfix(): string {
    //     return this._language_res_postfix
    // }

    // public setLanguage(language) {
    //     if (this._language == language)
    //         return

    //     this._language = language;
    //     this._language_res_postfix = LanguageUtils.LanCfg[this._language].res_postfix

    //     if (this._language != "") {
    //         this._text = {};
    //         this._staticMap = staticTextMap[LanguageUtils.LanCfg[this._language].staticLan]
    //         console.log("语言配置", this._staticMap)
    //     } else {
    //         this._text = {};
    //         this._staticMap = {};
    //     }
    // }


    // public loadLocaLanguage() {
    //     if (this.getSystemLan() == "ko" || this.getSystemLan() == "ko-KR") {
    //         if ((<any>window).getAgentConfig && (<any>window).getAgentConfig()) {
    //             let config = (<any>window).getAgentConfig();
    //             if (config["channelName"] && config["channelName"] == "brave_ko_ios") {
    //                 return "ko"
    //             }
    //         }
    //     }
    //     return egret.localStorage.getItem("language_local_setting2") || LanguageUtils.__FIX_LANGUAGE__ || LanguageUtils._lanmap[this.getSystemLan()] || LanguageUtils.__DEFAULT_LANGUAGE__;
    // }

    // //全为小写,例如zh-CN 会转换为 zh-cn
    // private getSystemLan() {
    //     let lan = LanguageUtils.__FIX_LANGUAGE__ || LanguageUtils.__DEFAULT_LANGUAGE__;
    //     if ((<any>window).__NATIVE_LAN__ != null) {
    //         lan = (<any>window).__NATIVE_LAN__.toLowerCase()
    //     }
    //     let ret = lan
    //     let lanPair = lan.split("-")
    //     if (lanPair[0] != 'zh') {
    //         ret = lanPair[0];
    //     }
    //     console.log("sys lan", ret)
    //     return ret;
    // }


    // public setLocalLanguage(language) {
    //     language = language || "";
    //     language = language == "CN" ? "" : language;
    //     egret.localStorage.setItem("language_local_setting2", language);
    // }

    // public loadLanguageJson() {
    //     if (this._language != "") {
    //         this._text = RES.getRes(`${this._language}_json`);
    //         console.log("语言配置", `${this._language}_json`)
    //         console.log(this._text)
    //     } else {
    //         this._text = {};
    //     }
    // }

    // //内网渠道设置
    // public setTestEvnAgentCode() {
    //     //内网渠道修改
    //     if (Utils.agentConfig.AgentCode == "oversea_latest_global") {
    //         Utils.agentConfig.AgentCode = "oversea_latest_global" + '_' + this._language.toLowerCase();
    //     }
    // }

    public getPriceDiscountByLan(price: number, style: number = 0) {
        let lan = this.getLanguage();

        if (price % 10 != 0) { //传入只是一个十位数
            price = price * 10;
        }

        let discount = 0
        switch (lan) {
            case "ko":
            case "gko": {
                discount = 100 - price
                break;
            }
            case "ja":
            case "gja":
            case "en": {
                discount = 100 - price
                break;
            }
            case "gTW":
            case "TW": {
                discount = 100 - price
                break;
            }
            case "cn": {
                discount = price / 10
                break;
            }
        }
        let ret = ""
        switch (style) {
            case 0: {
                ret = `${discount}%`
                break;
            } case 1: {
                ret = i18n`${discount}折`
                break
            } case 2: {
                ret = discount.toString()
                break;
            }
            default: {
                ret = `${discount}%`
                break
            }
        }
        return ret;
    }

    public getPriceTextByLan(price: number) {
        // let ret = "";
        // let lan = SettingModule.Ins.language;
        // let suffix = SDKMgr.Ins.globalIAPSuffix
        // switch (lan) {
        //     case LanguageType.ChineseTraditional: {
        //         ret = `${suffix}${price}`;
        //         break;
        //     }
        //     default: {
        //         ret = `${price}${suffix}`;
        //     }
        // }
        return `$${price}`;;
    }

    public getPriceTextByLan2(price: number, IAPSuffix: string, decimals: number = 1): string[] {
        let ret = [];
        let lan = this.getLanguage();
        switch (lan) {
            case "gja":
            case "en": {
                let tmp = this.currencyConversion(price, IAPSuffix, decimals)
                if (this._currencyOrder == 0) {
                    ret.push(price);
                    ret.push(IAPSuffix);
                } else {
                    ret.push(IAPSuffix);
                    ret.push(price);
                }
                break;
            }
            case "cn":
                {
                    ret.push(IAPSuffix);
                    ret.push(price);
                    break;
                }
            case "gko":
                {
                    let tmp = this.currencyConversion(price, IAPSuffix, decimals)
                    ret.push(tmp['price']);
                    ret.push(tmp['IAPSuffix']);
                    break;
                }
            case "gTW":
            case "TW":
                {
                    let tmp = this.currencyConversion(price, IAPSuffix, decimals)
                    ret.push(tmp['IAPSuffix']);
                    ret.push(tmp['price']);
                    break;
                }
            default: {
                ret.push(price);
                ret.push(IAPSuffix);
                break;
            }
        }
        return ret;
    }


    public currencyConversion(price, IAPSuffix, decimals: number = 1) {
        let ret = {}

        // if(this._language == "TW"){
        //     let newPrice = Math.floor(price * 1000000 + 0.005).toString()

        //     if(this._price_currency_code == "TWD"){
        //         IAPSuffix = "NT$"
        //     }else if(this._price_currency_code == "HKD"){
        //         IAPSuffix = "HK$"
        //     }else{
        //         IAPSuffix = this._currencyCode
        //     }
        //     // this._price_currency_code = "HKD"
        //     // IAPSuffix = "NT$"
        //     // this._currencyRate = 8.43

        //     // console.log("输出数据", price, newPrice, IAPSuffix)
        //     if (this._currencyMap[newPrice]){
        //         price = this._currencyMap[newPrice]
        //         // console.log("输出数据1", price, IAPSuffix)
        //     }else{
        //         price = Math.floor(price * this._currencyRate * 100) / 100
        //         // console.log("输出数据2", price, IAPSuffix)
        //     }
        //     if(this._price_currency_code == "TWD" || this._price_currency_code == "HKD"){
        //         if(decimals == 1){
        //             price = Math.floor(price)
        //         }else{
        //             price = Math.ceil(price)
        //         }   
        //     }
        // }
        // if (this._language == "gko") {

        // this._price_currency_code = "KRW"
        // // IAPSuffix = "₩"
        // // this._currencyRate = 1131.9797979797981
        // if (this._price_currency_code == "KRW") {
        //     let newPrice = Math.floor(price * 1000000 + 0.005).toString()
        //     IAPSuffix = "원"
        //     // console.log("输出数据", price, newPrice, IAPSuffix)
        //     if (this._currencyMap[newPrice]) {
        //         price = this._currencyMap[newPrice]
        //         // console.log("输出数据1", price, IAPSuffix)
        //     } else if (newPrice == "3990000") {
        //         price = 4900
        //     } else {
        //         price = Math.floor(price * this._currencyRate * 100) / 100
        //         // console.log("输出数据2", price, IAPSuffix)
        //     }
        //     if (decimals == 1) {
        //         price = Math.floor(price)
        //     } else {
        //         price = Math.ceil(price)
        //     }
        // }
        // } else {
        // if (this._currencyCode != "") {
        //     IAPSuffix = this._currencyCode
        //     let newPrice = Math.floor(price * 1000000 + 0.005).toString()
        //     // console.log("输出数据", price, newPrice, IAPSuffix)
        //     if (this._currencyMap[newPrice]) {
        //         price = this._currencyMap[newPrice]
        //         // console.log("输出数据1", price, IAPSuffix)                
        //     } else {
        //         price = Math.floor(price * this._currencyRate * 100) / 100
        //         // console.log("输出数据2", price, IAPSuffix)
        //     }
        // }
        // }
        return {
            'price': price,
            'IAPSuffix': IAPSuffix,
        }
    }

    // public getRomanNumber(num: number): string {
    //     if (num) {
    //         let lan = this.getLanguage();
    //         let ret = num.toString();
    //         switch (lan) {
    //             case "en": {
    //                 ret = RomanNumerals[num]
    //                 break;
    //             }
    //             default: {

    //                 break
    //             }
    //         }
    //         return ret;
    //     }
    // }

    // public getActivityHelp(config) {
    //     let strRet = []
    //     let defaultConfig = null
    //     for (let key in config) {
    //         if (!defaultConfig) {
    //             defaultConfig = config[key]
    //         }
    //         if (this._language == key) {
    //             return config[key]
    //         }
    //     }
    //     return defaultConfig || config
    // }


    // public get closeModuleMap(): any[] {
    //     return LanguageUtils.LanCfg[this._language].closemodule;
    // }

    // //多语言字符截取
    // private substring_cn(str, start, end): string {
    //     var len = end - start;
    //     var newLength = 0;
    //     var newStr = "";
    //     var chineseRegex = /[^\x00-\xff]/g;
    //     var singleChar = "";
    //     var strLength = str.replace(chineseRegex, "**").length;
    //     // console.log("处理语言", str, start, end);
    //     for (var i = 0; i < strLength; i++) {
    //         singleChar = str.charAt(i).toString();
    //         let bit_len = 0
    //         if (singleChar.match(chineseRegex) != null) {
    //             bit_len = 2;
    //         } else {
    //             bit_len = 1;
    //         }
    //         // console.log("处理是1", newLength, singleChar, bit_len)
    //         if (newLength >= start && newLength + bit_len <= len) {
    //             newStr += singleChar;
    //             newLength += bit_len;
    //         }
    //         // console.log("处理是2", newLength, newStr);
    //         if (newLength > len) {
    //             break
    //         }
    //     }
    //     return newStr;
    // }

    // public substring(str, start, end): string {
    //     if (this._language == "cn") {
    //         return this.substring_cn(str, start, end);
    //     } else {
    //         return str.substring(start, end)
    //     }
    // }

    // public calPriceByGoodList() {

    //     let maxRate = 0
    //     let rechargeProxy = game.GameMVC.rechargePy

    //     let isFirst = true
    //     for (let index in rechargeProxy.goodList) {
    //         let item = rechargeProxy.goodList[index]
    //         if (item.price_sdk) {
    //             let rate = item.price_sdk / (item.price == 0 ? 1 : item.price)
    //             if (rate > maxRate) {
    //                 maxRate = rate
    //             }
    //             if (isFirst) {
    //                 this._currencyCode = (item.price_name.replace(/\d+/g, "")).replace(".", "")//去掉数字

    //                 if (item.price_name.indexOf(this._currencyCode) == 0) {
    //                     this._currencyOrder = 1;
    //                 } else {
    //                     this._currencyOrder = 0;
    //                 }

    //                 // console.log("录入数据",item.price_name, item.price_name.replace(/\d+/g,""), (item.price_name.replace(/\d+/g,"")).replace(".","") )
    //                 isFirst = false
    //                 this._price_currency_code = item.price_currency_code
    //             }
    //             let newPrice = Math.floor(item.price * 1000000 + 0.005).toString()
    //             this._currencyMap[newPrice] = item.price_sdk
    //             // console.log("录入数据", this._price_currency_code, newPrice, item.price_sdk)
    //         }
    //     }
    //     this._currencyRate = maxRate
    //     // console.log("录入数据-终极", this._currencyCode, this._currencyRate)
    // }
}