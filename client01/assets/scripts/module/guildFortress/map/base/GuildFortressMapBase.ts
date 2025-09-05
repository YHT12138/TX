/*
 * @Author: yg
 * @Date: 2023/05/12
 * @Description: gvg地图基类
 */

import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { Listener } from "../../../../extension/eventListener/Listener";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { LogMgr } from "../../../../extension/log/LogMgr";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { resource } from "../../../../extension/resources/ResourceManager";
import { StreamMgr } from "../../../../extension/stream/StreamMgr";
import { ILateUpdate } from "../../../../extension/update/ILateUpdate";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { NodeUtils } from "../../../../extension/utils/NodeUtils";
import { ResBase } from "../../../../extension/view/compoment/ResBase";
import { QuickLZ } from "../../../../extension/zlib/QuickLZ";
import { GuildFortressModule } from "../../GuildFortressModule";
import { GuildFortressMapMove, GuildFortressMapMouseWheelScale, GuildFortressMapTileClick, GuildFortressMapTileMoushLocaltion, GuildFortressMapTwoFingerScale } from "../../types/GuildFortressModuleEnum";
import { GuildFortressMapBuildTile } from "../tiles/GuildFortressMapBuildTile";
import { GuildFortressMapGroundTile } from "../tiles/GuildFortressMapGroundTile";
import { GuildFortressCameraEventType } from "../types/GuildFortressCameraEventType";
import { GuildFortressMapEventType } from "../types/GuildFortressMapEventType";
import { GuildFortressMapCameraBase } from "./GuildFortressMapCameraBase";
import { GuildFortressMapTileInfo } from "./GuildFortressMapTileInfo";
import { GuildFortressMapUtil } from "./GuildFortressMapUtil";
import { GuildFortressMapBaseDataVo } from "./vos/GuildFortressMapBaseDataVo";
import { GuildFortressMapBaseTileBrushVo } from "./vos/GuildFortressMapBaseTileBrushVo";

/**正六边形，中心连接6个定点的长度设为1，则中心向6条边做垂线的长度为 2分之根号3 */
const Root3 = 1.73205080;
const Root3Over2 = Root3 / 2;
const Root3Over3 = Root3 / 3;
/**六边形平铺时外径方向移动距离系数 */
const OutRadiusRatio = 1.5;

@RefClass
export abstract class GuildFortressMapBase extends Listener<GuildFortressMapEventType, GuildFortressMapBase> implements ILateUpdate, IPoolInstance {
    /**根节点 */
    protected _root: cc.Node;
    /**响应触摸的节点 */
    protected _touchNode: cc.Node;
    /**摄像机对象 */
    protected _camera: GuildFortressMapCameraBase;
    /**地图数据 */
    protected _mapVo: GuildFortressMapBaseDataVo;
    /**画刷缓存库 */
    protected _brushStore: Dictionary<string, GuildFortressMapBaseTileBrushVo> = new Dictionary<string, GuildFortressMapBaseTileBrushVo>();
    /**地表瓦片显示数据 */
    protected _groundStore: Dictionary<number, GuildFortressMapGroundTile> = new Dictionary<number, GuildFortressMapGroundTile>();
    /**建筑显示数据 */
    protected _buildStore: Dictionary<number, GuildFortressMapBuildTile> = new Dictionary<number, GuildFortressMapBuildTile>();

    /**地表容器 */
    private _groundParent: cc.Node;
    /**建筑容器 */
    private _buildParent: cc.Node;

    /**外径，中心连接顶点的长度 */
    private _tileOuterRadius: number;
    /**内径，中心向边做的垂线长度 */
    private _tileInterRadius: number;

    /**地图瓦片x轴偏移 */
    private _tileOffsetX: number;
    /**地图瓦片y轴偏移 */
    private _tileOffsetY: number;

    /**地块位置缓存 */
    private _tilePosMap: { [key: string]: cc.Vec2 };
    /**地块位置缓存 */
    private _index2CubeMap: { [index: number]: [q: number, r: number, s: number] };
    /**地块位置缓存 */
    private _cube2IndexMap: { [key: string]: number };
    /**地块位置缓存 */
    private _index2OffsetMap: { [index: number]: [col: number, row: number] };
    /**地块位置缓存 */
    private _offset2IndexMap: { [key: string]: number };
    /**地块zIndex缓存 */
    private _tileZIndexMap: { [key: string]: number };

    /**旧地图显示范围 */
    private _oldShowRect: cc.Rect;

    /**地块最大index */
    private _maxIndex: number;

