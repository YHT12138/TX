/*
 * @Author: yg
 * @Date: 2023/05/12
 * @Description: gvg地图
 */

import { TimerManager } from "../../../core/manager/TimerManager";
import { ConstListRender } from "../../../core/render/ConstListRender";
import { CustomBatchRender } from "../../../core/render/CustomBatchRender";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../extension/pool/PoolMgr";
import { EMapGridType_GuildFortress_Enum } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressBattleBuildShowState } from "../battle/types/GuildFortressBattleEnum";
import { GuildFortressBattleEvent } from "../battle/types/GuildFortressBattleEvent";
import { GuildFortressBattlePlayerMoveInfoVo } from "../battle/vos/GuildFortressBattlePlayerMoveInfoVo";
import { GuildFortressMapMoveLineComp, GuildFortressMapMoveLineType } from "../components/GuildFortressMapMoveLineComp";
import { GuildFortressMapBase } from "./base/GuildFortressMapBase";
import { GuildFortressMapBuildInfoTile } from "./tiles/GuildFortressMapBuildInfoTile";
import { GuildFortressMapEffectTile } from "./tiles/GuildFortressMapEffectTile";
import { GuildFortressMapEffectTileVo } from "./vos/GuildFortressMapEffectTileVo";

@RefClass
export class GuildFortressMap extends GuildFortressMapBase {
    /**大本营常驻特效数据 */
    protected _homeEffectStore: Dictionary<number, GuildFortressMapEffectTile> = new Dictionary<number, GuildFortressMapEffectTile>();
    /**建筑状态特效数据 */
    protected _buildEffectStore: Dictionary<number, GuildFortressMapEffectTile> = new Dictionary<number, GuildFortressMapEffectTile>();
    /**玩家目标特效数据 */
    protected _playerTargetEffectStore: Dictionary<number, GuildFortressMapEffectTile> = new Dictionary<number, GuildFortressMapEffectTile>();
    /**建筑显示数据 */
    protected _buildInfoStore: Dictionary<number, GuildFortressMapBuildInfoTile> = new Dictionary<number, GuildFortressMapBuildInfoTile>();
    /**移动数据 */
    protected _moveLineStore: Dictionary<number, GuildFortressMapMoveLineComp> = new Dictionary<number, GuildFortressMapMoveLineComp>();

    /**大本营常驻特效容器 */
    private _homeEffectParent: cc.Node;
    /**建筑状态特效容器 */
    private _buildEffectParent: cc.Node;
    /**玩家目标特效容器 */
    private _playerTargetEffectParent: cc.Node;
    /**建筑信息容器 */
    private _buildInfoParent: cc.Node;
    /**移动线容器 */
    private _moveLineParent: cc.Node;

    /**移动线节点池 */
    private _moveLinePool: cc.Node[] = [];

    /**移动线模板 */
    private _moveLineNode: cc.Node;

    /**玩家当前位置 */
    private _playerCurIndex: number = -1;
    /**玩家目标位置 */
    private _playerTargetIndex: number = -1;

    /**当前选中建筑 */
    private _curSelectBuild: number = -1;

    public init(parent: cc.Node): void {
        super.init(parent);

        if (!this._homeEffectParent) {
            this._homeEffectParent = this.createNode("homeEffectParent");
            this._root.addChild(this._homeEffectParent);
        }

        if (!this._buildEffectParent) {
            this._buildEffectParent = this.createNode("buildEffectParent");
            this._root.addChild(this._buildEffectParent);
        }

        if (!this._playerTargetEffectParent) {
            this._playerTargetEffectParent = this.createNode("playerTargetEffectParent");
            this._root.addChild(this._playerTargetEffectParent);
        }

        if (!this._buildInfoParent) {
            this._buildInfoParent = this.createNode("buildInfoParent");
            this._buildInfoParent.addComponent(CustomBatchRender);
            this._root.addChild(this._buildInfoParent);
        }

        if (!this._moveLineParent) {
            this._moveLineParent = this.createNode("buildInfoParent");
            this._moveLineParent.addComponent(ConstListRender);
            this._root.addChild(this._moveLineParent);
        }

        this.setTileClickHandle(this._onTileClick.bind(this));
    }

    protected _showTile(index: number): void {
        super._showTile(index);

        this.updateGroundColor(index);
    }

    protected onShowBuild(index: number): void {
        super.onShowBuild(index);

        let buildVo = this._mapVo.builds.getValue(index);
        if (buildVo.buildType == EMapGridType_GuildFortress_Enum.Empty || buildVo.buildType == EMapGridType_GuildFortress_Enum.Obstacle) return;

        this._checkAddBuildInfo(index);
        this._checkAddHomeEffect(index);
        this._checkAddBuildEffect(index);
        this._checkAddPlayerTargetEffect(index);

        if (this._curSelectBuild == index) {
            this._curSelectBuild = -1;
            this.setSelectBuild(index);
        }
    }

