import { TimerManager } from "../../../core/manager/TimerManager";
import { SubView } from "../../../core/view/compoment/SubView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { resource } from "../../../extension/resources/ResourceManager";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { RouteInfo_GuildWar_S2C, StatusInfo_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";
import { GuildModule } from "../../guild/GuildModule";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarBattleStatus, RouteMap2Name } from "../types/GuildWarType";
import { IGuildWarMainSubView } from "./IGuildWarMainSubView";

@RefClass
export class GuildWarMainFightingInfoSubView extends SubView implements IGuildWarMainSubView {
    // 战斗图标显示时间
    private readonly BattleShowTime = 5;
    // 人头积分
    private readonly PowerCount = 3;
    // 信息节点位置
    private readonly FightingInfoNodePos = {
        1: cc.v2(-217, 396),
        2: cc.v2(-58, 123),
        3: cc.v2(220, -134),
    }

    private fighting_info_gp: cc.Node;

    private _module: GuildWarModule = GuildWarModule.Ins;
    // 当前阶段信息
    private _curPhaseInfo: StatusInfo_GuildWar_S2C = undefined;
    // 
    private _loadIdList: List<number> = new List<number>();
    // 节点缓存
    private _fightingInfoNodeStore: Dictionary<number, cc.Node> = new Dictionary<number, cc.Node>();
    // 预制
    private _fightingInfoPrefab: cc.Prefab;

    public init(root: cc.Node): void {
        super.init(root);

        this.fighting_info_gp = this.ResBase.getNode("fighting_info_gp");

        let loadId = resource.ResourceManager.sInstance.load("guild_war/prefabs/comp/fighting_score_info", cc.Prefab, (err: Error | null, data: cc.Prefab | null) => {
            this._loadIdList.remove(loadId);
            if (err) {
                this.logWarning("加载预制失败")
                return;
            }

            this._fightingInfoPrefab = data;
            resource.ResourceManager.sInstance.cacheAsset(this._fightingInfoPrefab);

            this._loadPrefabComplete(data);
        });
        this._loadIdList.add(loadId);
    }

    /**
     * 预制加载完成
     * @param prefab 
     */
    private _loadPrefabComplete(prefab: cc.Prefab) {
        for (let routeIndex in RouteMap2Name) {
            let figthingInfoNode = cc.instantiate(prefab);
            this.fighting_info_gp.addChild(figthingInfoNode);
            let pos = this.FightingInfoNodePos[routeIndex];
            figthingInfoNode.x = pos.x;
            figthingInfoNode.y = pos.y;
            this._fightingInfoNodeStore.add(+routeIndex, figthingInfoNode);
            this._initFightingInfo(+routeIndex, false);
        }
    }

    public initRunData(args: any[]): void {
        super.initRunData(args);

        this._curPhaseInfo = this._module.getCurPhaseInfo();
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(...args: any): void {
        super.updateView(args);
    }


    /**
     * 游戏主循环
     */
    mainLoop(): void {
        if (this._fightingInfoNodeStore.length == 0) {
            return;
        }

        // 顶部比分
        for (let index in RouteMap2Name) {
            let routeIndex = +index;

            // 该路线当前状态
            let routeStatus = GuildWarModule.Ins.getRouteStatueByRouteIndex(routeIndex);

            if (routeStatus == GuildWarBattleStatus.Fighting) {
                this._initFightingInfo(+routeIndex, true);

                let curServerTime = TimerManager.Ins.getServerTime();

                let myRouteStore = new Dictionary<number, RouteInfo_GuildWar_S2C>();
                let enemyRouteStore = new Dictionary<number, RouteInfo_GuildWar_S2C>();
                this._module.self.routes.forEach((routeInfo: RouteInfo_GuildWar_S2C) => {
                    myRouteStore.add(routeInfo.index, routeInfo);
                });
                this._module.opponent.routes.forEach((routeInfo: RouteInfo_GuildWar_S2C) => {
                    enemyRouteStore.add(routeInfo.index, routeInfo);
                });

                let myPower = (myRouteStore.getValue(routeIndex).entities?.length || 0) * this.PowerCount;
                let enemyPower = (enemyRouteStore.getValue(routeIndex).entities?.length || 0) * this.PowerCount;

                let count_l = this.PowerCount;
                let count_r = this.PowerCount;
                let routeInfo = this._module.getRouteBattleRecordByRouteIndex(routeIndex);
                for (let i = 0, len = routeInfo.records?.length || 0; i < len; i++) {
                    let recordInfo = routeInfo.records.get(i);
                    if (recordInfo.battleDt < curServerTime) {
                        if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultDraw) {
                            myPower--;
                            count_l--;

                            enemyPower--;
                            count_r--;
                        } else {
                            let isWin = false;
                            if (GuildModule.Ins.getMemberByPlayerId(recordInfo.challenger)) {
                                if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                                    // 我赢了
                                    isWin = true;
                                } else {
                                    // 我输了
                                    isWin = false;
                                }
                            } else {
                                if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                                    // 我输了
                                    isWin = false;
                                } else {
                                    // 我赢了
                                    isWin = true;
                                }
                            }

                            if (isWin) {
                                myPower--;
                                count_l--;

                                enemyPower -= count_r;
                                count_r = this.PowerCount;
                            } else {
                                myPower -= count_l;
                                count_l = this.PowerCount;

                                enemyPower--;
                                count_r--;
                            }
                        }
                    }

                    if (recordInfo.battleDt + this.BattleShowTime >= curServerTime) {
                        let myBaseInfo = null;
                        let enemyBaseInfo = null;
                        if (GuildModule.Ins.getMemberByPlayerId(recordInfo.challenger)) {
                            myBaseInfo = this._module.getBaseInfo(recordInfo.challenger);
                            enemyBaseInfo = this._module.getBaseInfo(recordInfo.beChallenger);
                        } else {
                            myBaseInfo = this._module.getBaseInfo(recordInfo.beChallenger);
                            enemyBaseInfo = this._module.getBaseInfo(recordInfo.challenger);
                        }

                        if (curServerTime >= recordInfo.battleDt) {
                            let result = -1;
                            let res = "";
                            if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultDraw) {
                                result = EBattleResult_Battle_Enum.EBattleResultDraw;
                                res = "guild_war/ui/ui_atlas/gj_img_ping";
                            } else if (GuildModule.Ins.getMemberByPlayerId(recordInfo.challenger)) {
                                if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                                    result = EBattleResult_Battle_Enum.EBattleResultWin;
                                    res = "guild_war/ui/ui_atlas/gj_img_shengli";
                                } else {
                                    result = EBattleResult_Battle_Enum.EBattleResultLose;
                                    res = "guild_war/ui/ui_atlas/gj_img_shibai";
                                }
                            } else {
                                if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                                    result = EBattleResult_Battle_Enum.EBattleResultLose;
                                    res = "guild_war/ui/ui_atlas/gj_img_shibai";
                                } else {
                                    result = EBattleResult_Battle_Enum.EBattleResultWin;
                                    res = "guild_war/ui/ui_atlas/gj_img_shengli";
                                }
                            }

                            this._updatePlayerHead(routeInfo.index, myBaseInfo, enemyBaseInfo, result);
                            this._updateFightingRes(routeIndex, true, res);
                        } else {
                            this._updatePlayerHead(routeInfo.index, myBaseInfo, enemyBaseInfo, -1);
                            this._updateFightingRes(routeIndex, false);
                        }

