/*
 * @Author: yg
 * @Date: 2022/10/31
 * @Description: 超值团购
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { UnequalProgressBar } from "../../../component/ui/progressBar/UnequalProgressBar";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { MathUtils } from "../../../core/utils/MathUtils";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActEntranceBgColor } from "../ActEntranceView";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActView342Component, IActView342ComponentData } from "../component/ActView342Component";
import { ActView342NextGiftComponent, IActView342NextGiftComponentData } from "../component/ActView342NextGiftComponent";
import { ActView342PlayerHeadComponent, IActView342PlayerHeadComponentData } from "../component/ActView342PlayerHeadComponent";
import { ActView342PlayerPbDiscountComponent, IActView342PlayerPbDiscountComponenttData } from "../component/ActView342PlayerPbDiscountComponent";
import { Act342ConfigType, Act342DataType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

type RmbGiftConfig = Act342ConfigType[1][0];
const RatioBase = 10000;

@RefClass
export class ActView342 extends ActivityBaseView {
    private _groupGiftRewardList1: ListView;
    private _groupGiftRewardList2: ListView;
    private _groupGiftBuyBtn: CommonButtonComponent;
    private _progressBar: UnequalProgressBar;
    private _giftLimit: cc.Label;
    private _playerHeadList: ListView;
    private _groupGiftBuyTips: cc.Label;
    private _groupGiftCostIcon: GameSprite;
    private _emptyView: cc.Node;
    private _groupGiftPrice: cc.Label;
    private _rmbGiftList: ScrollerListComponent<IActView342ComponentData>;
    private _discountBg: GameSprite;
    private _discountNum: cc.Label;
    private _pbDiscountList: ListView;
    private _helpBtn: CommonButtonComponent;
    private _nextGiftList: ListView;
    private _nextGiftListWidget: cc.Widget;
    private _rmbGiftListWidget: cc.Widget;

    private _nextGiftListInitTop: number;
    private _rmbGiftListInitTop: number;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView342";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._groupGiftRewardList1 = this.ResBase.getComponent("groupGiftRewardList1", ListView);
        this._groupGiftRewardList1.setItemComponent(BaseItem);
        this._groupGiftRewardList2 = this.ResBase.getComponent("groupGiftRewardList2", ListView);
        this._groupGiftRewardList2.setItemComponent(BaseItem);
        this._groupGiftBuyBtn = this.ResBase.getComponent("groupGiftBuyBtn", CommonButtonComponent);
        this._progressBar = this.ResBase.getComponent("progressBar", UnequalProgressBar);
        this._giftLimit = this.ResBase.getComponent("giftLimit", cc.Label);
        this._playerHeadList = this.ResBase.getComponent("playerHeadList", ListView);
        this._playerHeadList.setItemComponent(ActView342PlayerHeadComponent);
        this._groupGiftBuyTips = this.ResBase.getComponent("groupGiftBuyTips", cc.Label);
        this._groupGiftCostIcon = this.ResBase.getComponent("groupGiftCostIcon", GameSprite);
        this._groupGiftPrice = this.ResBase.getComponent("groupGiftPrice", cc.Label);
        this._rmbGiftList = this.ResBase.getComponent("rmbGiftList", ScrollerListComponent);
        this._rmbGiftList.setItemComponent(ActView342Component);
        this._discountBg = this.ResBase.getComponent("discountBg", GameSprite);
        this._discountNum = this.ResBase.getComponent("discountNum", cc.Label);
        this._pbDiscountList = this.ResBase.getComponent("pbDiscountList", ListView);
        this._pbDiscountList.setItemComponent(ActView342PlayerPbDiscountComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._nextGiftList = this.ResBase.getComponent("nextGiftList", ListView);
        this._nextGiftList.setItemComponent(ActView342NextGiftComponent);
        this._emptyView = this.ResBase.getNode("emptyView");

        this._nextGiftListWidget = this.ResBase.getComponent("nextGiftList", cc.Widget);
        this._rmbGiftListWidget = this.ResBase.getComponent("ScrollListView", cc.Widget);

        this._nextGiftListInitTop = this._nextGiftListWidget.top;
        this._rmbGiftListInitTop = this._rmbGiftListWidget.top;
    }

    public addEvents(): void {
        super.addEvents();
        this._groupGiftBuyBtn.addListener(BtnEventType.OnTouchTap, this._onClickGroupGiftBuyBtn, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, ActEntranceBgColor.DeepBrown);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._groupGiftBuyBtn.removeListener(BtnEventType.OnTouchTap, this._onClickGroupGiftBuyBtn, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        // 每次打开界面拉取数据
        ActivityProxy.Ins.GetCommonActivityInfoListRequest({ codes: new List<number>(this.code) });
        this._updateGroupGift();
        this._updateNextRmbGift();
        this._updateRmbGiftList();
        this._confirmRed();
    }

    private _updateGroupGift(): void {
        let data: Act342DataType = this.data;
        let info = this.info;
        if (!info || !data) return;

        let config: Act342ConfigType = info.config;
        let groupGiftCfg = config[0];
        let limitNum = groupGiftCfg[3];
        // 折扣显示
        let minRatio = this._getDiscountRatio();
        let showDiscount = minRatio < RatioBase;
        this._discountBg.node.active = showDiscount;
        this._discountNum.node.active = showDiscount;
        if (showDiscount) {
            this._discountNum.string = i18n`${this._getDiscountShowNum(minRatio)}折`;
        }
        // 进度条
        this._giftLimit.string = i18n`玩家仅限购${MathUtils.formatNumToCharacter(limitNum)}次`;
        let curAllPlayerBuyNum = data.buyCount ?? 0;
        let maxRequestNum = 0;
        let sections: number[] = [];
        // 进度条最左侧是否展示第一个折扣线
        let showFirstDiscount = false;
        let discountListData: IActView342PlayerPbDiscountComponenttData[] = [];
        config[0][4].forEach((discountInfo, index) => {
            let requestNum = discountInfo[0];
            if (index == 0 && requestNum <= 0) {
                showFirstDiscount = true;
            } else {
                sections.push(requestNum);
            }
            if (requestNum > maxRequestNum) {
                maxRequestNum = requestNum;
            }
            let color = requestNum > curAllPlayerBuyNum ? '#2a2a36' : '#e69aff';
            discountListData.push({
                discountString: i18n`${this._getDiscountShowNum(discountInfo[1])}折`,
                discountColor: new cc.Color().fromHEX(color)
            })
        })
        config[1].forEach((rmbGift) => {
            let requestNum = rmbGift[4];
            if (requestNum > maxRequestNum) maxRequestNum = requestNum;
        });
        this._progressBar.sections = sections;
        this._progressBar.maxValue = maxRequestNum;
        this._progressBar.curValue = curAllPlayerBuyNum;
        //折扣列表
        let maxWidth = this._progressBar.progress.totalLength;
        let sectionWidth = maxWidth / sections.length;
        this._pbDiscountList.content.paddingLeft = showFirstDiscount ? 0 : sectionWidth;
        this._pbDiscountList.content.spacingX = sectionWidth;
        this._pbDiscountList.dataProvider = discountListData;
        // 已购买玩家头像
        if (data?.baseInfos?.length > 0) {
            this._playerHeadList.node.active = true;
            this._groupGiftBuyTips.string = i18n`等${curAllPlayerBuyNum}人正在拼团`;
            let maxHeadNum = Math.min(data.baseInfos.length, 3);
            let headListData: IActView342PlayerHeadComponentData[] = [];
            for (let i = 0; i < maxHeadNum; ++i) {
                headListData.push({ baseInfo: data.baseInfos[i] });
            }
            this._playerHeadList.dataProvider = headListData;
        } else {
            this._playerHeadList.node.active = false;
            this._groupGiftBuyTips.string = i18n('各位玩家正在拼团中...');
        }
        // 团购礼包奖励
        let rewardListData = GeneralConfig.convertRewardList(groupGiftCfg[2]);
        let sliceIndex = 5;
        if (rewardListData.length > 3) {
            sliceIndex = 3;
        } else if (rewardListData.length == 3) {
            sliceIndex = 2;
        } else {
            sliceIndex = rewardListData.length;
        }
        this._groupGiftRewardList1.dataProvider = rewardListData.slice(sliceIndex);
        this._groupGiftRewardList2.dataProvider = rewardListData.slice(0, sliceIndex);
        // 价格显示
        let costInfo = groupGiftCfg[1][0];
        let costLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costInfo[0], costInfo[1]);
        this._groupGiftCostIcon.source = costLoader.icon;
        this._groupGiftPrice.string = Math.ceil(costInfo[2] * minRatio / RatioBase).toString();
        // 购买按钮显示
        let curBuyNum = data.targeted ? (data.targeted[groupGiftCfg[0]] ?? 0) : 0;
        if (curBuyNum < limitNum) {
            this._groupGiftBuyBtn.string = i18n('购 买');
            this._groupGiftBuyBtn.color = BTN_COLOR.YELLOW;
        } else {
            this._groupGiftBuyBtn.string = i18n('已购买');
            this._groupGiftBuyBtn.color = BTN_COLOR.GRAY;
        }
    }

    private _getDiscountRatio(): number {
        let data: Act342DataType = this.data;
        let info = this.info;
        let minRatio = RatioBase;
        if (!info || !data) return minRatio;

        let config: Act342ConfigType = info.config;
        let curAllPlayerBuyNum = data.buyCount ?? 0;
        config[0][4].forEach((discountInfo) => {
            let requestNum = discountInfo[0];
            if (curAllPlayerBuyNum >= requestNum) {
                let ratio = discountInfo[1];
                if (ratio < minRatio) {
                    minRatio = ratio;
                }
            }
        })
        return Math.max(0, minRatio);
    }

    private _getDiscountShowNum(ratio: number): number {
        let percent = Math.ceil(ratio * 100 / RatioBase);
        return percent % 10 == 0 ? percent / 10 : percent;
    }

    private _updateNextRmbGift(): void {
        let data: Act342DataType = this.data;
        let info = this.info;
        if (!info || !data) return;

        let config: Act342ConfigType = info.config;
        let curAllPlayerBuyNum = data.buyCount ?? 0;
        let rmbGifts = config[1];
        let targetBuyNum: number;
        let listData: IActView342NextGiftComponentData[] = [];
        for (let i = 0; i < rmbGifts.length; ++i) {
            let rmbGift = rmbGifts[i];
            if (curAllPlayerBuyNum < rmbGift[4]) {
                if (!targetBuyNum) {
                    targetBuyNum = rmbGift[4];
                }
                if (targetBuyNum == rmbGift[4]) {
                    listData.push(this._getNextGiftItemData(rmbGift));
                }
            }
        }
        this._nextGiftList.dataProvider = listData;
        this._nextGiftList.node.active = listData.length > 0;
        if (listData.length > 0) {
            this._emptyView.active = false;
        }
    }

    private _getNextGiftItemData(showConfig: RmbGiftConfig): IActView342NextGiftComponentData {
        let price = 0;
        let goodId = showConfig[1];
        if (goodId) {
            let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
            if (goodInfo) {
                price = goodInfo.price;
            }
        }
        return {
            openTips: i18n`团购人数达到${showConfig[4]}人，以下${price > 0 ? i18n('充值特惠') : i18n('勾玉乐享')}礼包将开启`,
            rewards: showConfig[2],
            price: price,
            costs: showConfig[5]
        };
    }

    private _updateRmbGiftList(): void {
        let data: Act342DataType = this.data;
        let info = this.info;
        if (!info || !data) return;

        let config: Act342ConfigType = info.config;
        let curAllPlayerBuyNum = data.buyCount ?? 0;
        let listData: IActView342ComponentData[] = [];
        config[1].forEach((rmbGift) => {
            if (curAllPlayerBuyNum >= rmbGift[4]) {
                let goodId = rmbGift[1];
                let giftCode = rmbGift[0];
                let curBuyNum = data.targeted ? (data.targeted[giftCode] ?? 0) : 0;
                listData.push({
                    giftTitle: rmbGift[6],
                    rewards: rmbGift[2],
                    curBuyNum: curBuyNum,
                    maxBuyNum: rmbGift[3],
                    actCode: this.code,
                    giftCode: giftCode,
                    goodId: goodId,
                    costs: rmbGift[5]
                })
            }
        });
        listData.sort((a, b) => {
            let aMax = a.curBuyNum >= a.maxBuyNum;
            let bMax = b.curBuyNum >= b.maxBuyNum;
            if (aMax != bMax) {
                if (aMax) {
                    return 1;
                } else {
                    return -1;
                }
            }
            return a.giftCode - b.giftCode;
        })
        this._rmbGiftList.dataProvider = listData;

        // 处理适配，这里依赖_nextGiftList数据先初始化
        let nextGiftLen = this._nextGiftList.dataProvider.length;
        let nextGiftItemHeight = this._nextGiftList.item.height;
        this._rmbGiftListWidget.top = this._nextGiftListInitTop + nextGiftItemHeight *  nextGiftLen;
        this._rmbGiftListWidget.updateAlignment();
        if (listData.length > 0) {
            this._emptyView.active = false;
        }
    }

    private _confirmRed(): void {
        if (ActivityModule.Ins.act342ConfirmRedCodes.indexOf(this.code) == -1) {
            ActivityModule.Ins.act342ConfirmRedCodes.push(this.code);
        }
    }

    private _onClickGroupGiftBuyBtn(): void {
        let data: Act342DataType = this.data;
        let info = this.info;
        if (!info || !data) return;

        let config: Act342ConfigType = info.config;
        let groupGiftCfg = config[0];
        let limitNum = groupGiftCfg[3];
        let curBuyNum = data.targeted ? (data.targeted[groupGiftCfg[0]] ?? 0) : 0;
        if (curBuyNum < limitNum) {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({
                    oper: 1,
                    code: groupGiftCfg[0]
                })
            })
        } else {
            PopMgr.Ins.show(i18n('已购买'));
        }
    }

    private _onClickHelpBtn(): void {
		let vo: CommonRulerHelperViewVo = {
			moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
			worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.Vec2.ZERO),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

    public onDataUpdate(source: any, args: any[]): void {
        let code = args && args[0]
        if (code == this.code) {
            this._updateGroupGift();
            this._updateNextRmbGift();
            this._updateRmbGiftList();
        }
    }
}