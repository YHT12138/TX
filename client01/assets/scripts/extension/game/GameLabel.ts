/*
 * @Author: yf
 * @Date: 2021-07-23 13:56:33
 * @LastEditTime: 2023-06-30 14:25:04
 * @LastEditors: yf
 * @Description: 2.3.6上运行未发现像2.3.5一样的报错 但没重写string的赋值似乎也没啥用
 * @FilePath: /client_v2_4/assets/scripts/module/common/component/GameLabel.ts
 */

import { LangParser } from "../../config/LangParser";
import { SettingModule } from "../../module/setting/SettingModule";
import { LanguageType } from "../language/LanguageType";
import { resource } from "../resources/ResourceManager";
const { ccclass, executeInEditMode, property, menu, inspector } = cc._decorator

@ccclass
@executeInEditMode
@inspector("packages://inspector/inspectors/comps/label.js")   //这行代码可以让inspector变成sprite那种样式  但是是全覆盖的 会覆盖掉自定义变量source
@menu("通用/GameLabel(通用文本)")
export class GameLabel extends cc.Label {

    private _dirtyFlag = false
    private _loaderId = 0

    @property
    private _source = ""
    @property
    set source(source: string) {
        if (source != this._source) {
            this._source = source;
            this._dirtyFlag = true;
        }
    }
    get source(): string {
        return this._source;
    }

    protected onLoad(): void {
        if (!CC_EDITOR) {
            let lang = SettingModule.Ins.language;
            if (lang != LanguageType.Chinese && lang != LanguageType.Default) {
                this.string = LangParser.getPrefab(this.string);
            }
        }
        if (this.font) {
            resource.ResourceManager.sInstance.cacheAsset(this.font);
        }
        if (this.source) {
            this._dirtyFlag = true;
        }
    }

    update(dt: number) {
        if (this._dirtyFlag) {
            this._dirtyFlag = false;
            if (!this._source) return;

            if (CC_EDITOR) {
                let fontType = cc.TTFFont
                if (this.source.indexOf(".fnt") >= 0) {
                    fontType = cc.BitmapFont
                }
                if (resource.ResourceManager.sInstance.isExtRes(this._source)) {
                    Editor.log(`远程加载字体`);
                    cc.assetManager.loadRemote(`http://localhost:7456/ext-res/${this._source}`, fontType, (error: Error, assets: cc.Font) => {
                        if (error) {
                            Editor.log(`-------加载字体 ${this._source} 失败`);
                        } else {
                            Editor.log(`-------加载字体 ${this._source} 成功`);
                        }
                        this.font = undefined;
                        this.font = assets;
                    })
                } else {
                    Editor.log(`本地加载字体`);

                    // 组织路径
                    let res: { bundleName: string; resPath: string } = resource.ResourceManager.sInstance.parseResPath(this._source);
                    if (res.resPath.indexOf(".ttf") == -1 || res.resPath.indexOf(".fnt") == -1) {
                        res.resPath += ".ttf";
                    }

                    if (res.bundleName == "resources") {
                        res.resPath = resource.ResourceManager.resourcesPrefix + res.resPath;
                    } else {
                        res.resPath = resource.ResourceManager.bundlesPrefix + res.bundleName + "/" + res.resPath;
                    }

                    // 拿到资源uuid
                    const uuid = Editor.assetdb.remote.urlToUuid(res.resPath);
                    Editor.log(`本地加载字体uuid`, uuid, res.resPath);
                    cc.assetManager.loadAny(`${uuid}`, { type: fontType, bundle: res.bundleName, requestType__: "uuid" }, (error: Error, assets: cc.Font) => {
                        if (error) {
                            Editor.log(`-------加载字体 ${this._source} 失败`, error.message);
                        } else {
                            Editor.log(`-------加载字体 ${this._source} 成功`);
                        }

                        this.font = undefined;
                        this.font = assets;
                    });
                }
            } else {
                this.stopLoad();
                if (!this._source) {
                    this._updateFontAndRefCount(undefined);
                } else {
                    //兼容两种写法
                    let index = this._source.indexOf(".ttf")
                    if (index < 0)
                        index = this._source.indexOf(".fnt")
                    let source = index >= 0 ? this._source.slice(0, index) : this._source
                    this._loaderId = resource.ResourceManager.sInstance.load(source, cc.Font, this._onLoadComplete.bind(this));
                }
            }
        }
    }

    private _onLoadComplete(err: Error, font: cc.Font): void {
        if (!err) {
            this._updateFontAndRefCount(font);
        }
        this._loaderId = 0;
    }

    private _updateFontAndRefCount(font?: cc.Font): void {
        if (this.font) resource.ResourceManager.sInstance.uncacheAsset(this.font);
        this.font = font;
        if (this.font) resource.ResourceManager.sInstance.cacheAsset(this.font);
    }

    private stopLoad() {
        if (this._loaderId > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._loaderId);
            this._loaderId = 0;
        }
    }

    protected onDestroy(): void {
        this.stopLoad();
        this._updateFontAndRefCount(undefined);
        this._source = "";
        super.onDestroy();
    }
}