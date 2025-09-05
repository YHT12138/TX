/*
 * @Author: yg
 * @Date: 2023/05/22
 * @Description: 
 */

import { GuildFortressGridTypeLO } from "../../../config/GuildFortressGridTypeLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { HttpMgr } from "../../../extension/http/HttpMgr";
import { BaseModule } from "../../../extension/module/BaseModule";
import { PoolMgr } from "../../../extension/pool/PoolMgr";
import { resource } from "../../../extension/resources/ResourceManager";
import { StreamMgr } from "../../../extension/stream/StreamMgr";
import { LoadUtils } from "../../../extension/utils/LoadUtils";
import { QuickLZ } from "../../../extension/zlib/QuickLZ";
import { EMapGridType_GuildFortress_Enum } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressMapUtil } from "../map/base/GuildFortressMapUtil";
import { GuildFortressMapBaseDataVo } from "../map/base/vos/GuildFortressMapBaseDataVo";
import { GuildFortressMapBaseTileVo } from "../map/base/vos/GuildFortressMapBaseTileVo";
import { GuildFortressMapEventType } from "../map/types/GuildFortressMapEventType";
import { GuildFortressMapMouseWheelScale, GuildFortressMapTileClick, GuildFortressMapTileMoushLocaltion, GuildFortressMapTwoFingerScale } from "../types/GuildFortressModuleEnum";
import { EditorMap } from "./EditorMap";
import { MapEditorEventType } from "./types/MapEditorEventType";
import { MapEditorMenuListView } from "./views/MapEditorMenuListView";


@RefClass
export class MapEditorModule extends BaseModule<MapEditorEventType> {
    private static _instance: MapEditorModule;
    public static get Ins(): MapEditorModule {
        if (!MapEditorModule._instance) {
            MapEditorModule._instance = new MapEditorModule();
        }
        return MapEditorModule._instance;
    }

    public constructor() {
        super();

        UserCacheMgr.Ins.login("MapEditor");
    }

    public get isEditing(): boolean {
        return this._gameMap != null && this._gameMap.mapVo != null;
    }

    private _isBlockVisible = true;
    public get isBlockVisible(): boolean {
        return this._isBlockVisible;
    }
    public set isBlockVisible(value: boolean) {
        if (value != this._isBlockVisible) {
            this._isBlockVisible = value;
            if (this._gameMap != null) {
                this._gameMap.blockParent.active = this.isBlockVisible;
            }

            this.dispatchEvent(MapEditorEventType.BlockVisibleUpdate);
        }
    }

    private _curTilePos = new cc.Vec2();
    public get curTilePos(): cc.Vec2 {
        return this._curTilePos;
    }
    public set curTilePos(value: cc.Vec2) {
        if (!this._curTilePos.equals(value)) {
            this._curTilePos.set(value);

            this.dispatchEvent(MapEditorEventType.TilePositionUpdate);
        }
    }

    public get curTileIndex(): number {
        if (!this._gameMap?.mapVo) return -1;

        return GuildFortressMapUtil.offset2Index(this._curTilePos.x, this._curTilePos.y, this._gameMap.mapWidth, this._gameMap.mapHeight);
    }

    public get curTileCube(): cc.Vec3 {
        if (!this._gameMap?.mapVo) return cc.v3(0, 0, 0);

        let [q, r, s] = GuildFortressMapUtil.offset2CubeCoordinateFlat(this._curTilePos.x, this._curTilePos.y);
        return cc.v3(q, r, s);
    }

    public get gameMap(): EditorMap {
        return this._gameMap;
    }

    private _rootParent: cc.Node;
    private _gameMap: EditorMap;
    private _saveRespond: number = 0;
    private _dataCacheStore: Dictionary<string, Uint8Array> = new Dictionary<string, Uint8Array>();

    public onEnterGame(): void { }
    public onExitGame(): void { }
    public onLoad(): void { }
    public onUpdateData(): void { }

    public init(root: cc.Node): void {
        this._rootParent = root;
        this._clearMap();
    }

    private _clearMap(): EditorMap {
        if (this._gameMap != null) {
            PoolMgr.Ins.recover(this._gameMap);
            this._gameMap = null;
        }

        this._gameMap = PoolMgr.Ins.impl(EditorMap);
        this._gameMap.init(this._rootParent);
        this._gameMap.addListener(GuildFortressMapEventType.PrepareComplete, this._mapPrepareHandler, this);
        this._gameMap.mapCapacoty = GuildFortressMapMouseWheelScale | GuildFortressMapTwoFingerScale | GuildFortressMapTileClick | GuildFortressMapTileMoushLocaltion;
        this._gameMap.showMapContent = true;
        return this._gameMap;
    }

