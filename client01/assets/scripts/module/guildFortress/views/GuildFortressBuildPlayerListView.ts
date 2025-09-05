/*
 * @Author: yg
 * @Date: 2023/05/27
 * @Description: 堡垒战建筑队列信息界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressBattlePlayerState } from "../battle/types/GuildFortressBattleEnum";
import { GuildFortressBattleEvent } from "../battle/types/GuildFortressBattleEvent";
import { GuildFortressBuildPlayerListViewFightItem, IGuildFortressBuildPlayerListViewFightItemData } from "../items/GuildFortressBuildPlayerListViewFightItem";
import { GuildFortressBuildPlayerListViewPlayerItem, GuildFortressBuildPlayerListViewPlayerItemType, IGuildFortressBuildPlayerListViewPlayerItemData } from "../items/GuildFortressBuildPlayerListViewPlayerItem";

export enum GuildFortressBuildPlayerListSubView {
    /**我方队列 */
    Teammate,
    /**敌方队列 */
    Enemy,
    /**战斗队列 */
    Fight,
}

export interface IGuildFortressBuildPlayerListViewData {
    viewType: GuildFortressBuildPlayerListSubView;
    buildId: number;
}

@RefClass
export class GuildFortressBuildPlayerListView extends BasePanel {
    private _bannerImg: GameSprite;
    private _buildName: GameLabel;
    private _playerScrollListView: cc.Node;
    private _playerList: ScrollerListComponent<IGuildFortressBuildPlayerListViewPlayerItemData>;
    private _attackTips: GameLabel;
    private _tabBar: TabBarComponent;
    private _closeBtn: CommonButtonComponent;
    private _fightScrollListView: cc.Node;
    private _fightList: ScrollerListComponent<IGuildFortressBuildPlayerListViewFightItemData>;

    private _curViewType: GuildFortressBuildPlayerListSubView;

    private _param: IGuildFortressBuildPlayerListViewData;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressBuildPlayerListView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._bannerImg = this.ResBase.getComponent("bannerImg", GameSprite);
        this._buildName = this.ResBase.getComponent("buildName", GameLabel);
        this._playerScrollListView = this.ResBase.getNode("playerScrollListView");
        this._playerList = this.ResBase.getComponent("playerList", ScrollerListComponent);
        this._playerList.setItemComponent(GuildFortressBuildPlayerListViewPlayerItem);
        this._attackTips = this.ResBase.getComponent("attackTips", GameLabel);
        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._onTabbarSelect.bind(this);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._fightScrollListView = this.ResBase.getNode("fightScrollListView");
        this._fightList = this.ResBase.getComponent("fightList", ScrollerListComponent);
        this._fightList.setItemComponent(GuildFortressBuildPlayerListViewFightItem);

