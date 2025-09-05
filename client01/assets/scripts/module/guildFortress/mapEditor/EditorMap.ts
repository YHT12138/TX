/*
 * @Author: yg
 * @Date: 2023/05/12
 * @Description: 编辑器地图
 */

import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../extension/pool/PoolMgr";
import { EMapGridType_GuildFortress_Enum } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressMapBase } from "../map/base/GuildFortressMapBase";
import { GuildFortressMapUtil } from "../map/base/GuildFortressMapUtil";
import { GuildFortressMapBaseDataVo } from "../map/base/vos/GuildFortressMapBaseDataVo";
import { GuildFortressMapBaseTileBrushVo } from "../map/base/vos/GuildFortressMapBaseTileBrushVo";
import { GuildFortressMapBaseTileVo } from "../map/base/vos/GuildFortressMapBaseTileVo";
import { GuildFortressMapBuildTile } from "../map/tiles/GuildFortressMapBuildTile";
import { GuildFortressMapGroundTile } from "../map/tiles/GuildFortressMapGroundTile";
import { GuildFortressMapBuildTileVo } from "../map/vos/GuildFortressMapBuildTileVo";
import { MapEditorModule } from "./MapEditorModule";
import { MapEditorAddBuildOperatParser } from "./operats/MapEditorAddBuildOperatParser";
import { MapEditorBaseOperatParser } from "./operats/MapEditorBaseOperatParser";
import { MapEditorBlockOperatParser } from "./operats/MapEditorBlockOperatParser";
import { MapEditorGroundOperatParser } from "./operats/MapEditorGroundOperatParser";
import { MapEditorRemoveBuildOperatParser } from "./operats/MapEditorRemoveBuildOperatParser";
import { EditorTile } from "./tiles/EditorTile";
import { BaseMapEditorTouchHandler } from "./touchHandles/BaseMapEditorTouchHandler";
import { MapEditorAddBlockTouchHandler } from "./touchHandles/MapEditorAddBlockTouchHandler";
import { MapEditorBuildTouchHandler } from "./touchHandles/MapEditorBuildTouchHandler";
import { MapEditorCommonTouchHandler } from "./touchHandles/MapEditorCommonTouchHandler";
import { MapEditorDigBuildTouchHandler } from "./touchHandles/MapEditorDigBuildTouchHandler";
import { MapEditorDigGroundTouchHandler } from "./touchHandles/MapEditorDigGroundTouchHandler";
import { MapEditorRemoveBlockTouchHandler } from "./touchHandles/MapEditorRemoveBlockTouchHandler";
import { MapEditorTileTouchHandler } from "./touchHandles/MapEditorTileTouchHandler";
import { MapEditorEventType } from "./types/MapEditorEventType";
import { MapEditorOperatType } from "./types/MapEditorOperatType";
import { MapEditorTouchType } from "./types/MapEditorTouchType";
import { MapEditoUtils } from "./utils/MapEditoUtils";
import { MapEditorBaseOperatVo } from "./vos/MapEditorBaseOperatVo";
import { MapEditorBlockOperatVo } from "./vos/MapEditorBlockOperatVo";
import { MapEditorBuildOperatVo } from "./vos/MapEditorBuildOperatVo";
import { MapEditorGroundOperatVo } from "./vos/MapEditorGroundOperatVo";

@RefClass
export class EditorMap extends GuildFortressMapBase {
    //当前处理器
    private _curHandler: BaseMapEditorTouchHandler;
    //处理库
    private _handlerStore: Dictionary<MapEditorTouchType, BaseMapEditorTouchHandler> = new Dictionary<MapEditorTouchType, BaseMapEditorTouchHandler>();
    //预览模式的父节点
    protected _previewParent: cc.Node;
    //阻挡显示的父节点
    protected _blockParent: cc.Node;
    //当前使用的画笔
    private _curBrushVo: GuildFortressMapBaseTileBrushVo;
    //阻挡显示数据
    private _blockStore: Dictionary<number, EditorTile> = new Dictionary<number, EditorTile>();
    //操作解析器列表
    private _operatParsers: Dictionary<MapEditorOperatType, MapEditorBaseOperatParser<MapEditorBaseOperatVo>> = new Dictionary<MapEditorOperatType, MapEditorBaseOperatParser<MapEditorBaseOperatVo>>();
    //操作记录
    private _operatList: List<List<MapEditorBaseOperatVo>> = new List<List<MapEditorBaseOperatVo>>();
    //操作记录位置
    private _operatStep: number = -1;
    //操作记录索引计数
    private _operatLogIndex: number = -1;

