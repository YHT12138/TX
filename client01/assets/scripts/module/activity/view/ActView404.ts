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
import { ActView404RankItem, IActView404RankItemData } from "./ActView404RankItem";

enum ActView404RankItemStyle {
    Normal,
    Special1,

    Empty,
}

type StyleInfo = {
    itemBgTop3Source: string;
    itemBgNormalSource: string;
    nameBgSource: string;
    keyTxtColor: cc.Color;
    valueTxtColor: cc.Color;
    rankTxtColor: cc.Color;
};

const OtherPlayerStyleConfig: { [style: number]: StyleInfo } = {
    [ActView404RankItemStyle.Normal]: {
        itemBgTop3Source: 'resources/ui/common/common/phb_img_mcdi%s',
        itemBgNormalSource: 'resources/ui/common/common/common_img_touxiangditu',
        nameBgSource: 'rank/ui/rank/phb_img_mingzik',
        keyTxtColor: cc.color().fromHEX('#2A2A36'),
        valueTxtColor: cc.color().fromHEX('#542E2E'),
        rankTxtColor: cc.color().fromHEX('#664F40'),
    },
    [ActView404RankItemStyle.Special1]: {
        itemBgTop3Source: 'activity/ui/404/xscb_img_liebiao%s',
        itemBgNormalSource: 'activity/ui/404/xscb_img_liebiao4',
        nameBgSource: 'rank/ui/rank/phb_img_mingzik',
        keyTxtColor: cc.color().fromHEX('#2A2A36'),
        valueTxtColor: cc.color().fromHEX('#483240'),
        rankTxtColor: cc.color().fromHEX('#35221E'),
    },

    [ActView404RankItemStyle.Empty]: {
        itemBgTop3Source: '',
        itemBgNormalSource: '',
        nameBgSource: '',
        keyTxtColor: cc.color().fromHEX('#ffffff'),
        valueTxtColor: cc.color().fromHEX('#ffffff'),
        rankTxtColor: cc.color().fromHEX('#ffffff'),
    },
}

const MyselfStyleConfig: { [style: number]: StyleInfo } = {
    [ActView404RankItemStyle.Normal]: {
        itemBgTop3Source: 'rank/ui/rank/hy_img_zhiding',
        itemBgNormalSource: 'rank/ui/rank/hy_img_zhiding',
        nameBgSource: 'rank/ui/rank/phb_img_mingzik',
        keyTxtColor: cc.color().fromHEX('#2A2A36'),
        valueTxtColor: cc.color().fromHEX('#542E2E'),
        rankTxtColor: cc.color().fromHEX('#664F40'),
    },
    [ActView404RankItemStyle.Special1]: {
        itemBgTop3Source: 'activity/ui/404/xscb_img_liebiao5',
        itemBgNormalSource: 'activity/ui/404/xscb_img_liebiao5',
        nameBgSource: 'rank/ui/rank/phb_img_mingzik',
        keyTxtColor: cc.color().fromHEX('#2A2A36'),
        valueTxtColor: cc.color().fromHEX('#483240'),
        rankTxtColor: cc.color().fromHEX('#35221E'),
    },

    [ActView404RankItemStyle.Empty]: {
        itemBgTop3Source: '',
        itemBgNormalSource: '',
        nameBgSource: '',
        keyTxtColor: cc.color().fromHEX('#ffffff'),
        valueTxtColor: cc.color().fromHEX('#ffffff'),
        rankTxtColor: cc.color().fromHEX('#ffffff'),
    },
}

const RankTypeConfig: { [rankType: number]: { style: ActView404RankItemStyle, bgColor: ActEntranceBgColor } } = {
    [RankingType_Ranking_Enum.RankingTypeRecruit7Day]: {
        style: ActView404RankItemStyle.Normal,
        bgColor: ActEntranceBgColor.LightBrown,
    },
    [RankingType_Ranking_Enum.RankingTypeColour7Day]: {
        style: ActView404RankItemStyle.Special1,
        bgColor: ActEntranceBgColor.Purple,
    },
}

@RefClass
export class ActView404 extends ActivityBaseView {
    private _topBgImg: GameSprite;
    private _rankTips: GameRichText;
    private _timeTxt: GameLabel;
    private _helpBtn: CommonButtonComponent;
    private _rewardBtn: CommonButtonComponent;
    private _tabBar: TabBarComponent;
    private _rankList: ScrollerListComponent<IActView404RankItemData>;
    private _selfRank: ActView404RankItem;

