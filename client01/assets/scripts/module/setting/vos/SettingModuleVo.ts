/**
 * @description: 
 * @author: Zeros
 */

import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { LanguageType } from "../../../extension/language/LanguageType";

@RefClass
export class SettingModuleVo {
    //是否开启音乐
    public bgmEnable: boolean = true;
    //是否开启音效
    public soundEnable: boolean = true;
    //音乐音量
    public bgmVolume: number = 1;
    //配音音量
    public voiceVolume: number = 1;
    //音效音量
    public soundVolume: number = 0.7;
    //是否开启震动
    public shakeEnable: boolean = true;
    //当前语言
    public language: LanguageType = LanguageType.Chinese;
    //已成功注册或登录过的角色库(在后台中，非游戏服)
    public userStore: List<string> = new List<string>();
    //省电模式等待时间
    public powerSaveIdleTime: number = 600;

}