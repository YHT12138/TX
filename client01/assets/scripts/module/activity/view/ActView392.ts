/*
 * @Author: yg
 * @Date: 2023/07/27
 * @Description: 开服排名活动
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { ActivityImgLO } from "../../../config/ActivityImgLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameRichText } from "../../../extension/game/GameRichText";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GetCommonRankR_Ranking_S2C, RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { PlayerModule } from "../../player/PlayerModule";
import { RankConfig } from "../../rank/RankConfig";
import { RankModule } from "../../rank/RankModule";
import { RankAndRewardConfig } from "../../rank/types/RankEnumType";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { ActEntranceBgColor } from "../ActEntranceView";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView392RankItem, IActView392RankItemData } from "./ActView392RankItem";

enum ActView392RankItemStyle {
    Normal,
    Special1,
    Empty,
}

const RankTypeConfig: { [rankType: number]: { style: ActView392RankItemStyle, bgColor: ActEntranceBgColor } } = {
    [RankingType_Ranking_Enum.RankingTypeHangUpSection]: {
        style: ActView392RankItemStyle.Normal,
        bgColor: ActEntranceBgColor.LightBrown,
    },
}

@RefClass
export class ActView392 extends ActivityBaseView {
    private _topBgImg: GameSprite;
    private _rankTips: GameRichText;
    private _timeTxt: GameLabel;
    private _helpBtn: CommonButtonComponent;
    private _rewardBtn: CommonButtonComponent;
    private _rankList: ScrollerListComponent<IActView392RankItemData>;
    private _selfRank: ActView392RankItem;

    private _isGettingData = false;
    private _selectIndex: number = 0;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView392";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._topBgImg = this.ResBase.getComponent("topBgImg", GameSprite);
        this._rankTips = this.ResBase.getComponent("rankTips", GameRichText);
        this._timeTxt = this.ResBase.getComponent("timeTxt", GameLabel);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._rewardBtn = this.ResBase.getComponent("rewardBtn", CommonButtonComponent);
        this._rankList = this.ResBase.getComponent("rankList", ScrollerListComponent);
        this._rankList.setItemComponent(ActView392RankItem);
        this._selfRank = this.ResBase.getComponent("selfRank", ActView392RankItem);
    }

    protected addEvents(): void {
        super.addEvents();
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._rewardBtn.addListener(BtnEventType.OnTouchTap, this._onClickRewardBtn, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._rewardBtn.removeListener(BtnEventType.OnTouchTap, this._onClickRewardBtn, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    public initRunData(args?: any): void {
        super.initRunData(args);
        this._isGettingData = false;
        if (args?.activityCode) {
            this.code = args.activityCode;
            UserCacheMgr.Ins.saveBaseTypeData(`ActConfig392_${this.code}`, 1);
            NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code);
        }
    }

    public updateView(arg: any): void {
        super.updateView(arg);

        if (this._isGettingData) return;
        let content: [rankType: number, needNum: number, tips: string][] = this.info?.config;
        if (!content) return;

        let rankConfig = RankConfig['Act392Ranking'][this._selectIndex] as RankAndRewardConfig;
        content.some(data => {
            if (data[0] == rankConfig.rankType && data[1] > 0) {
                this._rankTips.string = i18n(data[2]);
                return true;
            } else {
                this._rankTips.node.active = false
            }
        });

        let cacheTime = rankConfig.cacheTime;
        this._isGettingData = true;
        RankModule.Ins.getRankList(rankConfig.rankType, rankConfig.rankSubType, cacheTime, this._onCommonRankDataGet.bind(this));

        this.decorateTimer(this._timeTxt);
        this.decorateTitleImg(this._topBgImg);
    }

    protected decorateTitleImg(imgNode: GameSprite): void {
        let config = ActivityConfig.Ins.getActivityImg(this.code);
        let source = config && JSON.parse(config.img_title)[this._selectIndex] || "";
        imgNode.source = "ext_ui/activity/title/" + source;
    }

    private _onCommonRankDataGet(info: GetCommonRankR_Ranking_S2C): void {
        if (!this._isGettingData) return;
        this._isGettingData = false;
        if (!info) {
            info = {
                ranks: new List(),
            };
        }

        if (!info.selfRank) {
            info.selfRank = {
                rank: 0,
                key: 0,
                playerBaseInfo: PlayerModule.Ins.playerInfo,
                additionInfo: "",
            };
        }

        console.log("打开", info)

        let config = RankConfig['Act392Ranking'][this._selectIndex] as RankAndRewardConfig;
        let keyString = i18n(config.rankTypeTxt) ?? "";
        let style = RankTypeConfig[config.rankType].style;

        this._selfRank.node.active = true;
        this._selfRank.data = {
            rankData: info.selfRank,
            keyString: keyString,
        };

        TimeMgr.Ins.callFew(() => {
            this._updateList(info, keyString, style);
        });
    }

    private _updateList(info: GetCommonRankR_Ranking_S2C, keyString: string, style: ActView392RankItemStyle): void {

        let listData: IActView392RankItemData[] = [];
        info.ranks?.forEach((rank) => {
            let data = {
                rankData: rank,
                keyString: keyString,
            };
            listData.push(data);
        });
        this._rankList.dataProvider = listData;
    }

    private _onClickHelpBtn(): void {
		let vo: CommonRulerHelperViewVo = {
			moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
			worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.Vec2.ZERO),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

    private _onClickRewardBtn(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "Act392Ranking" });
    }
}