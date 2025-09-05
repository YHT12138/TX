import { ConstLO } from "../../../config/ConstLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { SubView } from "../../../core/view/compoment/SubView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { resource } from "../../../extension/resources/ResourceManager";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EGuildPositionType_Guild_Enum, GuildWarStatus_Guild_Enum } from "../../../proxy/proto/GuildProto";
import { StatusInfo_GuildWar_S2C, ZhaoMingRoute_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildModule } from "../../guild/GuildModule";
import { GuildModuleEventType } from "../../guild/types/GuildModuleEventType";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarSelectRocketView } from "../GuildWarSelectRocketView";
import { GuildWarEventType } from "../types/GuildWarEventType";
import { GuildWarTowerPos, RouteMap2Name } from "../types/GuildWarType";
import { GuildWarSelectRocketViewVo } from "../vos/GuildWarSelectRocketViewVo";
import { IGuildWarMainSubView } from "./IGuildWarMainSubView";

@RefClass
export class GuildWarMainLightingSubView extends SubView implements IGuildWarMainSubView {
    // 显示节点位置
    private readonly LightingAboutNodePos = {
        1: cc.v2(-26, 272),
        2: cc.v2(90, 95),
        3: cc.v2(301, -37),
    }
    // 火箭按钮的位置
    private readonly LightingBtnPos = cc.v2(291, -307);

    private lighting_gp: cc.Node;
    private light_about_gp: cc.Node;
    private use_lighting_btn: CommonButtonComponent;
    private lighting_num_lb: cc.Label;

    private _module: GuildWarModule = GuildWarModule.Ins;
    // 当前阶段信息
    private _curPhaseInfo: StatusInfo_GuildWar_S2C = undefined;
    // 
    private _loadIdList: List<number> = new List<number>();
    // 节点缓存
    private _lightingAboutNodeStore: Dictionary<number, cc.Node> = new Dictionary<number, cc.Node>();
    // 预制
    private _lightingAboutPrefab: cc.Prefab;
    private _useLightingBtnPrefab: cc.Prefab;

    public init(root: cc.Node): void {
        super.init(root);

        this.lighting_gp = this.ResBase.getNode("lighting_gp");
        this.light_about_gp = this.lighting_gp.getChildByName("light_about_gp");

        let loadId = resource.ResourceManager.sInstance.load("guild_war/prefabs/comp/lighting_about", cc.Prefab, (err: Error | null, data: cc.Prefab | null) => {
            this._loadIdList.remove(loadId);
            if (err) {
                this.logWarning("加载预制失败 lighting_about")
                return;
            }

            this._lightingAboutPrefab = data;
            resource.ResourceManager.sInstance.cacheAsset(this._lightingAboutPrefab);

            this._loadPrefabComplete(data);
        });
        this._loadIdList.add(loadId);

        loadId = resource.ResourceManager.sInstance.load("guild_war/prefabs/comp/use_lighting_btn", cc.Prefab, (err: Error | null, data: cc.Prefab | null) => {
            this._loadIdList.remove(loadId);
            if (err) {
                this.logWarning("加载预制失败 use_lighting_btn")
                return;
            }

            this._useLightingBtnPrefab = data;
            resource.ResourceManager.sInstance.cacheAsset(this._useLightingBtnPrefab);

            this._loadPrefabComplete(data);
        });
        this._loadIdList.add(loadId);
    }

    /**
     * 预制加载完成
     * @param prefab 
     */
    private _loadPrefabComplete(prefab: cc.Prefab) {
        if (this._lightingAboutNodeStore.length == 0 && prefab.name == "lighting_about") {
            for (let routeIndex in RouteMap2Name) {
                let lightingAboutNode = cc.instantiate(prefab);
                this.light_about_gp.addChild(lightingAboutNode);
                let pos = this.LightingAboutNodePos[routeIndex];
                lightingAboutNode.x = pos.x;
                lightingAboutNode.y = pos.y;
                this._lightingAboutNodeStore.add(+routeIndex, lightingAboutNode);
            }
        }

        if (this.use_lighting_btn == null && prefab.name == "use_lighting_btn") {
            let btn: cc.Node = cc.instantiate(this._useLightingBtnPrefab);
            this.lighting_gp.addChild(btn);
            btn.x = this.LightingBtnPos.x;
            btn.y = this.LightingBtnPos.y;
            btn.active = false;
            this.use_lighting_btn = btn.getComponent(CommonButtonComponent);
            this.use_lighting_btn.addListener(BtnEventType.OnTouchEnd, this._onUseLightingBtnTouchEndHandler, this);
            this.lighting_num_lb = btn.getChildByName("lighting_num_lb").getComponent(cc.Label);
        }

        if (this._lightingAboutNodeStore.length > 0 && this.use_lighting_btn) {
            this._updateLighting();
        }
    }


    public initRunData(args: any[]): void {
        super.initRunData(args);

        this._curPhaseInfo = this._module.getCurPhaseInfo();
    }