    /**加载器id缓存 */
    private _loadList = new List<number>();
    /**动态加载的资源 */
    private _dynamicLoadAssetStore = new List<cc.Asset>();

    /**地图能力 */
    private _mapCapacoty: number = 0;
    public set mapCapacoty(value: number) {
        if (value != this._mapCapacoty) {
            this._mapCapacoty = value;
        }
    }
    public get mapCapacoty(): number {
        return this._mapCapacoty;
    }

    /**初始化地图对象 */
    public init(parent: cc.Node): void {
        if (parent == null) return;

        if (this._root == null) {
            this._root = this.createNode("mapRoot");
            this._root.anchorX = this._root.anchorY = 0.5;
            this._touchNode = this.createNode("touchNode");
            this._root.addChild(this._touchNode);
            this._touchNode.width = Number.MAX_SAFE_INTEGER;
            this._touchNode.height = Number.MAX_SAFE_INTEGER;

            this._groundParent = this.createNode("groundParent");
            this._root.addChild(this._groundParent);

            this._buildParent = this.createNode("buildParent");
            this._root.addChild(this._buildParent);

            if (CC_DEBUG) {
                window[ClassUtils.getClassName(this)] = this;
            }
        }

        if (this._root.parent != parent) {
            this._root.removeFromParent();
            parent.addChild(this._root);
        }
    }

    /**加载地图数据 */
    public loadMapData(path: string): void {
        let id = resource.ResourceManager.sInstance.loadBytes(path, (err:Error, u8a:Uint8Array)=>{
            this._loadList.remove(id);
            if (err != null) {
                LogMgr.logError(`加载地图失败，数据不存在:${path}`);
                return;
            }

            u8a = QuickLZ.decompress(u8a);
            let data = StreamMgr.Ins.getVo(u8a) as GuildFortressMapBaseDataVo;
            
            this.initMapData(data);
        })
        this._loadList.add(id);
    }

    /**初始化地图数据 */
    public initMapData(data: GuildFortressMapBaseDataVo): void {
        this._mapVo = data;
        this._initMapConstData();
        this._loadResLib(data.resStore, this._onMapResLoadComplete.bind(this));
    }

    /**
     * @description: 地图资源加载完毕
     */
    private _onMapResLoadComplete() {
        // 初始化地图节点大小
        this._initMapContent();
        // 初始化摄像机
        this._initCamera();
        // 添加触摸监听
        this._addTouch();
        // 某些缓存数据依赖了地图数据加载完成，这里加载完成后再重新初始化下缓存数据
        this._initMapCacheData();

        //地图初始化完成
        this._onMapInitComplete();
    }

    private _initMapConstData(): void {
        if (!this._mapVo) return;

        this._tileOuterRadius = this._mapVo.tileSize / 2;
        this._tileInterRadius = this._tileOuterRadius * Root3Over2;
        this._maxIndex = this._mapVo.width * this._mapVo.height - 1;

        this._initMapCacheData();
    }

    private _initMapCacheData(): void {
        this._tilePosMap = {};
        this._index2CubeMap = {};
        this._cube2IndexMap = {};
        this._index2OffsetMap = {};
        this._offset2IndexMap = {};
        this._tileZIndexMap = {};
    }

    private _initMapContent(): void {
        if (!this._mapVo) return;

        // 该算法针对flatTop的正六边形
        let rootNode = this._root;
        let totalRow = this._mapVo.height;
        let totalCol = this._mapVo.width;
        rootNode.width = (totalCol + 0.34) * (this._tileOuterRadius * OutRadiusRatio);
        rootNode.height = (totalRow + 0.5) * (2 * this._tileInterRadius);

        this._tileOffsetX = (rootNode.width * (0 - rootNode.anchorX) + this._tileOuterRadius);
        this._tileOffsetY = (rootNode.height * (0 - rootNode.anchorY) + this._tileInterRadius);
    }

    private _initCamera(): void {
        if (this._camera == null) {
            this._camera = new GuildFortressMapCameraBase();
        }
        this._camera.init(this);
        this._camera.addListener(GuildFortressCameraEventType.CameraShowRectUpdate, this._updateTileShow, this);
        
        this._camera.setZoomRange(0.3, 1.2);
        this._camera.setZoom(0.8);

        this._camera.setExpand(400);
        let screenRect = GuildFortressMapUtil.getScreenShowRange();
        this._camera.setScreenEdgeRect(screenRect.xMin, screenRect.xMax, screenRect.yMin, screenRect.yMax);
        this._camera.setPosition(0, 0);
    }

