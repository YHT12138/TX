/*
 * @Author: yg
 * @Date: 2023/05/28
 * @Description: gvg地图建筑信息瓦片
 */

import { ListView } from "../../../../component/ui/list/ListView";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { SortType } from "../../../../extension/basecore/SortType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { ResBase } from "../../../../extension/view/compoment/ResBase";
import { GuildFortressBattleMgr } from "../../battle/GuildFortressBattleMgr";
import { GuildFortressBattleBuildShowState, GuildFortressBattlePlayerState } from "../../battle/types/GuildFortressBattleEnum";
import { GuildFortressBattleBuildInfoVo } from "../../battle/vos/GuildFortressBattleBuildInfoVo";
import { GuildFortressPlayerItem, IGuildFortressPlayerItemData } from "../../items/GuildFortressPlayerItem";
import { GuildFortressMapBuildTileVo } from "../vos/GuildFortressMapBuildTileVo";
import { GuildFortressMapBuildTile } from "./GuildFortressMapBuildTile";

@RefClass
export class GuildFortressMapBuildInfoTile extends GuildFortressMapBuildTile {
    /**额外信息根节点 */
    private _extNode: cc.Node;

    /**建筑hp进度条 */
    private _buildHpBar: cc.ProgressBar;
    /**建筑hp文本 */
    private _buildHpTxt: GameLabel;
    /**建筑名字 */
    private _buildName: GameLabel;
    /**建筑状态 */
    private _buildState: GameLabel;
    /**当前建筑玩家列表 */
    private _playerList: ListView;
    /**建筑内玩家超过最大数量 */
    private _playerMoreThan3: GameLabel;
    /**大本营标记 */
    private _guildHomeGp?: cc.Node;

    protected onBeforeAddParent(): void {
        super.onBeforeAddParent();
        if (!this._extNode) {
            let brush = this._brushVo;
            if (brush?.extNode) {
                this._extNode = this._map.instantiateNode(brush.extNode);
                this._root.addChild(this._extNode);

                this._buildHpBar = ResBase.getNode(this._extNode, 'buildHpBar').getComponent(cc.ProgressBar);
                this._buildHpTxt = ResBase.getNode(this._extNode, 'hpTxt').getComponent(GameLabel);
                this._buildName = ResBase.getNode(this._extNode, 'buildName').getComponent(GameLabel);
                this._buildState = ResBase.getNode(this._extNode, 'buildState').getComponent(GameLabel);
                this._playerList = ResBase.getNode(this._extNode, 'playerList')?.getComponent(ListView);
                if (this._playerList) {
                    this._playerList.setItemComponent(GuildFortressPlayerItem);
                    let itemComp = this._playerList.item.getComponent(GuildFortressPlayerItem);
                    itemComp.blockTouch = true;
                    itemComp.showContinueKillState = true;
                }
                this._playerMoreThan3 = ResBase.getNode(this._extNode, 'playerMoreThan3')?.getComponent(GameLabel);
                this._guildHomeGp = ResBase.getNode(this._extNode, 'guildHomeGp');
            }
        }
    }

    /**更新瓦片数据 */
    public updateTileVo(vo: GuildFortressMapBuildTileVo): void {
        this._tileVo = vo;
        // 这里只更新位置即可，不需要显示图片
        this._updatePosition();
    }

    /**检查是否点击到 */
    public isTouchIn(screenPos: cc.Vec2): boolean {
        let brushVo = this._brushVo;
        if (brushVo) {
            let localPos = this._root.convertToNodeSpaceAR(screenPos);
            return brushVo.touchRect.contains(localPos);
        }
        return false;
    }

    /**更新显示内容 */
    public updateInfo(buildVo: GuildFortressBattleBuildInfoVo): void {
        if (!buildVo || !this._extNode) return;

        let curLife = buildVo.curLife;
        let maxLife = buildVo.maxLife;
        this._buildHpBar.progress = curLife / maxLife;
        this._buildHpTxt.string = `${curLife}/${maxLife}`;

        this._buildName.string = buildVo.name;
        if (buildVo.guildId) {
            let guildInfo = GuildFortressBattleMgr.Ins.getGuildInfo(buildVo.guildId);
            if (guildInfo) {
                this._buildState.string = `【${guildInfo.serverId}服】${guildInfo.name}`;
            } else {
                this._buildState.string = '错误信息';
            }
        } else {
            this._buildState.string = '未占领';
        }

        if (this._guildHomeGp) {
            this._guildHomeGp.active = buildVo.originGuildId && buildVo.guildId == buildVo.originGuildId;
        }

        if (this._playerList) {
            let listData: IGuildFortressPlayerItemData[] = [];
            let showMoreThan3 = false;
            if (buildVo.curState != GuildFortressBattleBuildShowState.Protect) {
                let players = GuildFortressBattleMgr.Ins.getBuildShowPlayers(buildVo.buildId);
                players.SortBy(SortType.Lower, 'fightCap');
                let maxShowPlayerNum = 3;
                for (let i = 0; i < players.length; ++i) {
                    let player = players.get(i);
                    if (player.curState != GuildFortressBattlePlayerState.Move) {
                        if (listData.length >= maxShowPlayerNum) {
                            showMoreThan3 = true;
                            break;
                        } else {
                            listData.push({ playerId: player.playerId });
                        }
                    }
                }
            }
            this._playerList.dataProvider = listData;
            this._playerMoreThan3.node.active = showMoreThan3;

            let brush = this._brushVo;
            let playGpY = brush.top + 80;
            if (this._guildHomeGp?.active) {
                playGpY += 60;
            }
            this._playerList.node.parent.y = playGpY;
        }
    }

    public impl(): void {
        super.impl();
    }

    public recover(): void {
        super.recover();
    }

    public destroy(): void {
        super.destroy();
        
        if (this._extNode) {
            this._extNode.removeFromParent();
            this._extNode.destroy();
            this._extNode = null;
            this._buildHpBar = null;
            this._buildHpTxt = null;
            this._buildName = null;
            this._buildState = null;
            this._playerList = null;
            this._playerMoreThan3 = null;
            this._guildHomeGp = null;
        }
    }
}