    private _mapPrepareHandler(target: EditorMap, args: any[]): void {
        this.dispatchEvent(MapEditorEventType.MapLoadComplete);
        this.dispatchEvent(MapEditorEventType.MapNameUpdate);
    }

    /**创建新地图 */
    public createNewMap(name: string, width: number, height: number): void {
        let mapVo = new GuildFortressMapBaseDataVo();
        mapVo.mapName = name;
        mapVo.width = width;
        mapVo.height = height;
        mapVo.tileSize = 256;
        let defaultBrush = 'tile_01';
        for (let row = 0; row < height; row++) {
            for (let col = 0; col < width; col++) {
                let [q, r, s] = GuildFortressMapUtil.offset2CubeCoordinateFlat(col, row);
                let groundVo = new GuildFortressMapBaseTileVo();
                groundVo.q = q;
                groundVo.r = r;
                groundVo.s = s;
                groundVo.brushName = defaultBrush;
                let index = GuildFortressMapUtil.offset2Index(col, row, width, height);
                mapVo.grounds.add(index, groundVo);
            }
        }
        this._loadMapFromVo(mapVo);
    }

    /**下载对应目录下的所有地块 */
    public loadResLibFromDir(bundle: string, path: string): Promise<Dictionary<string, cc.Prefab>> {
        return new Promise<Dictionary<string, cc.Prefab>>((resovle, reject) => {
            resource.ResourceManager.sInstance.loadBundle(bundle, (err: Error, bundle: cc.AssetManager.Bundle) => {
                if (err) {
                    PopMgr.Ins.show("不存在bundle：", bundle);
                    reject();
                    return;
                }
    
                bundle.loadDir(path, cc.Prefab, (err: Error, prefabs: cc.Prefab[]) => {
                    if (err != null || prefabs == null || prefabs.length <= 0) {
                        PopMgr.Ins.show("资源库目录不存在，或库中没有资源：", path);
                        reject();
                        return;
                    }
    
                    let brushAssetStore = new Dictionary<string, cc.Prefab>();
                    let folderPath = LoadUtils.folderPathFilter(path);
                    prefabs.forEach((prefab) => {
                        brushAssetStore.add(folderPath + prefab.name, prefab);
                    })

                    resovle(brushAssetStore);
                })
            })
        })
    }

    /**加载地图 */
    public loadMap(path: string): void {
        if (path == null || path.length <= 0) {
            PopMgr.Ins.show("路径不能为空");
            return;
        }

        if (this._dataCacheStore.contains(path)) {
            let u8a = this._dataCacheStore.getValue(path);
            this._loadMapFormU8a(u8a);
        } else {
            resource.ResourceManager.sInstance.loadBytes(path, (err, u8a) => {
                if (err != null) {
                    PopMgr.Ins.show("找不到对应地图资源");
                    return;
                }
    
                this._loadMapFormU8a(u8a);
            })
        }
    }

    private _loadMapFormU8a(u8a: Uint8Array): void {
        u8a = QuickLZ.decompress(u8a);
        let mapVo = StreamMgr.Ins.getVo(u8a) as GuildFortressMapBaseDataVo;
        this._loadMapFromVo(mapVo);
    }

    private _loadMapFromVo(mapVo: GuildFortressMapBaseDataVo): void {
        let bundleName = 'guildFortress';
        let prefabPath = 'prefabs/mapTile';
        this.loadResLibFromDir(bundleName, prefabPath).then((brushStore) => {
            if (!brushStore?.length) return;

            brushStore.foreach((name, prefab) => {
                mapVo.resStore.add(prefab.name, `${bundleName}/${prefabPath}/${prefab.name}`);
            })

            this._clearMap();
            this._gameMap.initMapData(mapVo);
        });
    }

    public uploadMapData() {
        if (this._saveRespond > 0) {
            PopMgr.Ins.show("正在上传数据中...");
            return;
        }

        PopMgr.Ins.show("开始上传数据...");
        this._saveMapFileForClient();
        this._saveMapFileForServer();
    }