    private _updateTileShow(): void {
        let newRect = this._camera.showMapRect;
        if (!this._oldShowRect) {
            this._oldShowRect = new cc.Rect(0, 0, 0, 0);
        }

        let oldRect = this._oldShowRect;
        let commonRect = new cc.Rect();
        newRect.intersection(commonRect, this._oldShowRect);

        // 隐藏不在视野的地块
        for (let col = oldRect.xMin; col <= oldRect.xMax; ++col) {
            for (let row = oldRect.yMin; row <= oldRect.yMax; ++row) {
                if (!commonRect.contains(cc.v2(col, row))) {
                    let index = this.getIndexPosByOffset(col, row);
                    this._hideTile(index);
                }
            }
        }

        // 显示新加的地块
        for (let col = newRect.xMin; col <= newRect.xMax; ++col) {
            for (let row = newRect.yMin; row <= newRect.yMax; ++row) {
                if (!commonRect.contains(cc.v2(col, row))) {
                    let index = this.getIndexPosByOffset(col, row);
                    this._showTile(index);
                }
            }
        }

        this._oldShowRect.xMin = newRect.xMin;
        this._oldShowRect.yMin = newRect.yMin;
        this._oldShowRect.xMax = newRect.xMax;
        this._oldShowRect.yMax = newRect.yMax;
    }

    /**地图初始化完成 */
    protected _onMapInitComplete(): void {
        this.dispatchEvent(GuildFortressMapEventType.PrepareComplete);
    }

    /**创建地图节点 */
    public createNode(name: string = null): cc.Node {
        let node = new cc.Node(name);
        return node;
    }

    /**实例化地图节点 */
    public instantiateNode(node: cc.Prefab | cc.Node): cc.Node {
        return cc.instantiate(node) as cc.Node;
    }

    private _getTileKey(q: number, r: number, s: number): string {
        return `${q}_${r}_${s}`;
    }

    /**通过cube坐标获取地图瓦片的本地坐标，注意这里要求父节点在地图根节点(0,0)点，且锚点为(0.5,0.5) */
    public getTileLocalPositionByCube(q: number, r: number, s: number, out: cc.Vec2): void {
        if (this._mapVo == null) return;
        if ((q + r + s) != 0) return;

        let key = this._getTileKey(q, r, s);
        let cachePos = this._tilePosMap[key];
        if (!cachePos) {
            cachePos = new cc.Vec2();
            this._tilePosMap[key] = cachePos;
            // 该算法针对flatTop的正六边形
            cachePos.x = q * (this._tileOuterRadius * OutRadiusRatio);
            cachePos.y = this._tileOuterRadius * (q * Root3Over2 + Root3 * r);
            // 上面计算出来的坐标是以root节点（0,0）为起点，向右向上绘制
            // 这里加上偏移，保证始终以root节点左下角开始向右向上绘制
            // 缩放不会影响节点本身宽高，这里计算出的坐标始终是固定的
            cachePos.x += this._tileOffsetX;
            cachePos.y += this._tileOffsetY;
        }
        out.set(cachePos);
    }

    /**通过index坐标获取地图瓦片的本地坐标，注意这里要求父节点在地图根节点(0,0)点，且锚点为(0.5,0.5) */
    public getTileLocalPositionByIndex(index: number): cc.Vec2 {
        if (!this._mapVo) return null;

        let [q, r, s] = this.getCubePosByIndex(index);
        let ret = new cc.Vec2();
        this.getTileLocalPositionByCube(q, r, s, ret);
        return ret;
    }

    /**index转cube坐标 */
    public getCubePosByIndex(index: number): [q: number, r: number, s: number] {
        if (!this._mapVo) return [-1, -1, -1];

        let cubePos = this._index2CubeMap[index];
        if (!cubePos) {
            // 暂时不确定查找表和重新计算的消耗对比（地图很小，键值不多，查找表应该比重新计算快，待验证）
            let [col, row] = this.getOffsetPosByIndex(index);
            cubePos = GuildFortressMapUtil.offset2CubeCoordinateFlat(col, row);
            this._index2CubeMap[index] = cubePos;
        }
        return [cubePos[0], cubePos[1], cubePos[2]];
    }

    /**cube转index坐标 */
    public getIndexPosByCube(q: number, r: number, s: number): number {
        if (!this._mapVo) return -1;

        let key = this._getTileKey(q, r, s);
        let indexPos = this._cube2IndexMap[key];
        if (indexPos == undefined) {
            // 暂时不确定查找表和重新计算的消耗对比（地图很小，键值不多，查找表应该比重新计算快，待验证）
            let [col, row] = GuildFortressMapUtil.cube2OffsetCoordinateFlat(q, r, s);
            indexPos = this.getIndexPosByOffset(col, row);
            this._cube2IndexMap[key] = indexPos;
        }
        return indexPos;
    }

