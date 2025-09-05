/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-07-28 14:55:18
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-22 11:46:54
 */

import { ConfigParser } from '../../config/ConfigParser';
import { PreloadConfigParser } from '../../config/PreloadConfigParser';
import { LogMgr } from '../../extension/log/LogMgr';
import { BinaryReader } from '../../extension/stream/buffer/BinaryReader';
import { UpdateMgr } from '../../extension/update/UpdateMgr';
import { QuickLZ } from '../../extension/zlib/QuickLZ';
import { SkillBTDataLoader } from '../behavior_tree/SkillBTDataLoader';
import { resource } from '../../extension/resources/ResourceManager';
import { ResPathUtils } from '../utils/ResPathUtils';

const { ccclass, property } = cc._decorator;

@ccclass
export class ConfigLoader extends cc.Component {

    @property([cc.String])
    loadPaths = [];

    @property(cc.Component.EventHandler)
    loadFinish?: cc.Component.EventHandler = undefined;

    start() {
        // [3]
        let list: string[] = [];
        this.loadPaths.forEach((p: String) => {
            list.push(p.toString());
        });

        if ((<any>window).loadMain) {
            (<any>window).loadMain(() => {
                resource.ResourceManager.sInstance.loadBundle("resources", this._startLoadConifg.bind(this));
            })
        } else {
            this._startLoadConifg(undefined, undefined);
        }
    }

    /**
 * @description: 开始加载配置文件
 */
    private _startLoadConifg(err: Error, bundle: cc.AssetManager.Bundle) {
        // resource.ResourceManager.sInstance.defaultBundle = 'resources'
        // 加载配置
        let list: string[] = [
            // "prefabs/battle/weight/restraint_msg",
            // "fonts/bmf/fight_yellow",
        ];

        this.loadPaths.forEach((p: String) => {
            list.push(p.toString());
        });

        resource.ResourceManager.sInstance.loadList(list, cc.Asset, (err, assets) => {
            if (!err && assets) {
                resource.ResourceManager.sInstance.cacheAsset(assets);
                this.localDataLDoneHandler(assets);
            }
        });
    }

    loadEnd(asset: cc.Asset) {
        resource.ResourceManager.sInstance.uncacheAsset(asset);
        if (this.loadFinish) {
            this.loadFinish.emit([])
        }
    }

    localDataLDoneHandler(assets: cc.Asset[]) {

        assets.forEach((asset: cc.Asset) => {

            if (asset.name.toString() == "preload_config") {

                let buffer = resource.AssetUtils.getBytes(asset);
                buffer = QuickLZ.decompress(buffer);
                let reader = new BinaryReader();
                reader.init(buffer);

                let parser = new PreloadConfigParser();
                if (parser.writeBinaryDataImmediately(reader)) {
                    this.loadEnd(asset);
                }
                
                LogMgr.log("ConfigLoader 加载:" + asset.name.toString())
            } else if (asset.name.toString() == "config") {
                let buffer = resource.AssetUtils.getBytes(asset);
                buffer = QuickLZ.decompress(buffer);
                let reader = new BinaryReader();
                reader.init(buffer);

                let parser = new ConfigParser();
                //parser.writeBinaryData(reader, this.loadEnd.bind(this, asset), 600000);
                parser.writeBinaryDataWhenRead(reader);
                this.loadEnd(asset);
                // if (parser.writeBinaryDataImmediately(reader)) {
                //     this.loadEnd(asset);
                // }
                
                LogMgr.log("ConfigLoader 加载:" + asset.name.toString())
            }
        });
        resource.ResourceManager.sInstance.uncacheAsset(assets);

        SkillBTDataLoader.Ins.loadConfig(ResPathUtils.getSkillPath("data"))
    }


    update(dt: number) {
        UpdateMgr.Ins.onUpdate(dt);
    }


    lateUpdate(dt: number) {
        UpdateMgr.Ins.onLateUpdate(dt);
    }

}