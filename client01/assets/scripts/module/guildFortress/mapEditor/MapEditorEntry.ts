/*
 * @Author: yg
 * @Date: 2023/05/22
 * @Description: 地图编辑器入口
 */

import { ConfigParser } from "../../../config/ConfigParser";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { TooltipMgr } from "../../../core/tooltip/TooltipMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { resource } from "../../../extension/resources/ResourceManager";
import { BinaryReader } from "../../../extension/stream/buffer/BinaryReader";
import { UpdateMgr } from "../../../extension/update/UpdateMgr";
import { NodeUtils } from "../../../extension/utils/NodeUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { QuickLZ } from "../../../extension/zlib/QuickLZ";
import { PopMsgView } from "../../popMessage/PopMsgView";
import { SettingModule } from "../../setting/SettingModule";
import { TooltipView } from "../../tooltip/TooltipView";
import { MapEditorModule } from "./MapEditorModule";
import { MapEditorView } from "./views/MapEditorView";

const { ccclass, property } = cc._decorator;

@ccclass
export class MapEditorEntry extends cc.Component {
    @property(cc.Node)
    mapParent: cc.Node = undefined;

    protected onLoad(): void {
        resource.ResourceManager.sInstance.init(15, 1);
        aswallow.extAssetMgr.init();

        SettingModule.Ins.loadCacheData();

        TooltipMgr.Ins.init(TooltipView, UIMgr.Ins);
        PopMgr.Ins.init(PopMsgView, UIMgr.Ins);
    }

    protected start(): void {
        if ((<any>window).loadMain) {
            (<any>window).loadMain(() => {
                resource.ResourceManager.sInstance.loadBundle("resources", this._onResourceBundleLoadDone.bind(this));
            })
        }
    }

    protected update(dt: number): void {
        UpdateMgr.Ins.onUpdate(dt);
    }

    protected lateUpdate(dt: number): void {
        UpdateMgr.Ins.onLateUpdate(dt);
    }

    private _onResourceBundleLoadDone(): void {
		let configPath = ResPathUtils.getConfigPath("config");
        resource.ResourceManager.sInstance.load(configPath, cc.Asset, this.startParseConfig.bind(this));
    }

    private startParseConfig(error: Error, asset: cc.Asset) {
		if (error) {
			return;
		}

		resource.ResourceManager.sInstance.cacheAsset(asset);
		let buffer = resource.AssetUtils.getBytes(asset);
		buffer = QuickLZ.decompress(buffer);
		let reader = new BinaryReader();
		reader.init(buffer);

		let parser = new ConfigParser();
		// parser.writeBinaryData(reader, this.parserConfigDoneHandler.bind(this, asset), 800000, 500000);
		parser.writeBinaryDataWhenRead(reader);
		this.parserConfigDoneHandler(asset);
		// if (parser.writeBinaryDataImmediately(reader)) {
		// 	this.parserConfigDoneHandler(asset);
		// }
	}

    private parserConfigDoneHandler(asset: cc.Asset) {
		resource.ResourceManager.sInstance.uncacheAsset(asset);

        this._initView();
	}

    private _initView(): void {
        let viewRoot = new cc.Node();
		viewRoot.name = "ViewRoot";
		this.node.addChild(viewRoot);
		let viewWidget = NodeUtils.addWidget(viewRoot, 0, 0, 0, 0);
		viewWidget.updateAlignment();
        UIMgr.Ins.init(viewRoot, ResPathUtils.ViewPrefabPath, viewRoot.width, viewRoot.height, 5);

        UIMgr.Ins.open(MapEditorView, UILayerType.Menu);
        MapEditorModule.Ins.init(this.mapParent);
    }
}