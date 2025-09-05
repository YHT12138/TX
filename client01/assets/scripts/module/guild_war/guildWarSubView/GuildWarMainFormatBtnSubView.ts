import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { SubView } from "../../../core/view/compoment/SubView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { resource } from "../../../extension/resources/ResourceManager";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { GuildWarStatus_Guild_Enum } from "../../../proxy/proto/GuildProto";
import { RouteInfo_GuildWar_S2C, StatusInfo_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";
import { PlayerModule } from "../../player/PlayerModule";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarRouteInfoView } from "../GuildWarRouteInfoView";
import { GuildWarEventType } from "../types/GuildWarEventType";
import { RouteMap2Name } from "../types/GuildWarType";
import { GuildWarRouteInfoViewVo } from "../vos/GuildWarRouteInfoViewVo";
import { IGuildWarMainSubView } from "./IGuildWarMainSubView";

@RefClass
export class GuildWarMainFormatBtnSubView extends SubView implements IGuildWarMainSubView {
    // 按钮节点位置
    private readonly FormatBtnNodePos = {
        1: cc.v2(-301, 6),
        2: cc.v2(-123, -142),
        3: cc.v2(105, -323),
    }

    private format_btn_gp: cc.Node;

    private _module: GuildWarModule = GuildWarModule.Ins;
    // 当前阶段信息
    private _curPhaseInfo: StatusInfo_GuildWar_S2C = undefined;
    // 
    private _loadIdList: List<number> = new List<number>();
    // 节点缓存
    private _formatBtnNodeStore: Dictionary<number, cc.Node> = new Dictionary<number, cc.Node>();
    // 预制
    private _formatBtnPrefab: cc.Prefab;

    public init(root: cc.Node): void {
        super.init(root);

        this.format_btn_gp = this.ResBase.getNode("format_btn_gp");

        let loadId = resource.ResourceManager.sInstance.load("guild_war/prefabs/comp/format_btn", cc.Prefab, (err: Error | null, data: cc.Prefab | null) => {
            this._loadIdList.remove(loadId);
            if (err) {
                this.logWarning("加载预制失败")
                return;
            }

            this._formatBtnPrefab = data;
            resource.ResourceManager.sInstance.cacheAsset(this._formatBtnPrefab);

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
            let formatBtnNode = cc.instantiate(prefab);
            this.format_btn_gp.addChild(formatBtnNode);
            let pos = this.FormatBtnNodePos[routeIndex];
            formatBtnNode.x = pos.x;
            formatBtnNode.y = pos.y;
            this._formatBtnNodeStore.add(+routeIndex, formatBtnNode);

            // 只能在加载完成后注册监听事件(监听事件不会重复注册)
            formatBtnNode.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._onFormatBtnClickHandler, this);
        }

        this._updateFormatBtn();
        this._updateRouteMemberNum();
    }

    public initRunData(args: any[]): void {
        super.initRunData(args);

        this._curPhaseInfo = this._module.getCurPhaseInfo();
    }