    protected addEvents(): void {
        super.addEvents();

        GuildWarModule.Ins.addListener(GuildWarEventType.GuildWarStatusUpdate, this._onGuildWarStatusUpdateHandler, this);
        GuildWarModule.Ins.addListener(GuildWarEventType.ZmInfoUpdate, this._onZmInfoUpdateHandler, this);
        GuildModule.Ins.addListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._onGuildPlayerGuildUpdateHandler, this);

        if (this.use_lighting_btn) {
            this.use_lighting_btn.addListener(BtnEventType.OnTouchEnd, this._onUseLightingBtnTouchEndHandler, this);
        }
    }

    protected removeEvents(): void {
        super.removeEvents();

        GuildWarModule.Ins.removeListener(GuildWarEventType.GuildWarStatusUpdate, this._onGuildWarStatusUpdateHandler, this);
        GuildWarModule.Ins.removeListener(GuildWarEventType.ZmInfoUpdate, this._onZmInfoUpdateHandler, this);
        GuildModule.Ins.removeListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._onGuildPlayerGuildUpdateHandler, this);

        if (this.use_lighting_btn) {
            this.use_lighting_btn.removeListener(BtnEventType.OnTouchEnd, this._onUseLightingBtnTouchEndHandler, this);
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

        this._updateLighting();
    }

    /**
     * 照明火箭数据更新
     */
    private _onZmInfoUpdateHandler() {
        this._updateLighting();
    }

    /**
     * 职级啥的数据更新
     */
    private _onGuildPlayerGuildUpdateHandler() {
        this._updateLighting();
    }


    /**
    * 使用照明灯
    */
    private _onUseLightingBtnTouchEndHandler() {
        if (this._curPhaseInfo.status != GuildWarStatus_Guild_Enum.Adjust) {
            return;
        }

        let towerPos = new List<cc.Vec3>();
        for (let index in RouteMap2Name) {
            let routeIndex = +index;
            let towerPosArr: cc.Vec2[] = GuildWarTowerPos[routeIndex];

            let tower_layer = this.root.getChildByName("tower_layer");
            let towerWorldPos = tower_layer.convertToWorldSpaceAR(towerPosArr[1]);
            towerPos.add(cc.v3(towerWorldPos));
        }

        let vo = new GuildWarSelectRocketViewVo();
        vo.towerPos = towerPos;
        UIMgr.Ins.open(GuildWarSelectRocketView, UILayerType.View, vo);
    }

    public updateView(...args: any): void {
        super.updateView(args);
    }

    /**
     * 游戏主循环
     */
    mainLoop(): void { }

    private _updateLighting() {
        if (this._lightingAboutNodeStore.length == 0) {
            return;
        }

        this.use_lighting_btn.node.active = false;
        this._lightingAboutNodeStore.foreach((routeIndex: number, lightingAboutNode: cc.Node) => {
            lightingAboutNode.opacity = 0;
        })

        if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Adjust) {
            if (this._module.zmInfo?.routeInfo?.length > 0) {
                this._module.zmInfo.routeInfo.forEach((info: ZhaoMingRoute_GuildWar_S2C) => {
                    let lightingAboutNode = this._lightingAboutNodeStore.getValue(info.index);
                    lightingAboutNode.opacity = 255;

                    let aboutNumLb = lightingAboutNode.getChildByName(`about_num_lb`).getComponent(GameLabel);
                    aboutNumLb.string = i18n`大约${this._module.getAboutNum(info.num)}人`;
                });
            } else {
                if (GuildModule.Ins.playerGuild?.position > EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter) {
                    this.use_lighting_btn.node.active = true;
                    let GuildWarRocketTime = Number(ConstLO.get("GuildWarRocketTime").constValue);
                    this.lighting_num_lb.string = `(${GuildWarRocketTime - (this._module.zmInfo?.zmCount ?? 0)}/${GuildWarRocketTime})`;
                }

                for (let routeIndex in RouteMap2Name) {
                    let lightingAboutNode = this._lightingAboutNodeStore.getValue(+routeIndex);
                    lightingAboutNode.opacity = 0;
                }
            }
        } else {
            if (UIMgr.Ins.isOpenAndShowed(GuildWarSelectRocketView)) {
                UIMgr.Ins.close(GuildWarSelectRocketView, true);
            }

            for (let routeIndex in RouteMap2Name) {
                let lightingAboutNode = this._lightingAboutNodeStore.getValue(+routeIndex);
                lightingAboutNode.opacity = 0;
            }
        }
    }

    public dispose(): void {
        while (this._loadIdList.length > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._loadIdList.pop());
        }

        if (this._lightingAboutPrefab) {
            resource.ResourceManager.sInstance.uncacheAsset(this._lightingAboutPrefab);
            this._lightingAboutPrefab = undefined;
        }

        if (this._useLightingBtnPrefab) {
            resource.ResourceManager.sInstance.uncacheAsset(this._useLightingBtnPrefab);
            this._useLightingBtnPrefab = undefined;
        }

        super.dispose();
    }

}