    /**index转offset坐标 */
    public getOffsetPosByIndex(index: number): [col: number, row: number] {
        if (!this._mapVo) return [-1, -1];

        let offsetPos = this._index2OffsetMap[index];
        if (!offsetPos) {
            // 暂时不确定查找表和重新计算的消耗对比（地图很小，键值不多，查找表应该比重新计算快，待验证）
            offsetPos = GuildFortressMapUtil.index2Offset(index, this._mapVo.width, this._mapVo.height);
            this._index2OffsetMap[index] = offsetPos;
        }
        return [offsetPos[0], offsetPos[1]];
    }

    /**offset转index坐标 */
    public getIndexPosByOffset(col: number, row: number): number {
        if (!this._mapVo) return -1;

        let key = `${col}_${row}`;
        let indexPos = this._offset2IndexMap[key];
        if (!indexPos) {
            // 暂时不确定查找表和重新计算的消耗对比（地图很小，键值不多，查找表应该比重新计算快，待验证）
            indexPos = GuildFortressMapUtil.offset2Index(col, row, this._mapVo.width, this._mapVo.height);
            this._offset2IndexMap[key] = indexPos;
        }
        return indexPos;
    }

    /**通过cube坐标获取地图瓦片对应zindex */
    public getZIndex(q: number, r: number, s: number): number {
        if (this._mapVo == null) return 0;

        // 地图格子左、下、右三面显示边缘，这里按上、左、右、下顺序绘制，相当于从右上往左下斜着绘制
        // 这里地图不大的话zIndex不会超过上下限
        let key = this._getTileKey(q, r, s);
        let zIndex = this._tileZIndexMap[key];
        if (zIndex == undefined) {
            zIndex =  -r * this._mapVo.width + s;
            if (zIndex <= cc.macro.MIN_ZINDEX || zIndex >= cc.macro.MAX_ZINDEX) {
                this.logError(`蝶屋堡垒战地图块zIndex异常，坐标：${q},${r},${s},zIndex：${zIndex}`);
            }
            this._tileZIndexMap[key] = zIndex;
        }
        return zIndex;
    }

    /**通过世界坐标获取地图瓦片cube坐标 */
    public getCubeCoordinateByWorldPos(worldX: number, worldY: number): [q: number, r: number, s: number] {
        let localPos = this.root.convertToNodeSpaceAR(cc.v2(worldX, worldY));
        // 有加偏移，需要修正下坐标
        localPos.x -= this._tileOffsetX;
        localPos.y -= this._tileOffsetY;

        let qFloat = (2 / 3 * localPos.x) / this._tileOuterRadius;
        let rFloat = (-1 / 3 * localPos.x + Root3Over3 * localPos.y) / this._tileOuterRadius;
        let sFloat = 0 - (qFloat + rFloat);
        let qRound = Math.round(qFloat);
        let rRound = Math.round(rFloat);
        let sRound = Math.round(sFloat);
        let qDiff = Math.abs(qRound - qFloat);
        let rDiff = Math.abs(rRound - rFloat);
        let sDiff = Math.abs(sRound - sFloat);
        if (qDiff > rDiff && qDiff > sDiff) {
            qRound = 0 - (rRound + sRound);
        } else if (rDiff > sDiff) {
            rRound = 0 - (qRound + sRound);
        } else {
            sRound = 0 - (qRound + rRound);
        }
        return [qRound, rRound, sRound];
    }

    /**通过世界坐标获取地图瓦片offset坐标 */
    public getOffsetCoordinateByWorldPos(worldX: number, worldY: number): [col: number, row: number] {
        let [q, r, s] = this.getCubeCoordinateByWorldPos(worldX, worldY);
        return GuildFortressMapUtil.cube2OffsetCoordinateFlat(q, r, s);
    }

    /**通过世界坐标获取地图瓦片index坐标 */
    public getIndexCoordinateByWorldPos(worldX: number, worldY: number): number {
        if (this._mapVo) {
            let [q, r, s] = this.getCubeCoordinateByWorldPos(worldX, worldY);
            return this.getIndexPosByCube(q, r, s);
        }
        return -1;
    }

    /**获取画笔数据 */
    public getBrushVo(name: string): GuildFortressMapBaseTileBrushVo | null {
        if (!name) return null;

        let vo = this._brushStore.getValue(name);
        return vo;
    }

