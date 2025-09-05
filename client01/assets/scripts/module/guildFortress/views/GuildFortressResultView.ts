/*
 * @Author: yg
 * @Date: 2023/05/30
 * @Description: 堡垒战结果界面
 */

import { UIMgr } from "../../../core/manager/UIMgr";
import { MathUtils } from "../../../core/utils/MathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { GuildFortressMainView } from "../GuildFortressMainView";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";

@RefClass
export class GuildFortressResultView extends BasePanel {
    private _titlelmg: GameSprite;
    private _guildName: GameLabel;
    private _rankTxt: GameLabel;
    private _attactBuildTxt: GameLabel;
    private _attactPlayerTxt: GameLabel;
    private _confirmBtn: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressResultView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._titlelmg = this.ResBase.getComponent("titlelmg", GameSprite);
        this._guildName = this.ResBase.getComponent("guildName", GameLabel);
        this._rankTxt = this.ResBase.getComponent("rankTxt", GameLabel);
        this._attactBuildTxt = this.ResBase.getComponent("attactBuildTxt", GameLabel);
        this._attactPlayerTxt = this.ResBase.getComponent("attactPlayerTxt", GameLabel);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();

        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();

        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        let ret = GuildFortressModule.Ins.warResult;
        if (!ret) return;

        let myGuildInfo = GuildFortressBattleMgr.Ins.myGuildInfo;
        this._guildName.string = myGuildInfo ? `[${myGuildInfo.serverId}服]${myGuildInfo.name}` : '';

        let rank = ret.guildRank;
        this._titlelmg.source = `guildFortress/ui/${rank == 1 ? 'blz_txt_rongdengdianfeng' : 'blz_txt_zaijiezaili'}`;
        this._rankTxt.string = rank > 0 ? `俱乐部积分排名：第${MathUtils.formatNumToCharacter(rank)}名` : `俱乐部积分排名：暂无排名`;
        this._attactBuildTxt.string = `占城点数：${ret.guildScore}`;
        this._attactPlayerTxt.string = `个人击杀：${ret.totalKillCount}`;
    }

    public close(isDestroy: boolean = false): void {
        super.close(isDestroy);

        UIMgr.Ins.close(GuildFortressMainView);
        let config = GuildFortressModule.Ins.getGuildFortressRankConfig();
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { viewConfig: config });
    }
}