    private _isGettingData = false;
    private _selectIndex: number = 0;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView404";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._topBgImg = this.ResBase.getComponent("topBgImg", GameSprite);
        this._rankTips = this.ResBase.getComponent("rankTips", GameRichText);
        this._timeTxt = this.ResBase.getComponent("timeTxt", GameLabel);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._rewardBtn = this.ResBase.getComponent("rewardBtn", CommonButtonComponent);
        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._updateTab.bind(this);
        this._rankList = this.ResBase.getComponent("rankList", ScrollerListComponent);
        this._rankList.setItemComponent(ActView404RankItem);
        this._selfRank = this.ResBase.getComponent("selfRank", ActView404RankItem);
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
            UserCacheMgr.Ins.saveBaseTypeData(`ActConfig404_${this.code}`, 1);
            NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code);
        }
        this._initTabBar();
        this._tabBar.setIndex(0);
    }

    private _initTabBar(): void {
        let listDatas: ITabBarItemData[] = [
            { index: 0, text: i18n('选拔冲榜'), icon: 'activity/ui/404/auto/xscb_img_zmcb' },
			{ index: 1, text: i18n('魂火冲榜'), icon: 'activity/ui/404/auto/xscb_img_sjcb' },
		];
        this._tabBar.setData(listDatas);
    }

    private _updateTab(index: number, data?: ITabBarItemData): void {
        this._selectIndex = index;
        let rankConfig = RankConfig['Act404Ranking'][this._selectIndex] as RankAndRewardConfig;
        let bgColor = RankTypeConfig[rankConfig.rankType]?.bgColor ?? ActEntranceBgColor.LightBrown;
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, bgColor);
        this.updateView();
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        if (this._isGettingData) return;
        let content: [rankType: number, needNum: number, tips: string][] = this.info?.config;
        if (!content) return;

        let rankConfig = RankConfig['Act404Ranking'][this._selectIndex] as RankAndRewardConfig;
        content.some(data => {
            if (data[0] == rankConfig.rankType) {
                this._rankTips.string = i18n(data[2]);
                return true;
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
        let config = RankConfig['Act404Ranking'][this._selectIndex] as RankAndRewardConfig;
        let keyString = i18n(config.rankTypeTxt) ?? "";
        let style = RankTypeConfig[config.rankType].style;
        let styleInfo = MyselfStyleConfig[style];
        if (!styleInfo) return;

        this._selfRank.node.active = true;
        let data = this._getItemData(info.selfRank, keyString, style, true);
        this._selfRank.data = data;

        TimeMgr.Ins.callFew(() => {
            this._updateList(info, keyString, style);
        });
    }

    private _updateList(info: GetCommonRankR_Ranking_S2C, keyString: string, style: ActView404RankItemStyle): void {
        let styleInfo = OtherPlayerStyleConfig[style];
        if (!styleInfo) return;

        let listData: IActView404RankItemData[] = [];
        info.ranks?.forEach((rank) => {
            let data = this._getItemData(rank, keyString, style);
            listData.push(data);
        });
        this._rankList.dataProvider = listData;
    }

    private _getItemData(rankData: CommonRankItem_GameDef_S2C, keyString: string, style: ActView404RankItemStyle, isSelf = false): IActView404RankItemData {
        let styleInfo: StyleInfo;
        if (isSelf) {
            styleInfo = MyselfStyleConfig[style] ?? MyselfStyleConfig[ActView404RankItemStyle.Empty];
        } else {
            styleInfo = OtherPlayerStyleConfig[style] ?? OtherPlayerStyleConfig[ActView404RankItemStyle.Empty];
        }

        return {
            rankData: rankData,
            keyString: keyString,
            itemBgSource: (rankData.rank > 0 && rankData.rank < 4) ? styleInfo.itemBgTop3Source.replace('%s', rankData.rank.toString()) : styleInfo.itemBgNormalSource,
            nameBgSource: styleInfo.nameBgSource,
            keyTxtColor: styleInfo.keyTxtColor,
            valueTxtColor: styleInfo.valueTxtColor,
            rankTxtColor: styleInfo.rankTxtColor,
        };
    }

    private _onClickHelpBtn(): void {
		let vo: CommonRulerHelperViewVo = {
			moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
			worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.Vec2.ZERO),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

    private _onClickRewardBtn(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "Act404Ranking" });
    }
}