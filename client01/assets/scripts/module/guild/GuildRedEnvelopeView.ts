/*
 * @Author: yg
 * @Date: 2023/04/20
 * @Description: 蝶屋红包界面
 */

import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C } from "../../proxy/proto/ActivityProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../proxy/proto/PlayerInfoProto";
import { ActivityModule } from "../activity/ActivityModule";
import { Act365ConfigType, Act365DataType } from "../activity/types/ActivityClientEnum";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { IEntityData } from "../common/entites/base/IEntityData";
import { CommonRewardPreviewView } from "../common/entites/view/CommonRewardPreviewView";
import { ICommonRewardData } from "../common/entites/view/ICommonRewardData";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { GuildModule } from "./GuildModule";

export interface IGuildRedEnvelopeViewData {
    playerId: number;
    actCode: number;
}

@RefClass
export class GuildRedEnvelopeView extends BasePanel {
    private _playerSpine: GameSpine;
    private _playerName: GameLabel;
    private _detailBtn: CommonButtonComponent;
    private _helpButton: CommonButtonComponent;
    private _openBtn: CommonButtonComponent;
    private _redEnvelopeNum: GameLabel;

    private _param: IGuildRedEnvelopeViewData;

    public constructor() {
        super();
        this.skinName = "guild/prefabs/view/guildRedEnvelopeView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._playerSpine = this.ResBase.getComponent("playerSpine", GameSpine);
        this._playerName = this.ResBase.getComponent("playerName", GameLabel);
        this._detailBtn = this.ResBase.getComponent("detailBtn", CommonButtonComponent);
        this._helpButton = this.ResBase.getComponent("helpButton", CommonButtonComponent);
        this._openBtn = this.ResBase.getComponent("openBtn", CommonButtonComponent);
        this._redEnvelopeNum = this.ResBase.getComponent("redEnvelopeNum", GameLabel);
    }

    protected addEvents(): void {
        super.addEvents();
        this._detailBtn.addListener(BtnEventType.OnTouchTap, this._onDetailtBtnClick, this);
        this._helpButton.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._openBtn.addListener(BtnEventType.OnTouchTap, this._onOpenBtnClick, this);

        PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this._onPublicPlayerDataCome, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._opCallBack, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._detailBtn.removeListener(BtnEventType.OnTouchTap, this._onDetailtBtnClick, this);
        this._helpButton.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._openBtn.removeListener(BtnEventType.OnTouchTap, this._onOpenBtnClick, this);

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this._onPublicPlayerDataCome, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._opCallBack, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    public updateView(arg?: IGuildRedEnvelopeViewData): void {
        super.updateView(arg);
        this._param = arg;

        this._updatePlayerInfo();
        this._updateRedEnvolopeNum();

        if (arg?.playerId) {
            TimeMgr.Ins.callFew(() => {
                PlayerModule.Ins.getPublicPlayerData(arg.playerId);
            });
        }
    }

    private _updatePlayerInfo(info?: PublicPlayerInfo_PlayerInfo_S2C): void {
        if (!info) {
            this._playerName.string = '';
            this._playerSpine.node.active = false;
        } else {
            let baseInfo = info.baseInfo;
            this._playerName.string = baseInfo.name;
            this._playerSpine.node.active = true;
            this._playerSpine.qualityLevel = SummonerUtils.getSummonerModelQuality();
            this._playerSpine.play(ROLE_ACTION.DJ, true);
            this._playerSpine.source = SummonerUtils.getSummonerSkinPath(baseInfo.dermaCode);
        }
    }

    private _updateRedEnvolopeNum(): void {
        let num = GuildModule.Ins.getRedEnvelopeNum();
        this._redEnvelopeNum.string = `剩余可领取${num}份`;
    }

    private _onPublicPlayerDataCome(source: PlayerModule, args: any[]): void {
        let info = args[0] as PublicPlayerInfo_PlayerInfo_S2C;
        this._updatePlayerInfo(info);
    }

    private _opCallBack(target: ActivityModule, args: any[]): void {
        if (!args) return;
        if (!this._param?.actCode) return;

        let callInfo: { code: number, index: number } = args[0][0];
        let code = callInfo.code;
        if (!code || code != this._param.actCode) return;

        let s2c: DoCommonOperationR_Activity_S2C = args[1];
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);

        if (!s2c?.clientReward) {
            PopMgr.Ins.show('红包领取次数已达上限');
        }
    }

    private _onDataUpdate(source: any, args: any[]): void {
        let actCode = this._param?.actCode;
        if (!actCode) return;

        let code: number = args && args[0];
        if (!code || code != actCode) return;

        let num = GuildModule.Ins.getRedEnvelopeNum();
        let playerId = GuildModule.Ins.getRedEnvelopePlayerId();
        if (num > 0 && playerId) {
            this._param.playerId = playerId;
            this.updateView(this._param);
        } else {
            this.close();
        }
    }

    private _onDetailtBtnClick(): void {
        if (!this._param?.actCode) return;

        let config: Act365ConfigType = ActivityModule.Ins.getInfo(this._param.actCode)?.config;
        if (!config) return;

        let rewardList = new List<IEntityData>();
        config.t_reward_n.forEach((info) => {
            let rewards = info.rewards;
            rewardList.push({ type: rewards[0][0], code: rewards[0][1], num: rewards[0][2] } );
        })
        let entityList = EntityDataLoader.Ins.getRewardList(rewardList);
        let viewVo: ICommonRewardData = {
            entityList: entityList,
            tip: i18n("随机获得其中一种奖励"),
        };
        UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, viewVo);
    }

    private _onHelpBtnClick(): void {

        let vo: CommonRulerHelperViewVo = {
			moduleId: ActivityModule.Ins.getActivityModuleId(this._param.actCode),
			worldPos: this._helpButton.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onOpenBtnClick(): void {
        if (this._param?.actCode) {
            ActivityModule.Ins.doCommonOperation({ code: this._param.actCode });
        }
    }
}