    //指定的遮挡画笔名
    private readonly BlockBurshName: string = "editor_add_block";
    //最大操作记录数量
    private readonly MaxOperat: number = 20;

    /**画刷库 */
    public get brushStore(): Dictionary<string, GuildFortressMapBaseTileBrushVo> {
        return this._brushStore;
    }

    public init(parent: cc.Node): void {
        super.init(parent);

        if (this._blockParent == null) {
            this._blockParent = this.createNode("BlockParent");
            this._root.addChild(this._blockParent);
        }

        if (this._previewParent == null) {
            this._previewParent = this.createNode("PviewParent");
            this._root.addChild(this._previewParent);
        }
    }

    protected _onMapInitComplete(): void {
        let bundleName = 'guildFortress';
        let prefabPath = 'mapEditor/tiles';
        MapEditorModule.Ins.loadResLibFromDir(bundleName, prefabPath).then((brushStore: Dictionary<string, cc.Prefab>) => {
            if (!brushStore?.length) return;

            //添加编辑器专用画笔
            brushStore.foreach((name, prefab) => {
                this._addBrushToStore(prefab.name, `${bundleName}/${prefabPath}/${prefab.name}`, prefab);
            })

            this._camera.moveLimit = false;
            this._camera.setZoomRange(0.1, 2);
            this._camera.setZoom(0.5);
            let canvasNode = cc.Canvas.instance.node;
            this._camera.setScreenEdgeRect(0, canvasNode.width, 0, canvasNode.height);
            this._initBloackInfo();

            super._onMapInitComplete();

            this._initOperats();
            this._initTouchHandlers();
        })
    }

    protected _checkTileShow(index: number): boolean {
        if (!this._checkIndexVaile(index)) return false;

        return true
    }

    protected _showTile(index: number): void {
        super._showTile(index);

        let ground = this._groundStore.getValue(index);
        ground?.refresh();

        let build = this._buildStore.getValue(index);
        build?.refresh();
    }

    private _initTouchHandlers(): void {
        if (this._handlerStore.length <= 0) {
            //正常
            this._handlerStore.add(MapEditorTouchType.Common, new MapEditorCommonTouchHandler(MapEditorTouchType.Common));
            //地表
            this._handlerStore.add(MapEditorTouchType.Ground, new MapEditorTileTouchHandler(MapEditorTouchType.Ground));
            //建筑
            this._handlerStore.add(MapEditorTouchType.Build, new MapEditorBuildTouchHandler(MapEditorTouchType.Build));

            //添加阻挡
            this._handlerStore.add(MapEditorTouchType.AddBlock, new MapEditorAddBlockTouchHandler(MapEditorTouchType.AddBlock));
            //移除阻挡
            this._handlerStore.add(MapEditorTouchType.RemoveBlock, new MapEditorRemoveBlockTouchHandler(MapEditorTouchType.RemoveBlock));
            //移除地表
            this._handlerStore.add(MapEditorTouchType.DigGround, new MapEditorDigGroundTouchHandler(MapEditorTouchType.DigGround));
            //移除建筑
            this._handlerStore.add(MapEditorTouchType.DigBuild, new MapEditorDigBuildTouchHandler(MapEditorTouchType.DigBuild));
        }

        this.changeBursh();
    }

    /**更改当前画刷 */
    public changeBursh(brushVo: GuildFortressMapBaseTileBrushVo = null): void {
        this._curBrushVo = brushVo;

        let type: MapEditorTouchType = brushVo != null ? MapEditoUtils.getTouchType(brushVo) : MapEditorTouchType.Common;
        if (type == MapEditorTouchType.Common) {
            brushVo = this.getBrushVo(this.BlockBurshName);
        }

        if (this._curHandler != null) {
            if (this._curHandler.type == type) {
                this._curHandler.updateBrush(brushVo);

                MapEditorModule.Ins.dispatchEvent(MapEditorEventType.BurshUpdate);
                return;
            }

            this._curHandler.exitHandler();
            this._curHandler = null;
        }

        this._curHandler = this._handlerStore.getValue(type);
        if (this._curHandler == null)
            return;

        this._curHandler.startHandler(this, brushVo);
        MapEditorModule.Ins.dispatchEvent(MapEditorEventType.BurshUpdate);
    }

    public get handlerType(): MapEditorTouchType {
        if (this._curHandler != null) {
            return this._curHandler.type;
        }

        return MapEditorTouchType.Common;
    }

    /**
     * @description: 预览模式的父节点
     */
    public get previewParent(): cc.Node {
        return this._previewParent;
    }

    /**
     * @description: 阻挡显示的父节点
     */
    public get blockParent(): cc.Node {
        return this._blockParent;
    }

