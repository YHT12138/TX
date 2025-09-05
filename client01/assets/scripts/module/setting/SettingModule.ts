import { SettingModuleVo } from "./vos/SettingModuleVo";
import { SettingModuleEventType } from "./types/SettingModuleEventType";
import { BaseModule } from "../../extension/module/BaseModule";
import { List } from "../../extension/basecore/List";
import { LanguageType } from "../../extension/language/LanguageType";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { AudioEventType } from "../../extension/audio/AudioEventType";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";

/**
 * @description:
 * @author: Zeros
 */
@RefClass
export class SettingModule extends BaseModule<SettingModuleEventType> {
    onLoad(): void {
        this.loadCacheData();
    }
    onUpdateData(): void {
    }
    private static _Ins: SettingModule;
    public static get Ins(): SettingModule {
        if (this._Ins == null) {
            this._Ins = new SettingModule();
        }

        return this._Ins;
    }

    private constructor() {
        super();
        this._moduleVo = new SettingModuleVo();
    }

    private _moduleVo !: SettingModuleVo;

    public loadCacheData() {
        this._moduleVo = UserCacheMgr.Ins.getGlobalData(this.moduleName);
        if (this._moduleVo == undefined) {
            this._moduleVo = new SettingModuleVo();
            this._moduleVo.language = this.getDefaultLanguage();
            this._moduleVo.userStore = new List<string>();
        }
        this.dispatchEvent(SettingModuleEventType.PowerSaveIdleTimeUpdate);
    }

    public saveCacheData() {
        UserCacheMgr.Ins.saveGlobalData(this.moduleName, this._moduleVo);
    }

    /**
     * @description: 获取默认的语言类型
     * @return:
     */
    public getDefaultLanguage(): LanguageType {
        switch (cc.sys.language) {
            case cc.sys.LANGUAGE_CHINESE:
                if (this.isTraditionalChinese()) {
                    return LanguageType.ChineseTraditional;
                } else {
                    return LanguageType.Chinese;
                }
            case cc.sys.LANGUAGE_ENGLISH:
                return LanguageType.English;
            default:
                return LanguageType.Chinese;
        }
        return LanguageType.Chinese;
    }

    public isTraditionalChinese(): boolean {
        if (cc.sys.language != cc.sys.LANGUAGE_CHINESE) {
            return false;
        }
        let code = cc.sys.languageCode;
        if (code.indexOf("hant") != -1) { //包含hant的就是繁体
            return true;
        }
        if (code.indexOf("hans") != -1) { //包含hans的就是简体
            return false;
        }
        if (code.indexOf("zh-hk") != -1
            || code.indexOf("zh-tw") != -1
            || code.indexOf("zh-mo") != -1
            || code.indexOf("zh_hk") != -1
            || code.indexOf("zh_tw") != -1
            || code.indexOf("zh_mo") != -1) {
            return true;
        }
        return false;
    }
    /**
     * @description: 音乐开关
     */
    public get bgmEnable(): boolean {
        return this._moduleVo.bgmEnable;
    }
    public set bgmEnable(value: boolean) {
        if (this._moduleVo.bgmEnable == value)
            return;

        this._moduleVo.bgmEnable = value;
        this.saveCacheData();
        this.dispatchEvent(SettingModuleEventType.BgmEnableUpdate);
        AudioMgr.Ins.bgmEnabled = value;
    }

    /**
     * @description: 音效开关
     */
    public get soundEnable(): boolean {
        return this._moduleVo.soundEnable;
    }
    public set soundEnable(value: boolean) {
        if (this._moduleVo.soundEnable == value)
            return;

        this._moduleVo.soundEnable = value;
        this.saveCacheData();
        this.dispatchEvent(SettingModuleEventType.SoundEnableUpdate);
        AudioMgr.Ins.soundEnabled = value;
    }

    /**
     * @description: 音乐音量
     */
    public get bgmVolume(): number {
        return this._moduleVo.bgmVolume;
    }
    public set bgmVolume(value: number) {
        if (this._moduleVo.bgmVolume == value)
            return;

        this._moduleVo.bgmVolume = value;
        this.saveCacheData();
        this.dispatchEvent(SettingModuleEventType.BgmVolumeUpdate);
        AudioMgr.Ins.bgmVolume = value;
    }