    /**改变摄像机位置 */
    public moveCameraDelta(addX: number, addY: number, moveTime = 0): void {
        if (!this._camera) return;

        if (moveTime > 0) {
            this._camera.transitionPositionAddTo(addX, addY, moveTime);
        } else {
            this._camera.addPosition(addX, addY);
        }
    }

    /**改变摄像机缩放 */
    public addZoom(addZoom: number): void {
        if (!this._camera) return;

        this._camera.addZoom(addZoom);
    }

    /**设置地图位置 */
    public setMapPos(index: number, moveTime = 0): void {
        if (!this._camera) return;
        if (!this._checkIndexVaile(index)) return;
        
        let localPos = this.getTileLocalPositionByIndex(index);
        let zoom = this._camera.zoom;
        localPos.mulSelf(-zoom);
        if (moveTime > 0) {
            this._camera.transitionPositionTo(localPos.x, localPos.y, moveTime);
        } else {
            this._camera.setPosition(localPos.x, localPos.y);
        }
    }

    protected _checkTileShow(index: number): boolean {
        if (!this._checkIndexVaile(index)) return false;

        let showRect = this._camera.showMapRect;
        let [col, row] = this.getOffsetPosByIndex(index);
        return showRect.contains(cc.v2(col, row));
    }

    /**显示对应地图格子，已显示的不会重复处理 */
    protected _showTile(index: number): void {
        if (!this._checkIndexVaile(index)) return;

        if (!this._checkTileShow(index)) return;

        let groundVo = this._mapVo.grounds.getValue(index);
        if (groundVo != null) {
            let ground = this._groundStore.getValue(index);
            if (ground == null) {
                ground = PoolMgr.Ins.impl(GuildFortressMapGroundTile);
                this._groundStore.add(index, ground);
                ground.init(this, this._groundParent);
                ground.updateTileVo(groundVo);
                ground.active = true;
            }
        }

        let buildVo = this._mapVo.builds.getValue(index);
        if (buildVo != null) {
            let build = this._buildStore.getValue(index);
            if (build == null) {
                build = PoolMgr.Ins.impl(GuildFortressMapBuildTile);
                this._buildStore.add(index, build);
                build.init(this, this._buildParent);
                build.updateTileVo(buildVo);
                build.active = true;
                this.onShowBuild(index);
            }
        }
    }

    protected onShowBuild(index: number): void {

    }

    /**隐藏对应地图格子 */
    protected _hideTile(index: number): void {
        if (!this._checkIndexVaile(index)) return;

        let ground = this._groundStore.getValue(index);
        if (ground != null) {
            PoolMgr.Ins.recover(ground);
            this._groundStore.remove(index);
        }

        //检查显示缓存库中的对象
        let build = this._buildStore.getValue(index);
        if (build != null) {
            this._buildStore.remove(index);
            PoolMgr.Ins.recover(build);
            this.onHideBuild(index);
        }
    }

    protected onHideBuild(index: number): void {

    }

    protected _checkIndexVaile(index: number): boolean {
        if (!this._mapVo) return false;

        return index >= 0 && index <= this._maxIndex;
    }

    private _loadResLib(store: Dictionary<string, string>, callback: Function): void {
        if (store == null || store.length <= 0)
            return;

        this._stopAllLoader();

        //加载列表
        let queue = store.getKeys();
        for (let i = 0; i < store.length; i++) {
            let name = store.getKeyByIndex(i);
            let path = store.getValueByIndex(i);

            let id = resource.ResourceManager.sInstance.load(path, cc.Prefab, (err: Error, asset: cc.Prefab) => {
                this._loadList.remove(id);
                queue.remove(name);

                if (err == null) {
                    resource.ResourceManager.sInstance.cacheAsset(asset);
                    this._dynamicLoadAssetStore.add(asset);
                    // 添加画笔数据
                    this._addBrushToStore(name, path, asset);
                }

                if (queue.length <= 0 && callback != null)
                    callback();
            });

            this._loadList.add(id);
        }
    }