    /**
     * @description: 当前使用的画笔
     */
    public get curBurshVo(): GuildFortressMapBaseTileBrushVo {
        return this._curBrushVo;
    }

    private _initBloackInfo(): void {
        if (this._mapVo.blocks == null || this._mapVo.blocks.length <= 0) return;

        this._mapVo.blocks.forEach((index) => {
            let [col, row] = GuildFortressMapUtil.index2Offset(index, this._mapVo.width, this._mapVo.height);
            this.updateBlockInfo(col, row, true, true);
        })
    }

    /**通过offset坐标获取index */
    public getTileIndex(col: number, row: number): number {
        if (this._mapVo) {
            let index = GuildFortressMapUtil.offset2Index(col, row, this._mapVo.width, this._mapVo.height);
            return index;
        }

        return -1;
    }

    /**获取瓦片vo */
    public getTileVo(col: number, row: number, burshName: string): GuildFortressMapBaseTileVo {
        let tileVo = new GuildFortressMapBaseTileVo();
        let [q, r, s] = GuildFortressMapUtil.offset2CubeCoordinateFlat(col, row);
        tileVo.q = q;
        tileVo.r = r;
        tileVo.s = s;
        tileVo.brushName = burshName;

        return tileVo;
    }

    /**获取建筑vo */
    public getBuildVo(col: number, row: number, burshName: string): GuildFortressMapBuildTileVo {
        let buildVo = new GuildFortressMapBuildTileVo();
        let [q, r, s] = GuildFortressMapUtil.offset2CubeCoordinateFlat(col, row);
        buildVo.q = q;
        buildVo.r = r;
        buildVo.s = s;
        buildVo.brushName = burshName;

        let brush = this.getBrushVo(burshName);
        if (brush) {
            buildVo.buildType = brush.buildType;
        }

        return buildVo;
    }

    /**检查格子是否有效 */
    public checkTileVaild(col: number, row: number): boolean {
        let index = this.getTileIndex(col, row);
        return this._checkIndexVaile(index);
    }

    public updateGroundInfo(col: number, row: number, burshName: string, ignoreOperat: boolean = false): void {
        let index = this.getTileIndex(col, row);
        if (!this._checkIndexVaile(index)) return;

        if (this.getBrushVo(burshName)) {
            // 增加或更新地块
            let groundVo = this._mapVo.grounds.getValue(index);
            if (groundVo == null) {
                groundVo = this.getTileVo(col, row, burshName);
                this._mapVo.grounds.add(index, groundVo);
            }
            if (!ignoreOperat) {
                this._addGroundOperat(col, row, burshName, groundVo.brushName);
            }
            groundVo.brushName = burshName;

            this._showTile(index);
        } else {
            // 删除地块
            let groundVo = this._mapVo.grounds.remove(index);
            if (groundVo) {
                if (!ignoreOperat) {
                    this._addGroundOperat(col, row, burshName, groundVo.brushName);
                }

                let ground = this._groundStore.getValue(index);
                if (ground) {
                    PoolMgr.Ins.recover(ground);
                    this._groundStore.remove(index);
                }

                // 顺带补上阻挡
                this.updateBlockInfo(col, row, true, true);
            }
        }
    }

    public updateBlockInfo(col: number, row: number, isBlock: boolean, ignoreOperat: boolean = false): void {
        let index = this.getTileIndex(col, row);
        if (!this._checkIndexVaile(index)) return;

        if (isBlock) {
            if (!this._mapVo.blocks.contains(index)) {
                this._mapVo.blocks.add(index);

                if (!ignoreOperat) {
                    this._addBlockOperat(col, row, isBlock);
                }
            }
        } else {
            if (this._mapVo.blocks.contains(index)) {
                this._mapVo.blocks.remove(index);

                if (!ignoreOperat) {
                    this._addBlockOperat(col, row, isBlock);
                }
            }
        }

        this._updateBlockViewState(index, col, row);
    }

    private _updateBlockViewState(index: number, col: number, row: number): void {
        if (!this._checkIndexVaile(index)) return;

        if (this._mapVo.blocks.contains(index)) {
            //存在阻挡，需要显示
            let tile = this._blockStore.getValue(index);
            if (tile == null) {
                tile = PoolMgr.Ins.impl(EditorTile);

                let blockVo = this.getTileVo(col, row, this.BlockBurshName);
                tile.init(this, this._blockParent);
                tile.updateTileVo(blockVo);
                this._blockStore.add(index, tile);
            }
            tile.active = true;
        } else {
            //没有阻挡数据，移除显示
            let tile = this._blockStore.getValue(index);
            if (tile != null) {
                this._blockStore.remove(index);
                PoolMgr.Ins.recover(tile);
            }
        }
    }