    /**
     * @description: 配音音量
     */
    public get voiceVolume(): number {
        return this._moduleVo.voiceVolume;
    }
    public set voiceVolume(value: number) {
        if (this._moduleVo.voiceVolume == value)
            return;

        this._moduleVo.voiceVolume = value;
        this.saveCacheData();
        this.dispatchEvent(SettingModuleEventType.VoiceVolumeUpdate);
        AudioMgr.Ins.voiceVolume = value;
    }

    /**
     * @description: 音效音量
     */
    public get soundVolume(): number {
        return this._moduleVo.soundVolume;
    }
    public set soundVolume(value: number) {
        if (this._moduleVo.soundVolume == value)
            return;

        this._moduleVo.soundVolume = value;
        this.saveCacheData();
        this.dispatchEvent(SettingModuleEventType.SoundEnableUpdate);
        AudioMgr.Ins.soundVolume = value;
    }

    /**
     * @description: 震动开关
     * @return:
     */
    public get shakeEnable(): boolean {
        return this._moduleVo.shakeEnable;
    }
    public set shakeEnable(value: boolean) {
        if (this._moduleVo.shakeEnable == value)
            return;

        this._moduleVo.shakeEnable = value;
        this.saveCacheData();
        this.dispatchEvent(SettingModuleEventType.ShakeUpdate);
    }

    /**
       * @description: 省电模式等待时间
       * @return:
       */
    public get powerSaveIdleTime(): number {
        return this._moduleVo.powerSaveIdleTime;
    }
    public set powerSaveIdleTime(value: number) {
        if (this._moduleVo.powerSaveIdleTime == value)
            return;

        this._moduleVo.powerSaveIdleTime = value;
        this.saveCacheData();
        this.dispatchEvent(SettingModuleEventType.PowerSaveIdleTimeUpdate);
    }


    /**
     * @description: 语言切换
     * @return:
     */
    public get language(): LanguageType {
        return this._moduleVo.language;
    }
    public set language(value: LanguageType) {
        if (this._moduleVo.language == value)
            return;

        this._moduleVo.language = value;
        // LaMgr.Ins.Type = this._moduleVo.language;
        this.saveCacheData();

        this.dispatchEvent(SettingModuleEventType.LanguageUpdate);
    }

    /**
     * @description: 已注册的帐号库
     */
    public get userStore(): List<string> {
        return this._moduleVo.userStore;
    }

    /**
     * @description: 添加一条已注册或已登录的帐号记录
     * @param account
     */
    public addAccountRecord(account: string) {
        if (account == null)
            return;

        if (!this._moduleVo.userStore.contains(account)) {
            this._moduleVo.userStore.insert(0, account);
            this.saveCacheData();
            return;
        }

        //重新排序，放到第一位
        this._moduleVo.userStore.remove(account);
        this._moduleVo.userStore.insert(0, account);
        this.saveCacheData();

        this.dispatchEvent(SettingModuleEventType.AddAccountRecord)
    }


    /**
     * @description: 移除一条已注册或已登录的帐号记录
     * @param account
     */
    public removeAccountRecord(account: string) {
        if (!account)
            return;

        if (!this._moduleVo.userStore.contains(account)) {
            return;
        }

        //重新排序，放到第一位
        this._moduleVo.userStore.remove(account);
        this.saveCacheData();

        this.dispatchEvent(SettingModuleEventType.RemoveAccountRecord)
        PopMgr.Ins.show(`删除成功`)
    }


    onEnterGame(): void {
        AudioMgr.Ins.addListener(AudioEventType.VibrateShort, this._vibrateShort, this)
    }

    onExitGame() {
        AudioMgr.Ins.removeListener(AudioEventType.VibrateShort, this._vibrateShort, this)
    }

    private _vibrateShort() {
        if (SettingModule.Ins.shakeEnable) {
            SDKMgr.Ins.sdk.vibrateShort()
        }
    }
}