                        break;
                    }
                }

                this._updateScore(routeInfo.index, myPower + "", enemyPower + "");
            } else {
                this._initFightingInfo(+routeIndex, false);
            }
        }

    }

    /**
     * 初始化
     * @param routeIndex 
     * @param isShow 
     */
    private _initFightingInfo(routeIndex: number, isShow: boolean = false) {
        let fightingInfoNode = this._fightingInfoNodeStore.getValue(routeIndex);
        fightingInfoNode.opacity = isShow ? 255 : 0;
    }

    /**
     * 更新头像
     * @param routeIndex 
     * @param infoL 
     * @param infoR 
     * @param result 
     */
    private _updatePlayerHead(routeIndex: number, infoL: BaseInfo_GameDef_S2C, infoR: BaseInfo_GameDef_S2C, result: number = EBattleResult_Battle_Enum.EBattleResultDraw) {
        let fightingInfoNode = this._fightingInfoNodeStore.getValue(routeIndex);
        let player_l: cc.Node = fightingInfoNode.getChildByName("player_l");
        if (infoL) {
            player_l.active = true;
            player_l.getChildByName("playerHead").getComponent(PlayerHeadDataComponent).data = { baseInfo: infoL };
            player_l.getChildByName("res_icon").active = result == EBattleResult_Battle_Enum.EBattleResultWin;
        } else {
            player_l.active = false;
            player_l.getChildByName("res_icon").active = false;
        }

        let player_r: cc.Node = fightingInfoNode.getChildByName("player_r");
        if (infoR) {
            player_r.active = true;
            player_r.getChildByName("playerHead").getComponent(PlayerHeadDataComponent).data = { baseInfo: infoR };
            player_r.getChildByName("res_icon").active = result == EBattleResult_Battle_Enum.EBattleResultLose;
        } else {
            player_r.active = false;
            player_r.getChildByName("res_icon").active = false;
        }
    }

    /**
     * 更新分数
     * @param routeIndex 
     * @param scoreL 
     * @param scoreR 
     */
    private _updateScore(routeIndex: number, scoreL: string, scoreR: string) {
        let fightingInfoNode = this._fightingInfoNodeStore.getValue(routeIndex);

        let score_l: cc.Label = fightingInfoNode.getChildByName("score_l").getComponent(cc.Label);
        score_l.string = scoreL;

        let score_r: cc.Label = fightingInfoNode.getChildByName("score_r").getComponent(cc.Label);
        score_r.string = scoreR;
    }

    /**
     * 更新战斗结果图
     * @param routeIndex 
     * @param isShow 
     */
    private _updateFightingRes(routeIndex: number, isShow: boolean, res: string = "") {
        let fightingInfoNode = this._fightingInfoNodeStore.getValue(routeIndex);
        let fighting_res = fightingInfoNode.getChildByName("fighting_res");
        fighting_res.getComponent(GameSprite).source = res;
        fighting_res.opacity = isShow ? 255 : 0;
    }

    public dispose(): void {
        while (this._loadIdList.length > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._loadIdList.pop());
        }

        if (this._fightingInfoPrefab) {
            resource.ResourceManager.sInstance.uncacheAsset(this._fightingInfoPrefab);
            this._fightingInfoPrefab = undefined;
        }

        super.dispose();
    }

}