    protected onHideBuild(index: number): void {
        super.onHideBuild(index);

        this._checkRemoveBuildInfo(index);
        this._checkRemoveHomeEffect(index);
        this._checkRemoveBuildEffect(index);
        this._checkRemovePlayerTargetEffect(index);
    }

    private _checkAddBuildInfo(index: number): void {
        let buildInfoTile = this._buildInfoStore.getValue(index);
        let buildVo = this._mapVo.builds.getValue(index);
        if (buildInfoTile == null) {
            buildInfoTile = PoolMgr.Ins.impl(GuildFortressMapBuildInfoTile);
            this._buildInfoStore.add(index, buildInfoTile);
            // 特殊逻辑，先初始化tileVo，以创建所有节点
            buildInfoTile.updateTileVo(buildVo);
            buildInfoTile.init(this, this._buildInfoParent);
        }
        buildInfoTile.updateTileVo(buildVo);
        buildInfoTile.active = true;

        this.updateBuildInfo(index);
    }

    private _checkRemoveBuildInfo(index: number): void {
        let buildInfo = this._buildInfoStore.getValue(index);
        if (buildInfo != null) {
            this._buildInfoStore.remove(index);
            PoolMgr.Ins.recover(buildInfo);
        }
    }

    /**更新对应地块的建筑信息 */
    public updateBuildInfo(index: number): void {
        let buildInfoTile = this._buildInfoStore.getValue(index);
        if (buildInfoTile) {
            let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(index);
            buildInfoTile.updateInfo(buildInfo);
        }
    }

    /**更新所有地块的建筑信息 */
    public updateAllBuildInfo(): void {
        this._buildInfoStore.foreach((id, build) => {
            let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(id);
            build.updateInfo(buildInfo);
        })
    }

    private _checkAddHomeEffect(index: number): void {
        let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(index);
        if (buildInfo?.originGuildId) {
            let homeEffectTile = this._homeEffectStore.getValue(index);
            if (homeEffectTile == null) {
                homeEffectTile = PoolMgr.Ins.impl(GuildFortressMapEffectTile);
                this._homeEffectStore.add(index, homeEffectTile);
                homeEffectTile.init(this, this._homeEffectParent);
            }
            homeEffectTile.active = true;

            this.updateHomeEffect(index);
        }
    }

    private _checkRemoveHomeEffect(index: number): void {
        let homeEffectTile = this._homeEffectStore.getValue(index);
        if (homeEffectTile != null) {
            this._homeEffectStore.remove(index);
            PoolMgr.Ins.recover(homeEffectTile);
        }
    }

    /**更新大本营特效 */
    public updateHomeEffect(index: number): void {
        let homeEffectTile = this._homeEffectStore.getValue(index);
        if (homeEffectTile) {
            let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(index);
            let vo = new GuildFortressMapEffectTileVo();
            let [q, r, s] = this.getCubePosByIndex(index);
            vo.q = q;
            vo.r = r;
            vo.s = s;
            if (buildInfo?.originGuildId) {
                vo.effectSource = 'guildFortress/ui/spine/ui_baolei/ui_baolei';
                vo.effectAnim = 'ui_shuijing';
                vo.offsetY = 90;
            }
            homeEffectTile.updateTileVo(vo);
        }
    }

    private _checkAddBuildEffect(index: number): void {
        let buildEffectTile = this._buildEffectStore.getValue(index);
        if (buildEffectTile == null) {
            buildEffectTile = PoolMgr.Ins.impl(GuildFortressMapEffectTile);
            this._buildEffectStore.add(index, buildEffectTile);
            buildEffectTile.init(this, this._buildEffectParent);
        }
        buildEffectTile.active = true;

        this.updateBuildEffect(index);
    }

    private _checkRemoveBuildEffect(index: number): void {
        let buildEffectTile = this._buildEffectStore.getValue(index);
        if (buildEffectTile != null) {
            this._buildEffectStore.remove(index);
            PoolMgr.Ins.recover(buildEffectTile);
        }
    }

    /**更新建筑状态特效 */
    public updateBuildEffect(index: number): void {
        let buildEffectTile = this._buildEffectStore.getValue(index);
        if (buildEffectTile) {
            let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(index);
            let vo = new GuildFortressMapEffectTileVo();
            let [q, r, s] = this.getCubePosByIndex(index);
            vo.q = q;
            vo.r = r;
            vo.s = s;
            if (buildInfo) {
                if (buildInfo.curState == GuildFortressBattleBuildShowState.Protect) {
                    vo.effectSource = 'guildFortress/ui/spine/ui_baolei/ui_baolei';
                    vo.effectAnim = 'ui_baolei';
                    vo.offsetY = 60;
                } else if (buildInfo.curState == GuildFortressBattleBuildShowState.Fight) {
                    vo.effectSource = 'guildFortress/ui/spine/ui_baolei/ui_baolei';
                    vo.effectAnim = 'ui_zd';
                    vo.offsetX = 10;
                    vo.offsetY = 30;
                }
            }
            buildEffectTile.updateTileVo(vo);
        }
    }