        this._initTabbar();
    }

    private _initTabbar(): void {
		let icon = ResPathUtils.getCommonTexturePath("common/common_img_weixuan");
        let iconSelect = ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong");
		let listDatas: ITabBarItemData[] = [
			{ index: GuildFortressBuildPlayerListSubView.Teammate, text: '我\n方\n队\n列', icon: icon, iconSelect: iconSelect },
			{ index: GuildFortressBuildPlayerListSubView.Enemy, text: '敌\n方\n队\n列', icon: icon, iconSelect: iconSelect },
			{ index: GuildFortressBuildPlayerListSubView.Fight, text: '战\n斗\n队\n列', icon: icon, iconSelect: iconSelect },
		];
		this._tabBar.setData(listDatas);
	}

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.PlayerInfoUpdate, this._onPlayerStateUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.PlayerInfoUpdate, this._onPlayerStateUpdate, this);
    }

    public updateView(arg?: IGuildFortressBuildPlayerListViewData): void {
        super.updateView(arg);
        this._param = arg;
        if (!this._param) return;

        let defaultType = GuildFortressBuildPlayerListSubView.Teammate;
		this._tabBar.setIndex(arg.viewType ?? defaultType);
        this._updateBuildName();
        this._updateTips();
    }

    private _updateBuildName(): void {
        let targetBuildId = this._param?.buildId;
        if (!targetBuildId) return;

        let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(targetBuildId);
        if (buildInfo) {
            this._buildName.string = buildInfo.name;
        }
    }

    private _updateTips(): void {
        let targetBuildId = this._param?.buildId;
        if (!targetBuildId) return;

        let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(targetBuildId);
        if (buildInfo) {
            this._attackTips.string = `和玩家交战消耗${GuildFortressModule.Ins.attackPlayerCostPower}点精力值，攻打守卫消耗${buildInfo.costPower}点精力值`;
        }
    }

    private _updateTeammate(): void {
        this._bannerImg.source = 'guildFortress/ui/blz_img_banner1';
        let targetBuildId = this._param?.buildId;
        if (!targetBuildId) return;

        this._playerScrollListView.active = true;
        let listData: IGuildFortressBuildPlayerListViewPlayerItemData[] = [];
        let allPlayers = GuildFortressBattleMgr.Ins.getBuildShowPlayers(targetBuildId);
        let myGuildInfo = GuildFortressBattleMgr.Ins.myGuildInfo;
        allPlayers.forEach((info) => {
            if (info.curState != GuildFortressBattlePlayerState.Fight) {
                if (info.guildId == myGuildInfo?.id) {
                    listData.push({ playerId: info.playerId, type: GuildFortressBuildPlayerListViewPlayerItemType.Teammate });
                }
            }
        })
        listData.sort((a, b) => {
            let fightA = GuildFortressBattleMgr.Ins.getPlayerInfo(a.playerId)?.fightCap ?? 0;
            let fightB = GuildFortressBattleMgr.Ins.getPlayerInfo(b.playerId)?.fightCap ?? 0;
            return fightB - fightA;
        })
        this._playerList.replaceAll(listData);
    }

    private _updateEnemy(): void {
        this._bannerImg.source = 'guildFortress/ui/blz_img_banner2';
        let targetBuildId = this._param?.buildId;
        if (!targetBuildId) return;

        this._playerScrollListView.active = true;
        let listData: IGuildFortressBuildPlayerListViewPlayerItemData[] = [];
        let allPlayers = GuildFortressBattleMgr.Ins.getBuildShowPlayers(targetBuildId);
        let myGuildInfo = GuildFortressBattleMgr.Ins.myGuildInfo;
        allPlayers.forEach((info) => {
            if (info.curState != GuildFortressBattlePlayerState.Fight) {
                if (info.guildId != myGuildInfo?.id) {
                    listData.push({ playerId: info.playerId, type: GuildFortressBuildPlayerListViewPlayerItemType.Enemy });
                }
            }
        })
        listData.sort((a, b) => {
            let fightA = GuildFortressBattleMgr.Ins.getPlayerInfo(a.playerId)?.fightCap ?? 0;
            let fightB = GuildFortressBattleMgr.Ins.getPlayerInfo(b.playerId)?.fightCap ?? 0;
            return fightB - fightA;
        })
        this._playerList.replaceAll(listData);
    }

    private _updateFight(): void {
        this._bannerImg.source = 'guildFortress/ui/blz_img_banner3';
        let targetBuildId = this._param?.buildId;
        if (!targetBuildId) return;

        let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(targetBuildId);
        this._fightScrollListView.active = true;
        let listData: IGuildFortressBuildPlayerListViewFightItemData[] = [];
        let allPlayers = GuildFortressBattleMgr.Ins.getBuildShowPlayers(targetBuildId);
        let map: { [id: number]: boolean } = {};
        allPlayers.forEach((info) => {
            if (info.curState == GuildFortressBattlePlayerState.Fight) {
                if (!map[info.playerId]) {
                    let fightInfo = GuildFortressBattleMgr.Ins.getFightInfo(info.playerId);
                    listData.push({ leftPlayerId: info.playerId, rigthPlayerId: fightInfo.targetId, rightBuildName: buildInfo.guardName });
                    map[info.playerId] = true;
                    map[fightInfo.targetId] = true;
                }
            }
        })
        this._fightList.replaceAll(listData);
    }

    private _onTabbarSelect(index: number, data?: ITabBarItemData): void {
        this._curViewType = data.index;

        this._onViewTypeChange();
    }

    private _onViewTypeChange(): void {
        this._playerScrollListView.active = false;
        this._fightScrollListView.active = false;
        switch (this._curViewType) {
            case GuildFortressBuildPlayerListSubView.Teammate:
                this._updateTeammate();
                break;
            case GuildFortressBuildPlayerListSubView.Enemy:
                this._updateEnemy();
                break;
            case GuildFortressBuildPlayerListSubView.Fight:
                this._updateFight();
                break;
        }
    }

    private _onPlayerStateUpdate(target: GuildFortressBattleMgr, args: number[]): void {
        this._onViewTypeChange();
    }
}