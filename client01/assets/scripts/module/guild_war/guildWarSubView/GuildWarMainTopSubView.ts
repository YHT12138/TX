import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { SubView } from "../../../core/view/compoment/SubView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { GuildWarStatus_Guild_Enum } from "../../../proxy/proto/GuildProto";
import { RouteBattleRecord_GuildWar_S2C, StatusInfo_GuildWar_S2C, WarBattleInfo_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";
import { GuildModule } from "../../guild/GuildModule";
import { GuildWarMemberView } from "../GuildWarMemberView";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarEventType } from "../types/GuildWarEventType";
import { GuildWarBattleStatus, GuildWarOverCache, RouteMap2Name } from "../types/GuildWarType";
import { GuildWarMemberViewVo } from "../vos/GuildWarMemberViewVo";
import { IGuildWarMainSubView } from "./IGuildWarMainSubView";

const ResMap = {
    gj_icon_jiangbei3: { name: "gj_icon_jiangbei3", path: "guild_war/ui/ui_atlas/gj_icon_jiangbei3" }, // 奖杯灰色
    gj_icon_jiangbei1: { name: "gj_icon_jiangbei3", path: "guild_war/ui/ui_atlas/gj_icon_jiangbei1" }, // 奖杯蓝色
    gj_icon_jiangbei2: { name: "gj_icon_jiangbei2", path: "guild_war/ui/ui_atlas/gj_icon_jiangbei2" }, // 奖杯红色
};


@RefClass
export class GuildWarMainTopSubView extends SubView implements IGuildWarMainSubView {


    private score_icon_l_01: GameSprite;
    private score_icon_l_02: GameSprite;
    private score_icon_l_03: GameSprite;
    private score_icon_r_01: GameSprite;
    private score_icon_r_02: GameSprite;
    private score_icon_r_03: GameSprite;
    private peace: cc.Node;
    private succ_img_eff: cc.Node;
    private score_icon_l_01_eff: cc.Node;
    private score_icon_l_02_eff: cc.Node;
    private score_icon_l_03_eff: cc.Node;
    private score_icon_r_01_eff: cc.Node;
    private score_icon_r_02_eff: cc.Node;
    private score_icon_r_03_eff: cc.Node;
    private cur_round_lb: cc.Label;
    private avatar_bg_l: GameSprite;
    private avatar_l: GameSprite;
    private avatar_bg_r: GameSprite;
    private avatar_r: GameSprite;
    private wenhao_img: cc.Node;
    private guila_nam_l: cc.Label;
    private guila_nam_r: cc.Label;
    private fightcap_l: cc.Label;
    private fightcap_r: cc.Label;
    private open_member_node_1: cc.Node;

    private _module: GuildWarModule = GuildWarModule.Ins;
    // 当前阶段信息
    private _curPhaseInfo: StatusInfo_GuildWar_S2C = undefined;
    // 胜利奖杯原位置
    private _originSuccImgEffPos: cc.Vec3 = undefined;

    public init(root: cc.Node): void {
        super.init(root);

        this.peace = this.ResBase.getNode("peace");
        this.succ_img_eff = this.ResBase.getNode("succ_img_eff");
        this.cur_round_lb = this.ResBase.getComponent("cur_round_lb", cc.Label);
        for (let routeIndex in RouteMap2Name) {
            this[`score_icon_l_0${routeIndex}`] = this.ResBase.getComponent(`score_icon_l_0${routeIndex}`, GameSprite);
            this[`score_icon_l_0${routeIndex}_eff`] = this.ResBase.getNode(`score_icon_l_0${routeIndex}_eff`);

            this[`score_icon_r_0${routeIndex}`] = this.ResBase.getComponent(`score_icon_r_0${routeIndex}`, GameSprite);
            this[`score_icon_r_0${routeIndex}_eff`] = this.ResBase.getNode(`score_icon_r_0${routeIndex}_eff`);
        }
        this.avatar_bg_l = this.ResBase.getComponent("avatar_bg_l", GameSprite);
        this.avatar_l = this.ResBase.getComponent("avatar_l", GameSprite);
        this.avatar_bg_r = this.ResBase.getComponent("avatar_bg_r", GameSprite);
        this.avatar_r = this.ResBase.getComponent("avatar_r", GameSprite);
        this.wenhao_img = this.ResBase.getNode("wenhao_img");
        this.guila_nam_l = this.ResBase.getComponent("guila_nam_l", cc.Label);
        this.guila_nam_r = this.ResBase.getComponent("guila_nam_r", cc.Label);
        this.fightcap_l = this.ResBase.getComponent("fightcap_l", cc.Label);
        this.fightcap_r = this.ResBase.getComponent("fightcap_r", cc.Label);
        this.open_member_node_1 = this.ResBase.getNode("open_member_node_1");

        this._originSuccImgEffPos = this.succ_img_eff.position;
    }


