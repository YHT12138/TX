/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-11-30 11:43:55
 * @LastEditors: yf
 * @LastEditTime: 2021-12-02 16:44:43
 */

import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BaseSDK } from "./BaseSDK"
import { ISDKInterface } from "./SdkInterface"

@RefClass
export class AndroidSdk extends BaseSDK implements ISDKInterface {
    login() {

    };
    switchAccount() {

    };
    purchase(params: any) {

    };

    share(params: any, cb?: Function) {

    };
    copyToClipBoard(content: string, cb?: Function) {

    };
    addShortcut(params: any, cb?: Function) {

    };
    cmd(params: any, cb?: Function) {

    };

    restart() {

    };
    exitGame(params?: any) {

    };
    getOsCode() {
        return 5
    }
}