    private _saveMapFileForClient() {
        if (this._gameMap == null || this._gameMap.mapVo == null) {
            PopMgr.Ins.show("还没有创建地图");
            return;
        }

        let gameMap = this._gameMap;
        let mapVo = gameMap.mapVo;
        mapVo.resStore.clear();
        // 重新写入地图真正使用的资源
        mapVo.grounds.foreach((index, ground) => {
            let brushVo = gameMap.getBrushVo(ground.brushName);
            if (brushVo) {
                let brushName = brushVo.brushName;
                if (!mapVo.resStore.contains(brushName)) {
                    mapVo.resStore.add(brushName, brushVo.prefabPath);
                }
            }
        })
        mapVo.builds.foreach((index, build) => {
            let brushVo = gameMap.getBrushVo(build.brushName);
            if (brushVo) {
                let brushName = brushVo.brushName;
                if (!mapVo.resStore.contains(brushName)) {
                    mapVo.resStore.add(brushName, brushVo.prefabPath);
                }
            }
        })
        

        this._saveRespond++;
        let u8a = StreamMgr.Ins.getBytes(mapVo);
        u8a = QuickLZ.compress(u8a);
        let path = "guildFortress/maps/" + mapVo.mapName;
        this._dataCacheStore.setValue(path, u8a);

        // HttpMgr.Ins.post("http://ptinydepl01.rmz.flamingo-inc.com:8080/syncByteData?projectName=x6&fileName=" + this._gameMap.mapVo.mapName + ".bin&svnTargetType=client", u8a, this._clientUploadDone.bind(this));
        this._saveForBrowser(u8a, mapVo.mapName + ".bin");
        this._saveRespond--;
    }

    private _saveMapFileForServer() {
        if (this._gameMap == null || this._gameMap.mapVo == null) {
            PopMgr.Ins.show("还没有创建地图");
            return;
        }

        let error = false;
        let gameMap = this._gameMap;
        let mapVo = gameMap.mapVo;
        let serverMapData: { [id: number]: { location: string, type: EMapGridType_GuildFortress_Enum, hp: number, score: number } } = {};
        mapVo.grounds.foreach((id, info) => {
            serverMapData[id] = {
                location: `[${info.q},${info.r},${info.s}]`,
                type: EMapGridType_GuildFortress_Enum.Empty,
                hp: 0,
                score : 0
            }
        })
        mapVo.builds.foreach((id, info) => {
            let typeInfo = GuildFortressGridTypeLO.get(info.buildType);
            if (typeInfo) {
                serverMapData[id] = {
                    location: `[${info.q},${info.r},${info.s}]`,
                    type: info.buildType,
                    hp: typeInfo.hp,
                    score : typeInfo.score
                }
            } else {
                this.logError('找不到对应类型建筑信息', info.buildType);
                error = true;
            }
        })
        mapVo.blocks.forEach((id) => {
            if (serverMapData[id]) {
                if (serverMapData[id].type == EMapGridType_GuildFortress_Enum.Empty || serverMapData[id].type == EMapGridType_GuildFortress_Enum.Obstacle) {
                    serverMapData[id].type = EMapGridType_GuildFortress_Enum.Obstacle;
                } else {
                    this.logError(`地图障碍信息冲突，ID：${id}，type：${serverMapData[id].type}`);
                    error = true;
                }
            }
        })

        if (error) {
            PopMgr.Ins.show('服务端地图信息错误');
            return;
        }

        this._saveRespond++;
        // HttpMgr.Ins.post("http://ptinydepl01.rmz.flamingo-inc.com:8080/syncByteData?projectName=x6&fileName=" + this._gameMap.mapVo.mapName + ".json&svnTargetType=server", str, (this._serverUploadDone.bind(this)));
        // this._saveForBrowser(str, this._gameMap.mapName + ".json");
        let str = JSON.stringify(serverMapData);
        this._saveForBrowser(str, mapVo.mapName + ".json");
        this._saveRespond--;
    }

    private _clientUploadDone(err: Error) {
        this._saveRespond--;
        if (err != null) {
            PopMgr.Ins.show("客户端数据保存失败");
            return;
        }

        if (this._saveRespond <= 0) {
            PopMgr.Ins.show("保存成功！");
            UIMgr.Ins.close(MapEditorMenuListView);
        }
    }

    private _serverUploadDone(err: Error) {
        this._saveRespond--;
        if (err != null) {
            PopMgr.Ins.show("服务端数据保存失败");
            return;
        }

        if (this._saveRespond <= 0) {
            PopMgr.Ins.show("保存成功！");
            UIMgr.Ins.close(MapEditorMenuListView);
        }
    }

    private _saveForBrowser(textToWrite: any, fileName: string) {
        if (cc.sys.isBrowser) {
            console.log("浏览器");
            let textFileAsBlob = new Blob([textToWrite], { type: 'application/octet-stream' });
            let downloadLink = document.createElement("a");
            downloadLink.download = fileName;
            downloadLink.innerHTML = "Download File";
            if (window.webkitURL != null) {
                // Chrome allows the link to be clicked
                // without actually adding it to the DOM.
                downloadLink.href = window.webkitURL.createObjectURL(textFileAsBlob);
            } else {
                // Firefox requires the link to be added to the DOM
                // before it can be clicked.
                downloadLink.href = window.URL.createObjectURL(textFileAsBlob);
                // downloadLink.onclick = destroyClickedElement;
                downloadLink.style.display = "none";
                document.body.appendChild(downloadLink);
            }
            downloadLink.click();
        }
    }
}