    /**更新地图建筑特效 */
    public updateAllBuildEffect(): void {
        this._buildEffectStore.foreach((id, tile) => {
            this.updateBuildEffect(id);
        })
    }

    private _checkAddPlayerTargetEffect(index: number): void {
        if (!this._checkIndexVaile(index)) return;

        let isCur = index == this._playerCurIndex;
        let isTar = index == this._playerTargetIndex;
        if (isCur || isTar) {
            let palyerTargetEffectTile = this._playerTargetEffectStore.getValue(index);
            if (palyerTargetEffectTile == null) {
                palyerTargetEffectTile = PoolMgr.Ins.impl(GuildFortressMapEffectTile);
                this._playerTargetEffectStore.add(index, palyerTargetEffectTile);
                palyerTargetEffectTile.init(this, this._playerTargetEffectParent);
            }
            palyerTargetEffectTile.active = true;

            let vo = new GuildFortressMapEffectTileVo();
            let [q, r, s] = this.getCubePosByIndex(index);
            vo.q = q;
            vo.r = r;
            vo.s = s;
            if (isCur) {
                vo.effectSource = 'guildFortress/ui/spine/ui_baolei/ui_baolei';
                vo.effectAnim = 'ui_jiantou';
                vo.offsetY = 150;
            } else {
                vo.effectSource = 'guildFortress/ui/spine/ui_baolei/ui_baolei';
                vo.effectAnim = 'ui_sj';
                vo.offsetY = 150;
            }
            palyerTargetEffectTile.updateTileVo(vo);
        }
    }

    private _checkRemovePlayerTargetEffect(index: number): void {
        let palyerTargetEffectTile = this._playerTargetEffectStore.getValue(index);
        if (palyerTargetEffectTile != null) {
            this._playerTargetEffectStore.remove(index);
            PoolMgr.Ins.recover(palyerTargetEffectTile);
        }
    }

    /**设置玩家位置 */
    public setPlayerIndex(curIndex: number, targetIndex: number): void {
        // 注意这里有先后顺序
        if (this._playerTargetIndex != targetIndex) {
            this._checkRemovePlayerTargetEffect(this._playerTargetIndex);
            this._playerTargetIndex = targetIndex;
            this._checkAddPlayerTargetEffect(this._playerTargetIndex);
        }

        if (this._playerCurIndex != curIndex) {
            this._checkRemovePlayerTargetEffect(this._playerCurIndex);
            this._playerCurIndex = curIndex;
            this._checkAddPlayerTargetEffect(this._playerCurIndex);
        }
    }

    /**更新地块颜色 */
    public updateGroundColor(index: number): void {
        let groundTile = this._groundStore.getValue(index);
        if (groundTile) {
            let color = GuildFortressBattleMgr.Ins.getTileColor(index);
            groundTile?.updateColor(color);
        }
    }

    /**更新地图势力范围 */
    public updateAllGroundColor(): void {
        this._groundStore.foreach((id, ground) => {
            this.updateGroundColor(id);
        })
    }

    /**设置当前选中建筑 */
    public setSelectBuild(id: number): void {
        if (id != this._curSelectBuild) {
            let oldSelectBuild = this._buildStore.getValue(this._curSelectBuild);
            if (oldSelectBuild) {
                oldSelectBuild.isSelect = false;
            }

            this._curSelectBuild = id;
            let newSelectBuild = this._buildStore.getValue(this._curSelectBuild);
            if (newSelectBuild) {
                newSelectBuild.isSelect = true;
            }
        }
    }

    /**响应建筑点击 */
    private _onTileClick(q: number, r: number, s: number, screenPos: cc.Vec2): void {
        for (let i = 0; i < this._buildInfoStore.length; ++i) {
            let buildInfo = this._buildInfoStore.getValueByIndex(i);
            if (buildInfo.isTouchIn(screenPos)) {
                let index = buildInfo.index;
                if (this._checkIndexVaile(index)) {
                    GuildFortressBattleMgr.Ins.dispatchEvent(GuildFortressBattleEvent.ClickBuild, index);
                }
                return;
            }
        }
        GuildFortressBattleMgr.Ins.dispatchEvent(GuildFortressBattleEvent.ClickMapEmpty);
    }

    /**设置moveLine模板 */
    public setMoveLineNode(node: cc.Node): void {
        this._moveLineNode = node;
    }