    public addBuild(col: number, row: number, brushVo: GuildFortressMapBaseTileBrushVo, ignoreOperat: boolean = false): void {
        let index = this.getTileIndex(col, row);
        if (!this._checkIndexVaile(index)) return;

        let buildVo = this._mapVo.builds.getValue(index);
        if (!buildVo) {
            buildVo = this.getBuildVo(col, row, brushVo.brushName);
            this._mapVo.builds.add(index, buildVo);
        }

        if (!ignoreOperat) {
            this._addBuildOperat(MapEditorOperatType.AddBuild, col, row, brushVo.brushName);
        }

        buildVo.brushName = brushVo.brushName;
        let brush = this.getBrushVo(buildVo.brushName);
        if (brush) {
            buildVo.buildType = brush.buildType;
        } else {
            buildVo.buildType = EMapGridType_GuildFortress_Enum.Empty;
        }

        this._showTile(index);

        MapEditorModule.Ins.dispatchEvent(MapEditorEventType.AddOrDeleteBuild);
    }

    public getBuild(col: number, row: number): GuildFortressMapBuildTile {
        let index = this.getTileIndex(col, row);
        if (index < 0) return null;

        let build = this._buildStore.getValue(index);
        return build;
    }

    public getGround(col: number, row: number): GuildFortressMapGroundTile {
        let index = this.getTileIndex(col, row);
        if (index < 0) return null;

        let ground = this._groundStore.getValue(index);
        return ground;
    }

    public removeBuild(col: number, row: number, ignoreOperat: boolean = false): void {
        let index = this.getTileIndex(col, row);
        if (!this._checkIndexVaile(index)) return;

        let buildVo = this._mapVo.builds.remove(index);
        if (buildVo) {
            if (!ignoreOperat) {
                this._addBuildOperat(MapEditorOperatType.RemoveBuild, col, row, buildVo.brushName);
            }

            let build = this._buildStore.getValue(index);
            if (build) {
                PoolMgr.Ins.recover(build);
                this._buildStore.remove(index);
            }

            MapEditorModule.Ins.dispatchEvent(MapEditorEventType.AddOrDeleteBuild);
        }
    }

    /**撤销操作 */
    public undo(): void {
        this._operatStep = Math.min(this._operatStep, this._operatList.length);
        if (this._operatStep <= 0) {
            this._operatStep = 0;
            return;
        }
        this._operatStep--;

        let list = this._operatList.get(this._operatStep);
        if (list == null)
            return;

        for (let i = list.length - 1; i >= 0; i--) {
            let vo = list.get(i);
            let parser = this.getOperatParser(vo.type);
            if (parser == null)
                continue;

            parser.undo(this, vo);
        }

        // LogMgr.log("undo ==>", this._operatStep, this._operatList.length);
    }

    /**重做操作 */
    public redo(): void {

        this._operatStep = Math.max(this._operatStep, 0);
        if (this._operatStep >= this._operatList.length) {
            this._operatStep = this._operatList.length;
            return;
        }

        // LogMgr.log("undo ==>", this._operatStep, this._operatList.length);
        let list = this._operatList.get(this._operatStep);
        if (list == null)
            return;

        for (let i = list.length - 1; i >= 0; i--) {
            let vo = list.get(i);
            let parser = this.getOperatParser(vo.type);
            if (parser == null)
                continue;

            parser.redo(this, vo);
        }

        this._operatStep++;
    }

    private _addGroundOperat(x: number, y: number, brush: string, lastBrush: string): void {
        let operatVo = new MapEditorGroundOperatVo();
        operatVo.type = MapEditorOperatType.UpdateGround;
        operatVo.x = x;
        operatVo.y = y;
        operatVo.brush = brush;
        operatVo.lastBrush = lastBrush;
        this.addOperatVo(operatVo)
    }

    /**
     * @description: 添加建筑操作
     * @param {MapEditorOperatType} type
     * @param {number} x
     * @param {number} y
     * @param {string} brush
     * @param {boolean} isFlipX
     */
    private _addBuildOperat(type: MapEditorOperatType, x: number, y: number, brush: string): void {
        let operatVo = new MapEditorBuildOperatVo();
        operatVo.type = type;
        operatVo.x = x;
        operatVo.y = y;
        operatVo.brush = brush;
        this.addOperatVo(operatVo);
    }