    protected addEvents(): void {
        super.addEvents();

        GuildWarModule.Ins.addListener(GuildWarEventType.GuildWarStatusUpdate, this._onGuildWarStatusUpdateHandler, this);
        GuildWarModule.Ins.addListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);
        // 监听事件不会重复注册
        for (let index in RouteMap2Name) {
            let routeIndex = +index;
            let formatBtnNode = this._formatBtnNodeStore.getValue(routeIndex);
            if (formatBtnNode) {
                formatBtnNode.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._onFormatBtnClickHandler, this);
            }
        }
    }

    protected removeEvents(): void {
        super.removeEvents();

        GuildWarModule.Ins.removeListener(GuildWarEventType.GuildWarStatusUpdate, this._onGuildWarStatusUpdateHandler, this);
        GuildWarModule.Ins.removeListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);
        for (let index in RouteMap2Name) {
            let routeIndex = +index;
            let formatBtnNode = this._formatBtnNodeStore.getValue(routeIndex);
            if (formatBtnNode) {
                formatBtnNode.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this._onFormatBtnClickHandler, this);
            }
        }
    }

    /**
     * 跨阶段
     * @param target 
     * @param args 
     */
    private _onGuildWarStatusUpdateHandler(target: GuildWarModule, args: [GuildWarStatus_Guild_Enum, GuildWarStatus_Guild_Enum]) {
        let oldStatus = args[0];
        let newStatus = args[1];

        this._curPhaseInfo = this._module.getCurPhaseInfo();

        this._updateFormatBtn();
    }

    private _onSelfGuildInfoUpdateHandler() {
        this._updateRouteMemberNum();
    }

    private _onFormatBtnClickHandler(target: GameButton, args: [cc.Event.EventTouch]) {
        let routeIndex = -1;

        for (let i = 1, len = this._formatBtnNodeStore.length; i <= len; i++) {
            let formatBtnNode = this._formatBtnNodeStore.getValue(i);
            if (target.node == formatBtnNode) {
                routeIndex = i;
                break;
            }
        }

        if (routeIndex == -1) {
            return;
        }

        let routeInfo: RouteInfo_GuildWar_S2C = this._module.getMyRouteInfoByRouteIndex(routeIndex);

        if (!routeInfo) {
            PopMgr.Ins.show(i18n("暂无路线信息"));
            return;
        }

        let viewVo = new GuildWarRouteInfoViewVo();
        viewVo.routeInfo = routeInfo;
        UIMgr.Ins.open(GuildWarRouteInfoView, UILayerType.View, viewVo);
    }

    public updateView(...args: any): void {
        super.updateView(args);
    }

    /**
     * 游戏主循环
     */
    mainLoop(): void { }

    /**
     * 更新按钮
     * @returns 
     */
    private _updateFormatBtn() {
        if (this._formatBtnNodeStore.length == 0) {
            return;
        }

        // 编辑路线队伍按钮
        for (let index in RouteMap2Name) {
            let routeIndex = +index;
            let formatBtnNode = this._formatBtnNodeStore.getValue(routeIndex);
            formatBtnNode.active = this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Adjust;
        }

        if (this._curPhaseInfo.status != GuildWarStatus_Guild_Enum.Adjust && UIMgr.Ins.isOpenAndShowed(GuildWarRouteInfoView)) {
            UIMgr.Ins.close(GuildWarRouteInfoView);
        }
    }

    /**
     * 更新路线人数显示
     */
    private _updateRouteMemberNum() {
        if (this._formatBtnNodeStore.length == 0) {
            return;
        }

        // 自己所处哪一路
        let myRouteIndex = 0;

        for (let index in RouteMap2Name) {
            let routeIndex = +index;
            let formatBtnNode = this._formatBtnNodeStore.getValue(routeIndex);
            let num_lb: cc.Label = formatBtnNode.getChildByName("num_node").getChildByName("num_lb").getComponent(cc.Label);
            let my_icon: cc.Node = formatBtnNode.getChildByName("my_icon");
            my_icon.opacity = 0;

            let routeInfo: RouteInfo_GuildWar_S2C = this._module.getMyRouteInfoByRouteIndex(routeIndex);

            if (routeInfo) {
                num_lb.string = `${routeInfo.entities?.length || 0}` + i18n("人");

                // 找到自己在哪一路
                if (myRouteIndex == 0) {
                    for (let k = 0, len = routeInfo.entities?.length; k < len; k++) {
                        let entityInfo = routeInfo.entities.get(k);
                        if (entityInfo.baseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
                            myRouteIndex = routeIndex;
                            break;
                        }
                    }
                }
            } else {
                num_lb.string = i18n("0人");
            }
        }

        if (myRouteIndex != 0) {
            let formatBtnNode = this._formatBtnNodeStore.getValue(myRouteIndex);
            let my_icon: cc.Node = formatBtnNode.getChildByName("my_icon");
            my_icon.opacity = 255;
        }
    }

    public dispose(): void {
        while (this._loadIdList.length > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._loadIdList.pop());
        }

        if (this._formatBtnPrefab) {
            resource.ResourceManager.sInstance.uncacheAsset(this._formatBtnPrefab);
            this._formatBtnPrefab = undefined;
        }

        super.dispose();
    }

}