    protected _addBrushToStore(name: string, path: string, prefab: cc.Prefab): void {
        let node: cc.Node = this.instantiateNode(prefab);
        let srcNode = ResBase.getNode(node, "src");
        if (srcNode == null) return;

        let brushVo = PoolMgr.Ins.impl(GuildFortressMapBaseTileBrushVo);
        brushVo.brushName = name;
        brushVo.prefabPath = path;

        let sprite = srcNode.getComponent(cc.Sprite);
        if (sprite != null) {
            brushVo.spriteFrame = sprite.spriteFrame;
        }
        brushVo.spritRotate = srcNode.rotation;
        brushVo.spritPosOffset.x = srcNode.x;
        brushVo.spritPosOffset.y = srcNode.y;
        brushVo.spriteColor = srcNode.color;
        brushVo.spriteOpacity = srcNode.opacity;

        let infoComp = srcNode.getComponent(GuildFortressMapTileInfo);
        if (infoComp) {
            brushVo.pathWeight = infoComp.weight;
            brushVo.buildType = infoComp.buildType;
        }

        let touchRectNode = ResBase.getNode(node, "touchRect");
        if (touchRectNode) {
            brushVo.touchRect.x = touchRectNode.x;
            brushVo.touchRect.y = touchRectNode.y;
            brushVo.touchRect.width = touchRectNode.width;
            brushVo.touchRect.height = touchRectNode.height;
        }

        let extNode = ResBase.getNode(node, "extNode");
        if (extNode) {
            brushVo.extNode = this.instantiateNode(extNode);
        }

        let topNode = ResBase.getNode(node, "top");
        if (topNode) {
            brushVo.top = topNode.y;
        }

        let bottomNode = ResBase.getNode(node, "bottom");
        if (bottomNode) {
            brushVo.bottom = bottomNode.y;
        }

        if (!this._brushStore.contains(name)) {
            this._brushStore.add(name, brushVo);
        }
    }


    /********************* 移动、缩放、点击相关开始 *********************/
    // 是否为点击
    private _isClick: boolean;
    // 是否为双指
    private _isTwoFinger: boolean;
    // 双指ID1
    private _fingerId1: number;
    // 双指ID2
    private _fingerId2: number;
    // 双指ID1上次位置
    private _fingerId1LastPos: cc.Vec2;
    // 双指ID2上次位置
    private _fingerId2LastPos: cc.Vec2;
    // 上次多点触摸开始时两触点的距离
    private _lastMultiTouchDis: number = -1;
    // 上次多点触摸开始时的缩放中心点屏幕坐标
    private _lastMultiTouchScaleCenterScreenPos: cc.Vec2 = new cc.Vec2();

    /**添加地图移动和缩放功能 */
    private _addTouch(): void {
        this._clearTouch();
        this._touchNode.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this._touchNode.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this._touchNode.on(cc.Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);

        this._touchNode.on(cc.Node.EventType.MOUSE_MOVE, this._onMouseMove, this);
        this._touchNode.on(cc.Node.EventType.MOUSE_WHEEL, this._onMouseWheel, this);
    }

    private _onTouchStart(event: cc.Event.EventTouch): void {
        this._isClick = true;
        this._isTwoFinger = false;
    }

    private _onTouchMove(event: cc.Event.EventTouch): void {
        let mapCapacoty = this.mapCapacoty;

        let touches: cc.Touch[] = event.getTouches();
        if (touches.length > 1 || this._isTwoFinger) {
            if (!(mapCapacoty & GuildFortressMapTwoFingerScale)) return;

            this._isClick = false;
            if (!this._isTwoFinger) {
                this._isTwoFinger = true;
                this._fingerId1 = touches[0].getID();
                this._fingerId1LastPos = touches[0].getLocation();
                this._fingerId2 = touches[1].getID();
                this._fingerId2LastPos = touches[1].getLocation();
            }
            let touch1 = touches.find((value) => value.getID() == this._fingerId1);
            let touch2 = touches.find((value) => value.getID() == this._fingerId2);
            let screenPos1 = touch1?.getLocation() ?? this._fingerId1LastPos;
            let screenPos2 = touch2?.getLocation() ?? this._fingerId2LastPos;
            let dis = cc.Vec2.distance(screenPos1, screenPos2);
            if (this._lastMultiTouchDis < 0) {
                this._lastMultiTouchDis = dis;
                let scaleCenterScreenPos = screenPos1.add(screenPos2).mul(0.5);
                this._lastMultiTouchScaleCenterScreenPos.set(scaleCenterScreenPos);
            }
            let addScale = (dis - this._lastMultiTouchDis) / GuildFortressModule.Ins.GuildFortressTouch;
            this._handleMapScale(this._lastMultiTouchScaleCenterScreenPos, addScale);
            this._fingerId1LastPos = screenPos1;
            this._fingerId2LastPos = screenPos2;
        } else {
            if (!(mapCapacoty & GuildFortressMapMove)) return;

            if (this._isClick) {
                if (cc.Vec2.distance(event.getLocation(), event.getStartLocation()) > 10) {
                    this._isClick = false;
                }
            }
            if (!this._isClick) {
                // 响应移动逻辑
                let delta = event.getDelta();
                this._camera.addPosition(delta.x, delta.y);
            }
        }
    }