    private _addBlockOperat(x: number, y: number, isBlock: boolean): void {
        let operatVo = new MapEditorBlockOperatVo();
        operatVo.type = MapEditorOperatType.UpdateBlock;
        operatVo.x = x;
        operatVo.y = y;
        operatVo.isBlock = isBlock;
        this.addOperatVo(operatVo)
    }

    /**
     * @description: 获取最后一条操作记录的记录索引
     */
    public getLastOperatIndex(): number {
        if (this._operatList.length <= 0) {
            this._operatList.add(new List<MapEditorBaseOperatVo>());
        }

        let list = this._operatList.get(this._operatList.length);
        if (list.length > 0) {
            return list.get(list.length - 1).operatIndex;
        }
    }

    /**
     * @description: 初始化操作解析器
     */
    private _initOperats(): void {
        if (this._operatParsers.length <= 0) {
            this._operatParsers.add(MapEditorOperatType.UpdateGround, new MapEditorGroundOperatParser());
            this._operatParsers.add(MapEditorOperatType.UpdateBlock, new MapEditorBlockOperatParser());
            this._operatParsers.add(MapEditorOperatType.AddBuild, new MapEditorAddBuildOperatParser());
            this._operatParsers.add(MapEditorOperatType.RemoveBuild, new MapEditorRemoveBuildOperatParser());
        }
    }

    /**
     * @description: 获取一个操作处理器
     * @param {MapEditorOperatType} type
     */
    private getOperatParser(type: MapEditorOperatType): MapEditorBaseOperatParser<MapEditorBaseOperatVo> {
        return this._operatParsers.getValue(type);
    }

    /**
     * @description: 添加一条操作记录
     * @param {MapEditorGroundOperatVo} vo
     */
    private addOperatVo(vo: MapEditorBaseOperatVo) {
        let opeartIndex = this._operatLogIndex;
        vo.operatIndex = opeartIndex;
        let list = this.getOperatList(opeartIndex);
        list.add(vo);

        //更新当前操作位置
        this._operatStep = this._operatList.length;
    }

    /**
     * @description: 获取一条用于记录操作信息的列表
     * @param {number} index
     */
    public getOperatList(index: number): List<MapEditorBaseOperatVo> {
        let list: List<MapEditorBaseOperatVo>;
        if (this._operatList.length <= 0) {
            //没有内容时直接创建
            list = new List<MapEditorBaseOperatVo>();
            this._operatList.add(list);
            return list;
        }

        //取最后一条信息
        list = this._operatList.get(this._operatList.length - 1);
        if (list.length > 0) {
            let vo = list.get(list.length - 1);
            if (vo.operatIndex == index) {
                return list;
            }
        }

        if (this._operatList.length >= this.MaxOperat) {
            //超过最大记录
            list = this._operatList.shift();
            while (list.length > 0) {
                PoolMgr.Ins.recover(list.shift());
            }
        }

        //最后一条记录索引不一致，创建新列表
        list = new List<MapEditorBaseOperatVo>();
        this._operatList.add(list);
        return list;
    }

    /**
     * @description: 开始一次操作记录
     */
    public startOperatStep() {
        this._operatLogIndex++;

        while (this._operatList.length - 1 > this._operatStep && this._operatList.length > 0) {
            let list = this._operatList.pop();
            while (list.length > 0) {
                let operatVo = list.pop();
                PoolMgr.Ins.recover(operatVo);
            }
        }
    }

    /**
     * @description: 结束一次操作记录
     */
    public endOperatStep() {
        this._operatLogIndex++
    }

    /**
     * @description: 清除操作记录
     */
    private clearOperats() {
        while (this._operatList.length > 0) {
            let list = this._operatList.shift();
            while (list.length > 0) {
                PoolMgr.Ins.recover(list.shift())
            }
        }

        this._operatStep = this._operatList.length;
        this._operatLogIndex = -1;
    }

    /**
     * @description: 清除阻挡
     */
    private clearBlocks() {
        if (this._blockStore.length > 0) {
            for (let i = 0; i < this._blockStore.length; i++) {
                let tile = this._blockStore.getValueByIndex(i);
                tile.destroy();
                PoolMgr.Ins.recover(tile);
            }

            this._blockStore.clear();
        }
        this._operatStep = -1;
    }

    /**
     * @description: 清除响应器
     */
    private clearHandlers() {
        if (this._curHandler != null) {
            this._curHandler.exitHandler();
            this._curHandler = null;
        }
    }

    public get mapVo(): GuildFortressMapBaseDataVo {
        return this._mapVo;
    }

    public recover(): void {
        this.clearOperats();
        this.clearBlocks();
        this.clearHandlers();

        super.recover();
    }
}