    /**更新线条 */
    public updateMoveLine(infos: List<GuildFortressBattlePlayerMoveInfoVo>): void {
        let map: { [id: number]: boolean } = {};
        infos.forEach((info) => {
            this._addMoveLine(info);
            map[info.playerId] = true;
        })
        // 检查删除
        for (let i = this._moveLineStore.length - 1; i >= 0; --i) {
            let id = this._moveLineStore.getKeyByIndex(i);
            if (!map[id]) {
                let comp = this._moveLineStore.getValueByIndex(i);
                this._moveLineStore.removeAt(i);
                comp.node.opacity = 0;
                comp.enabled = false;
                this._moveLinePool.push(comp.node);
            }
        }
    }

    /**添加moveLine */
    private _addMoveLine(moveInfo: GuildFortressBattlePlayerMoveInfoVo): void {
        if (this._moveLineNode) {
            let moveLineComp = this._moveLineStore.getValue(moveInfo.playerId);
            if (!moveLineComp) {
                let newNode = this._moveLinePool.pop();
                if (!newNode) {
                    newNode = this.instantiateNode(this._moveLineNode);
                    this._moveLineParent.addChild(newNode);
                }
                newNode.opacity = 255;
                newNode.active = true;
                moveLineComp = newNode.getComponent(GuildFortressMapMoveLineComp);
                moveLineComp.enabled = true;
                this._moveLineStore.add(moveInfo.playerId, moveLineComp);
            }
            
            let originLocalPos = this.getTileLocalPositionByIndex(moveInfo.originGridId);
            let targetLocalPos = this.getTileLocalPositionByIndex(moveInfo.targetGridId);
            let moveInfoPlayer = GuildFortressBattleMgr.Ins.getPlayerInfo(moveInfo.playerId);
            let myInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
            let myGuild = GuildFortressBattleMgr.Ins.myGuildInfo;
            let type: GuildFortressMapMoveLineType;
            if (moveInfoPlayer?.playerId == myInfo?.playerId) {
                type = GuildFortressMapMoveLineType.Myself;
            } else if (moveInfoPlayer?.guildId == myGuild?.id) {
                type = GuildFortressMapMoveLineType.Teammate;
            } else {
                type = GuildFortressMapMoveLineType.Enemy;
            }
            moveLineComp.setData({ originPos: originLocalPos, targetPos: targetLocalPos, startDt: moveInfo.startDt, endDt: moveInfo.endDt, costTime: moveInfo.costTime, type: type });
        }
    }

    private _addTestLine(id: number, pos1: number, pos2: number): void {
        let moveInfo = new GuildFortressBattlePlayerMoveInfoVo();
        moveInfo.playerId = id;
        moveInfo.originGridId = pos1;
        moveInfo.targetGridId = pos2;
        let curServerTime = TimerManager.Ins.getServerTime();
        moveInfo.startDt = curServerTime;
        let cost = 100;
        moveInfo.endDt = curServerTime + cost;
        moveInfo.costTime = cost;
        this._addMoveLine(moveInfo);
    }

    private _addAllTest(): void {
        this._groundStore.foreach((id, ground) => {
            this._checkAddBuildEffect(id);
            let buildEffectTile = this._buildEffectStore.getValue(id);
            if (buildEffectTile) {
                let vo = buildEffectTile._tileVo;
                vo.effectSource = 'guildFortress/ui/spine/ui_baolei/ui_baolei';
                vo.effectAnim = 'ui_baolei';
                vo.offsetY = 60;
                buildEffectTile.refresh();
            }
        })
        let keys = this._groundStore.getKeys();
        for (let i = 0; i < 300; ++i) {
            this._addTestLine(i, keys.getRandom(), keys.getRandom());
        }
    }

    public impl(): void {
        super.impl();
    }

    public recover(): void {
        super.recover();

        this._homeEffectStore.foreach((index, tile) => {
            tile.destroy();
            PoolMgr.Ins.recover(tile);
        });
        this._homeEffectStore.clear();

        this._buildEffectStore.foreach((index, tile) => {
            tile.destroy();
            PoolMgr.Ins.recover(tile);
        });
        this._buildEffectStore.clear();

        this._playerTargetEffectStore.foreach((index, tile) => {
            tile.destroy();
            PoolMgr.Ins.recover(tile);
        });
        this._playerTargetEffectStore.clear();

        this._buildInfoStore.foreach((index, tile) => {
            tile.destroy();
            PoolMgr.Ins.recover(tile);
        });
        this._buildInfoStore.clear();

        this._moveLineStore.clear();
        this._moveLineParent.destroyAllChildren();
        this._moveLinePool.length = 0;

        this._moveLineNode = null;

        this._playerCurIndex = -1;
        this._playerTargetIndex = -1;

        this._curSelectBuild = -1;
    }
}