    private _onTouchEnd(event: cc.Event.EventTouch): void {
        if (this._isClick) {
            // 响应点击逻辑
            if (!(this.mapCapacoty & GuildFortressMapTileClick)) return;

            if (this._tileClickHandle) {
                let screenPos = event.getLocation();
                let [q, r, s] = this.getCubeCoordinateByWorldPos(screenPos.x, screenPos.y);
                this._tileClickHandle(q, r, s, screenPos);
            }
        }
        this._isClick = false;
        this._isTwoFinger = false;

        this._lastMultiTouchDis = -1;
        this._resetMapScaleHandle();
    }

    private _lastMouseLocation: cc.Vec3 = new cc.Vec3(-1, -1, -1);
    private _onMouseMove(event: cc.Event.EventMouse): void {
        if (!(this.mapCapacoty & GuildFortressMapTileMoushLocaltion)) return;

        if (this._mouseLocationChangeHandle) {
            let worldPos = event.getLocation();
            let [q, r, s] = this.getCubeCoordinateByWorldPos(worldPos.x, worldPos.y);
            let lastLocation = this._lastMouseLocation;
            if (lastLocation.x != q || lastLocation.y != r || lastLocation.z != s) {
                lastLocation.x = q;
                lastLocation.y = r;
                lastLocation.z = s;
                this._mouseLocationChangeHandle(q, r, s);
            }
        }
    }

    private _onMouseWheel(event: cc.Event.EventMouse): void {
        if (!(this.mapCapacoty & GuildFortressMapMouseWheelScale)) return;

        let mouseScreenPos = event.getLocation();
        let scrollY = event.getScrollY();
        let addScale = scrollY / 2000;
        this._handleMapScale(mouseScreenPos, addScale);
    }

    // 上次缩放中心点的屏幕坐标
    private _lastScaleCenterScreenPos: cc.Vec2 = new cc.Vec2(-1, -1);
    // 上次缩放中心点在地图root节点下的坐标
    private _lastScaleCenterLocalPos: cc.Vec2 = new cc.Vec2();
    // 上次缩放时地图的坐标
    private _lastMapPos: cc.Vec2 = new cc.Vec2();
    // 上次缩放时地图的scale
    private _lastMapScale: number = 0;
    private _handleMapScale(scaleCenterScreenPos: cc.Vec2, addScale: number): void {
        let mapRoot = this.root;
        let camera = this._camera;

        if (!scaleCenterScreenPos.equals(this._lastScaleCenterScreenPos)) {
            this._lastScaleCenterScreenPos.set(scaleCenterScreenPos);
            mapRoot.convertToNodeSpaceAR(this._lastScaleCenterScreenPos, this._lastScaleCenterLocalPos);
            this._lastMapPos.set(camera.position);
            this._lastMapScale = camera.zoom;
            this._lastScaleCenterLocalPos.mulSelf(this._lastMapScale);
        }

        let targetScale = camera.zoom + addScale;
        camera.setZoom(targetScale);
        // 摄像机有限制缩放大小，这里要重新获取下
        targetScale = camera.zoom;

        let posDiff = this._lastScaleCenterLocalPos.mul(1 - targetScale / this._lastMapScale);
        let targetPos = this._lastMapPos.add(posDiff);
        camera.setPosition(targetPos.x, targetPos.y);
        if (!targetPos.equals(camera.position)) {
            // 在边界缩小地图会导致地图外部进入视野，这里要修正下
            this._resetMapScaleHandle();
        }
    }

    private _resetMapScaleHandle(): void {
        this._lastScaleCenterScreenPos.x = this._lastScaleCenterScreenPos.y = -1;
    }

    private _tileClickHandle: (q: number, r: number, s:number, screenPos: cc.Vec2) => any;
    /**设置点击地块时的处理函数 */
    public setTileClickHandle(handle: (q: number, r: number, s:number, screenPos: cc.Vec2) => any): void {
        this._tileClickHandle = handle;
    }

    private _mouseLocationChangeHandle: (q: number, r: number, s:number) => any;
    /**设置鼠标所在地块位置更新时的处理函数 */
    public setMouseLocationChangeHandle(handle: (q: number, r: number, s:number) => any): void {
        this._mouseLocationChangeHandle = handle;
    }
    /********************* 移动、缩放、点击相关结束 *********************/



