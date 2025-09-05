import { ISdkContext } from "./ISdkContext";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-11-30 11:33:29
 * @LastEditors: yf
 * @LastEditTime: 2023-06-27 16:06:12
 */
export interface ISDKInterface {

    init(context: ISdkContext): void;

    login(): any;
    loginOut(): any;
    purchase(params: any): any;

    gameReport(data: { type: string, data: any }): any;  //sdk上报数据

    share(params: any, cb?: Function): any;
    copyToClipBoard(content: string, cb?: Function): any;
    addShortcut(params: any, cb?: Function): any;
    cmd(params: any, cb?: Function): any;
    openURL(url: string): void;
    switchAccount(): any;
    restart(): any;  //与切换账号不同 是整个游戏重启
    exitGame(params?: any): any;

    minGame(params?: any);

    getOsCode(): number;

    getDeviceId(): string;

    onShow(): any;
    onHide(): any;

    vibrateShort(): any;

    /**开始监听报错 */
    startWatchError(onErrorCb: (message: string, source: string, lineno: number, colno: number, errorStack: string) => any): any;


    loadAds(): any;
    playAds(params: any): any;
}

export const CmdType = {
    "CheckRecharge": "CheckRecharge", //检查充值开关
    "SaveOpenContextData": "SaveOpenContextData", //存储开放域数据
    "GetUserInfo": "GetUserInfo", //获取玩家数据
    "AuthUserInfo": "AuthUserInfo", //获取玩家授权
    "CheckText": "CheckText", //内容检查
    "Collect": "Collect", //收藏or关注
    "SaveAppToDesktop": "SaveAppToDesktop", //添加桌面
    "ApplyAddToMyApps": "ApplyAddToMyApps", //添加到我的小程序
    "AddRecentColorSign": "AddRecentColorSign", //添加最近浏览彩签
    "CBOpenCancelBtn": "CBOpenCancelBtn", // 创博打开注销功能
    "BindPhoneBySdk": "BindPhoneBySdk", // 绑定手机
    "ConnectService": "ConnectService", // 联系在线客服
    "CreatorAndLoadAdvertisement": "CreatorAndLoadAdvertisement",//创建和下载广告同时进行,
    "RPay": "RPay"//创建和下载广告同时进行
}