    public initRunData(args: any[]): void {
        super.initRunData(args);

        this._curPhaseInfo = this._module.getCurPhaseInfo();

        this.peace.opacity = 0;

        this._updateGuildInfo();
        this._updateScoreCup();
        this._updateInfo();
        this._updateResultCup();
    }

    protected addEvents(): void {
        super.addEvents();
        GuildWarModule.Ins.addListener(GuildWarEventType.GuildWarStatusUpdate, this._onGuildWarStatusUpdateHandler, this);
        this.open_member_node_1.on(cc.Node.EventType.TOUCH_END, this._openMemberView, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        GuildWarModule.Ins.removeListener(GuildWarEventType.GuildWarStatusUpdate, this._onGuildWarStatusUpdateHandler, this);
        this.open_member_node_1.off(cc.Node.EventType.TOUCH_END, this._openMemberView, this);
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

        this._updateGuildInfo();
    }

    /**
     * 打开对方成员列表
     */
    private _openMemberView() {
        if (!this._module.opponent?.guild) {
            return;
        }

        let vo: GuildWarMemberViewVo = new GuildWarMemberViewVo();
        vo.guild = this._module.opponent.guild;
        UIMgr.Ins.open(GuildWarMemberView, UILayerType.View, vo);
    }

    public updateView(...args: any): void {
        super.updateView(args);
    }

    /**
     * 比分奖杯
     */
    private _updateScoreCup() {
        for (let routeIndex in RouteMap2Name) {
            // 该路线当前状态
            let routeStatus = GuildWarModule.Ins.getRouteStatueByRouteIndex(+routeIndex);
            // 奖杯、特效
            let score_l: GameSprite = this[`score_icon_l_0${routeIndex}`];
            let score_r: GameSprite = this[`score_icon_r_0${routeIndex}`];
            let score_l_eff: cc.Node = this[`score_icon_l_0${routeIndex}_eff`];
            let score_r_eff: cc.Node = this[`score_icon_r_0${routeIndex}_eff`];

            if (routeStatus >= GuildWarBattleStatus.FightEnd) {
                let routeInfo: RouteBattleRecord_GuildWar_S2C = GuildWarModule.Ins.getRouteBattleRecordByRouteIndex(+routeIndex);
                switch (routeInfo?.result) {
                    case EBattleResult_Battle_Enum.EBattleResultWin: {
                        score_l.source = ResMap.gj_icon_jiangbei1.path;
                        score_r.source = ResMap.gj_icon_jiangbei3.path;
                        score_l_eff.opacity = 255;
                        score_r_eff.opacity = 0;
                        break;
                    }
                    case EBattleResult_Battle_Enum.EBattleResultLose: {
                        score_l.source = ResMap.gj_icon_jiangbei3.path;
                        score_r.source = ResMap.gj_icon_jiangbei2.path;
                        score_l_eff.opacity = 0;
                        score_r_eff.opacity = 255;
                        break;
                    }
                    case EBattleResult_Battle_Enum.EBattleResultDraw: {
                        score_l.source = ResMap.gj_icon_jiangbei3.path;
                        score_r.source = ResMap.gj_icon_jiangbei3.path;
                        score_l_eff.opacity = 0;
                        score_r_eff.opacity = 0;
                        break;
                    }
                }
            } else {
                score_l.source = ResMap.gj_icon_jiangbei3.path;
                score_r.source = ResMap.gj_icon_jiangbei3.path;
                score_l_eff.opacity = 0;
                score_r_eff.opacity = 0;
            }
        }
    }

    /**
     * 更新顶部对战公会信息
     */
    private _updateGuildInfo() {
        // 初始化公会信息
        this.avatar_bg_l.source = `guild/ui/guild/${GuildModule.Ins.playerGuildDetail?.guild?.icon}` || "";
        this.avatar_l.source = `guild/ui/guild/${GuildModule.Ins.playerGuildDetail?.guild?.avatar}` || "";
        this.guila_nam_l.string = GuildModule.Ins.playerGuildDetail?.guild?.name;
        let myFightCap = GuildModule.Ins.playerGuildDetail?.guild?.fightCap;
        this.fightcap_l.string = myFightCap ? i18n`战力：${NumberFormatUtils.formatNumStyle1(myFightCap)}` : i18n`战力：？？？？`;
        let enemyFightCap = this._module.opponent?.guild?.fightCap;
        this.fightcap_r.string = enemyFightCap && this._curPhaseInfo.status > GuildWarStatus_Guild_Enum.GuildMatch ? i18n`战力：${NumberFormatUtils.formatNumStyle1(enemyFightCap)}` : i18n`战力：？？？？`;

        switch (this._curPhaseInfo.status) {
            case GuildWarStatus_Guild_Enum.GuildMatch: {
                this.avatar_bg_r.source = "";
                this.avatar_r.source = "";
                this.guila_nam_r.string = i18n("匹配中");

                this.wenhao_img.opacity = 255;
                break;
            }
            case GuildWarStatus_Guild_Enum.Adjust:
            case GuildWarStatus_Guild_Enum.LockTeam:
            case GuildWarStatus_Guild_Enum.Battle:
            case GuildWarStatus_Guild_Enum.Account:
            case GuildWarStatus_Guild_Enum.Relax: {
                if (this._module.opponent) {
                    this.avatar_bg_r.source = `guild/ui/guild/${this._module.opponent.guild?.icon}` || "";
                    this.avatar_r.source = `guild/ui/guild/${this._module.opponent.guild?.avatar}` || "";

                    this.guila_nam_r.string = this._module.opponent.guild?.name;

                    this.wenhao_img.opacity = 0;
                } else {
                    this.avatar_bg_r.source = "";
                    this.avatar_r.source = "";

                    this.guila_nam_r.string = i18n("轮空");

                    this.wenhao_img.opacity = 255;
                }
                break;
            }
            default: {
            }
        }
    }

    private _updateInfo() {
        this.cur_round_lb.string = i18n`第${this._module.curRoundPhaseTiemInfo.roundNum}轮`;
    }

    /**
     * 战斗结果奖杯
     */
    private _updateResultCup() {
        if (!this._curPhaseInfo) {
            return;
        }

        // 三路是否打完了
        let isGameOver = true;
        for (let routeIndex in RouteMap2Name) {
            // 该路线当前状态
            let routeStatus = GuildWarModule.Ins.getRouteStatueByRouteIndex(+routeIndex);
            if (routeStatus < GuildWarBattleStatus.FightEnd) {
                isGameOver = false;
            }
        }

        if (isGameOver) {
            // 获取自己盟对战信息
            let myGuildBattleInfo: WarBattleInfo_GuildWar_S2C = this._module.getMyGuildBattleInfo();

            switch (myGuildBattleInfo?.result) {
                case EBattleResult_Battle_Enum.EBattleResultWin: {
                    this.succ_img_eff.opacity = 255;
                    this.succ_img_eff.x = -this._originSuccImgEffPos.x;
                    break;
                }
                case EBattleResult_Battle_Enum.EBattleResultLose: {
                    this.succ_img_eff.opacity = 255;
                    this.succ_img_eff.x = this._originSuccImgEffPos.x;
                    break;
                }
                case EBattleResult_Battle_Enum.EBattleResultDraw: {
                    this.succ_img_eff.opacity = 0;
                    this.peace.opacity = 255;
                    break;
                }
            }

            // let GuildWarOverCacheInfo: { startDt: number } = UserCacheMgr.Ins.getData(GuildWarOverCache);
            // if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle && (!GuildWarOverCacheInfo || (GuildWarOverCacheInfo.startDt != this._curPhaseInfo.startDt))) {
            //     UserCacheMgr.Ins.saveData(GuildWarOverCache, { startDt: this._curPhaseInfo.startDt });
            //     GuildWarModule.Ins.dispatchEvent(GuildWarEventType.GuildWarOver);
            // }

        } else {
            this.succ_img_eff.opacity = 0;
            this.peace.opacity = 0;
        }
    }

    /**
     * 主循环
     */
    public mainLoop(): void {
        this._updateInfo();
        this._updateScoreCup();
        this._updateResultCup();
    }

}