    /********************* 清理相关开始 *********************/
    private _stopAllLoader(): void {
        if (this._loadList == null)
            return;

        while (this._loadList.length > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._loadList.shift());
        }
    }

    private _clearBrush(): void {
        this._brushStore.foreach((brushName, brushVo) => PoolMgr.Ins.recover(brushVo));
        this._brushStore.clear();
    }

    private _clearBuilds(): void {
        this._buildStore.foreach((index, build) => {
            build.destroy();
            PoolMgr.Ins.recover(build);
        });
        this._buildStore.clear();
    }

    private _clearGrounds(): void {
        this._groundStore.foreach((index, ground) => {
            ground.destroy();
            PoolMgr.Ins.recover(ground);
        });
        this._groundStore.clear();
    }

    private _clearPrefabs(): void {
        resource.ResourceManager.sInstance.uncacheAsset(this._dynamicLoadAssetStore.getArray());
        this._dynamicLoadAssetStore.clear();
    }

    private _clearTouch(): void {
        this._touchNode.off(cc.Node.EventType.TOUCH_START);
        this._touchNode.off(cc.Node.EventType.TOUCH_MOVE);
        this._touchNode.off(cc.Node.EventType.TOUCH_END);
        this._touchNode.off(cc.Node.EventType.TOUCH_CANCEL);

        this._touchNode.off(cc.Node.EventType.MOUSE_MOVE, this._onMouseMove, this);
        this._touchNode.off(cc.Node.EventType.MOUSE_WHEEL, this._onMouseWheel, this);
    }

    public clear(): void {
        this._clearBrush();
        this._clearBuilds();
        this._clearGrounds();
        this._clearPrefabs();
        this._clearTouch();
        this.setTileClickHandle(null);
        this.setMouseLocationChangeHandle(null);

        this._stopAllLoader();
        this._mapVo = null;
        this._mapCapacoty = 0;
        this._tilePosMap = null;
        this._index2CubeMap = null;
        this._cube2IndexMap = null;
        this._index2OffsetMap = null;
        this._offset2IndexMap = null;
        this._tileZIndexMap = null;
        this._oldShowRect = null;

        if (this._camera != null) {
            this._camera.clear();
            this._camera = null;
        }

        // 移动、缩放、点击相关数据
        this._lastMultiTouchDis = -1;
        this._lastMouseLocation.x = this._lastMouseLocation.y = this._lastMouseLocation.z = -1;
        this._resetMapScaleHandle();

        // debug数据
        this._showMapContent = false;
        if (this._mapContentNode) {
            this._mapContentNode.removeFromParent();
            this._mapContentNode.destroy();
            this._mapContentNode = null;
        }
    }

    public impl(): void {

    }

    public recover(): void {
        this.clear();
        this.clearListeners();

        if (this._root != null) {
            this._root.removeFromParent();
        }
    }
    /********************* 清理相关结束 *********************/



    public onLateUpdate(deltaTime: number): void {

    }

    /**地图根节点 */
    public get root(): cc.Node {
        return this._root;
    }

    /**地图触摸节点 */
    public get touchNode(): cc.Node {
        return this._touchNode;
    }

    /**地图地表父节点 */
    public get groundParent(): cc.Node {
        return this._groundParent;
    }

    /**地图建筑父节点 */
    public get buildParent(): cc.Node {
        return this._buildParent;
    }

    /**地图宽度 */
    public get mapWidth(): number {
        return this._mapVo?.width ?? 1;
    }

    /**地图宽度 */
    public get mapHeight(): number {
        return this._mapVo?.height ?? 1;
    }

    /**地块内径，中心向边做的垂线长度 */
    public get tileInterRadius(): number {
        return this._tileInterRadius;
    }

    /**地块外径，中心连接顶点的长度 */
    public get tileOuterRadius(): number {
        return this._tileOuterRadius;
    }


    /************************** debug相关开始 *************************/
    private _mapContentNode: cc.Node;
    /**是否显示地图范围 */
    private _showMapContent: boolean = false;
    public set showMapContent(value: boolean) {
        if (value != this._showMapContent) {
            this._showMapContent = value;

            if (!this._mapContentNode) {
                this._mapContentNode = this.createNode("mapContent");
                this._mapContentNode.opacity = 100;
                let sprite = this._mapContentNode.addComponent(GameSprite);
                sprite.source = 'resources/ui/common_unpack/bg/white_rect';
                NodeUtils.addWidget(this._mapContentNode, 0, 0, 0, 0);
                this._mapContentNode.getComponent(cc.Widget).alignMode = cc.Widget.AlignMode.ALWAYS;
                this._root.addChild(this._mapContentNode);
            }
            this._mapContentNode.setSiblingIndex(0);
            this._mapContentNode.active = this._showMapContent;
        }
    }
    public get showMapContent(): boolean {
        return this._showMapContent;
    }
    /************************** debug相关结束 *************************/
}