import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ListEvent } from "../../../../component/ui/list/event/ListEvent";
import { ListView } from "../../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ConstListRender } from "../../../../core/render/ConstListRender";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../../extension/game/RoleSpine";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { EColorType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { BagModule } from "../../../bag/BagModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IResourseBarItemData, ResourseBarItemComponent } from "../../../common/component/ResourceBarItemComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { ItemDataLoader } from "../../../common/entites/loader/ItemDataLoader";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { NoticeType } from "../../../notice/NoticeType";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActView342PlayerHeadComponent, IActView342PlayerHeadComponentData } from "../../component/ActView342PlayerHeadComponent";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActViewLiveStreamComp, ActViewLiveStreamCompData, LiveStreamEvent } from "./ActViewLiveStreamComp";
import { ActViewLiveStreamPreview } from "./ActViewLiveStreamPreview";
import { LiveStreamRecordBubbleMgr } from "./LiveStreamRecordBubbleMgr";

export interface LiveStreamRefreshData {
    id: number;
    costArr: Array<Array<number>>;
    showArr: Array<Array<number>>;
}
const GiftMap2EffName = [
    {
        fw: "ui_liwu_feiwen"
    },
    {
        xh: "ui_liwu_xianhua"
    },
    {
        yh: "ui_liwu_yanhua"
    },
    {
        pc: "ui_liwu_paoche"
    },
    {
        hj: "ui_liwu_huojian"
    },
]
@RefClass
export class ActViewLiveStream extends ActivityBaseView {
    private _bg: GameSprite;
    private _model: GameSpine;
    private _img_des_bg_0: GameSprite;
    private _img_des_bg_1: GameSprite;
    private _lb_title: cc.Label;
    private _lb_des_0: cc.Label;
    private _lb_des_1: cc.Label;
    private _img_bubble: GameSprite;
    private _lb_explanation: cc.Label;
    private _bg_bottom: GameSprite;
    private _gp_item_detail: cc.Node;
    private _item_detail_bg: GameSprite;
    private _show_item: BaseItem;
    private _btn_ope: CommonButtonComponent;
    private _lb_item_name: cc.Label;
    private _lb_item_limit: cc.Label;
    private _resourceBar: ResourseBarItemComponent;
    private _gp_btn: cc.Node;
    private _btn_help: CommonButtonComponent;
    private _btn_refresh: CommonButtonComponent;
    private _costBar: ResourseBarItemComponent;
    private _ScrollListView: cc.ScrollView;
    private _list: ListView;
    private _gp_bottom: cc.Node;
    // private _content_help: SLCHelperScale<any>;

    private _red_point: GameSprite;
    private _show_frame: GameSprite;
    private _item: BaseItem;
    private _lb_price: cc.Label;
    private _img_icon: GameSprite;
    private _item_introduction: GameLabel;

    private _gp_pop: cc.Node;
    private _playerHeadList: ListView;
    private _playerHead: GameSprite;
    private _bg_spine: GameSpine;

    private _curSelectIndex: number = 0

    private startScro_pos: cc.Vec2 = undefined
    private endScro_pos: cc.Vec2 = undefined

    private _ActViewLiveStreamRefresh: cc.Node;
    private _ScrollView: ScrollerListComponent<any>;
    private _content_main: ConstListRender;
    private _showItemNode: cc.Node;
    private _contentNode: cc.Node;
    private _name_bg_2: GameSprite;
    private _itemBg: GameSprite;
    private _itemDesc: cc.Label;
    private _btnUse: GameButton;
    private _itemIcon: GameSprite;
    private _itemName: cc.Label;
    private _img_arr: GameSprite;
    private _itemNum: cc.Label;
    private _btnUseLab: cc.Label;
    private _close_btn: GameButton;
    private _btn_preview: GameButton;

    private _gp_spine: GameSpine;
    private _touchNode: GameSprite;

    private _params: Array<LiveStreamRefreshData> = null
    private _curClickCode = 0
    private _curClickIndex = 0

    private rewardsList: Array<{
        grid: number,
        id: number,
        refreshId: number,
        cost: Array<Array<number>>,
        reward: Array<Array<number>>,
        limit: number,
        quality: number,
        discount: number,
        desc: Array<string>,
    }> = [];
    /** 物品索引值 */
    private _index: number = 0;
    /** 计时器 */
    private _showFrameTimer: number = 0;
    private _showFrameTimer2: number = 0;
    private _labelTimer: number = 0;
    private _recordTimer: number = 0;
    /** 红点缓动 */
    private _redTween: cc.Tween;

    private _giftTween: cc.Tween<cc.Node> = undefined
    private _isBuy: boolean = false
    constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActViewLiveStream";
    }

    init(root: cc.Node): void {
        super.init(root);
        this._bg = this.ResBase.getComponent("bg", GameSprite);
        this._model = this.ResBase.getComponent("model", GameSpine);
        this._img_des_bg_0 = this.ResBase.getComponent("img_des_bg_0", GameSprite);
        this._img_des_bg_1 = this.ResBase.getComponent("img_des_bg_1", GameSprite);
        this._lb_title = this.ResBase.getComponent("lb_title", cc.Label);
        this._lb_des_0 = this.ResBase.getComponent("lb_des_0", cc.Label);
        this._lb_des_1 = this.ResBase.getComponent("lb_des_1", cc.Label);
        this._img_bubble = this.ResBase.getComponent("img_bubble", GameSprite);
        this._lb_explanation = this.ResBase.getComponent("lb_explanation", cc.Label);
        this._bg_bottom = this.ResBase.getComponent("bg_bottom", GameSprite);
        this._gp_item_detail = this.ResBase.getNode("gp_item_detail");
        this._item_detail_bg = this.ResBase.getComponent("item_detail_bg", GameSprite);
        this._show_item = this.ResBase.getComponent("show_item", BaseItem);
        this._btn_ope = this.ResBase.getComponent("btn_ope", CommonButtonComponent);
        this._lb_item_name = this.ResBase.getComponent("lb_item_name", cc.Label);
        this._lb_item_limit = this.ResBase.getComponent("lb_item_limit", cc.Label);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourseBarItemComponent);
        this._gp_btn = this.ResBase.getNode("gp_btn");
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._btn_refresh = this.ResBase.getComponent("btn_refresh", CommonButtonComponent);
        this._costBar = this.ResBase.getComponent("costBar", ResourseBarItemComponent);

        this._ScrollListView = this.ResBase.getComponent("ScrollListView", cc.ScrollView);
        this._list = this.ResBase.getComponent("list", ListView);
        this._list.setItemComponent(ActViewLiveStreamComp);


        // this._content_help = this.ResBase.getComponent("list", SLCHelperScale);

        this._show_frame = this.ResBase.getComponent("show_frame", GameSprite);
        this._item = this.ResBase.getComponent("item", BaseItem);
        this._lb_price = this.ResBase.getComponent("lb_price", cc.Label);
        this._img_icon = this.ResBase.getComponent("img_icon", GameSprite);
        this._red_point = this.ResBase.getComponent("red_point", GameSprite);
        this._item_introduction = this.ResBase.getComponent("item_introduction", GameLabel);

        this._gp_pop = this.ResBase.getNode("gp_pop");
        this._playerHeadList = this.ResBase.getComponent("playerHeadList", ListView);
        this._playerHead = this.ResBase.getComponent("playerHead", GameSprite);
        this._playerHeadList.setItemComponent(ActView342PlayerHeadComponent);
        this._bg_spine = this.ResBase.getComponent("bg_spine", GameSpine);
        this._touchNode = this.ResBase.getComponent("touchNode", GameSprite);



        this._ActViewLiveStreamRefresh = this.ResBase.getNode("ActViewLiveStreamRefresh");

        this._ScrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent) as ScrollerListComponent<IEntityData>;
        this._content_main = this.ResBase.getComponent("content_main", ConstListRender);
        this._showItemNode = this.ResBase.getNode("showItemNode");
        this._contentNode = this.ResBase.getNode("contentNode");
        this._name_bg_2 = this.ResBase.getComponent("name_bg_2", GameSprite);
        this._itemBg = this.ResBase.getComponent("itemBg", GameSprite);
        this._itemDesc = this.ResBase.getComponent("itemDesc", cc.Label);
        this._itemName = this.ResBase.getComponent("itemName", cc.Label);
        this._itemNum = this.ResBase.getComponent("itemNum", cc.Label);
        this._btnUse = this.ResBase.getComponent("btnUse", GameButton);
        this._itemIcon = this.ResBase.getComponent("itemIcon", GameSprite);
        this._img_arr = this.ResBase.getComponent("img_arr", GameSprite);
        this._close_btn = this.ResBase.getComponent("close_btn", GameButton);
        this._btn_preview = this.ResBase.getComponent("btn_preview", GameButton);
        this._gp_bottom = this.ResBase.getNode("gp_bottom");
        this._gp_spine = this.ResBase.getComponent("gp_spine", GameSpine);

        this._index = 0;
    }

    initRunData(args?: any): void {
        this._model.play(ROLE_ACTION.DJ, true);
        this._model.source = ResPathUtils.getModelPath(`NZB_01/NZB_01`);

        this._ActViewLiveStreamRefresh.active = false;
        this._touchNode.node.active = false;
        NoticeMgr.Ins.updateNotice(NoticeType.ACT_344_REDPOINT);
        // this.updateList();
    }

    addEvents() {
        this._btn_help.addListener(BtnEventType.OnTouchTap, this._onHelpBtnHandler, this);
        this._btn_refresh.addListener(BtnEventType.OnTouchTap, this._onRefreshBtnHandler, this);
        this._btn_ope.addListener(BtnEventType.OnTouchTap, this._onBuyBtnHandler, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._onRefreshCallBackHandler, this);

        this._list.node.on(LiveStreamEvent.Update, this._onItemTapCB, this);
        // this._list.addItemTouchEvent(this._onItemTapCB, this);

        for (let i = 0; i < this._ScrollView.dataProvider.length; i++) {
            let config = this._ScrollView.dataProvider[i];
            BagModule.Ins.addItemListen(config.info.code, this.updateList, this);
        }

        this._ScrollView.addItemTouchEvent(this.touchItemCallBack, this);
        this._btnUse.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        this._close_btn.addListener(BtnEventType.OnTouchTap, this.clickCloseHandler, this);
        this._btn_preview.addListener(BtnEventType.OnTouchTap, this.clickPreviewHandler, this);
        //NoticeMgr.Ins.addNoticeListener(NoticeType.ACT_344_REDPOINT, this._btn_refresh.node, { scale: 0.6, x: 30, y: 30 });
    }

    removeEvents() {
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnHandler, this);
        this._btn_refresh.removeListener(BtnEventType.OnTouchTap, this._onRefreshBtnHandler, this);
        this._btn_ope.removeListener(BtnEventType.OnTouchTap, this._onBuyBtnHandler, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._onRefreshCallBackHandler, this);

        this._list.node.off(LiveStreamEvent.Update, this._onItemTapCB, this);
        // this._list.removeItemTouchEvent(this._onItemTapCB, this);

        this.clearShowFrameTimer();

        this.startScro_pos = undefined
        this.endScro_pos = undefined

        for (let i = 0; i < this._ScrollView.dataProvider.length; i++) {
            let config = this._ScrollView.dataProvider[i];
            BagModule.Ins.removeItemListen(config.info.code, this.updateList, this);
        }
        this._ScrollView.removeItemTouchEvent(this.touchItemCallBack, this);
        this._btnUse.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        this._close_btn.removeListener(BtnEventType.OnTouchTap, this.clickCloseHandler, this);
        this._btn_preview.removeListener(BtnEventType.OnTouchTap, this.clickPreviewHandler, this);
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ACT_344_REDPOINT);
        this._gp_spine.setCompleteListener(null)
        this._stopGiftTween()
        this._isBuy = false
    }

    onDataUpdate(source: any, args: any[]) {

        let code = args[0]
        if (code == this.code) {
            this.clearShowFrameTimer();
            this.rewardsList = this.getRewardsList();
            this.updateReward()
            // this.updateCost()
            this.LoopFrame()
            this.showItemInfo()
            this.showHeadInfo()
        }


    }


    private _stopGiftTween() {
        if (this._giftTween) {
            this._giftTween.stop();
            this._giftTween = undefined
        }
    }

    private _onRefreshCallBackHandler(args1, args2) {

        if (!args2[0] || !args2[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args2[0][0].code
        if (!code || code != this.code) return


        if (JSON.parse(args2[0][0].jsonArgs).oper == 2) {
            this._ActViewLiveStreamRefresh.active = false;
            this._touchNode.node.active = false;
            PopMgr.Ins.show(i18n("赠送成功"));
            let str: string = undefined;
            let playName: string = undefined;
            switch (this._curClickCode) {
                case 1:
                    playName = GiftMap2EffName[0].fw
                    str = `activity/ui/liveStreaming_act/spine/${GiftMap2EffName[0].fw}`
                    break;
                case 2:
                    playName = GiftMap2EffName[1].xh
                    str = `activity/ui/liveStreaming_act/spine/${GiftMap2EffName[1].xh}`
                    break;
                case 3:
                    playName = GiftMap2EffName[2].yh
                    str = `activity/ui/liveStreaming_act/spine/${GiftMap2EffName[2].yh}`
                    break;
                case 4:
                    playName = GiftMap2EffName[3].pc
                    str = `activity/ui/liveStreaming_act/spine/${GiftMap2EffName[3].pc}`
                    break;
                case 5:
                    playName = GiftMap2EffName[4].hj
                    str = `activity/ui/liveStreaming_act/spine/${GiftMap2EffName[4].hj}`
                    break;
            }
            this._gp_spine.source = str
            this._gp_spine.setCompleteListener(() => {
                this._onRefreshBtnHandler();
                this._gp_spine.setCompleteListener(null)
            })
            this._gp_spine.play(playName, false, true);

            this._index = 0;
            this._curSelectIndex = 0;
        }

        EntityDataParser.Ins.handleClientRewardAndCost(args2[1].clientReward, args2[1].clientCost, true);

    }

    private _onItemTapCB(index, selected) {
        if (this._curSelectIndex == index) return

        let item1 = this._list.node.children[this._curSelectIndex].getComponent(ActViewLiveStreamComp);
        if (!item1) return;
        let item2 = this._list.node.children[index].getComponent(ActViewLiveStreamComp);
        if (!item2) return;

        item1.select = false;
        let temp1 = this._list.dataProvider[this._curSelectIndex];
        item1.data = temp1;

        this._curSelectIndex = index;

        item2.select = true;
        let temp2 = this._list.dataProvider[index];
        item2.data = temp2;

        this.showItemInfo();
    }

    updateView(params?: any) {
        super.updateView(params);
        this._curClickCode = 0;
        this._curClickIndex = 0;
        this._stopGiftTween()
        this._isBuy = false
        //屏蔽直播间spine
        this._model.node.active = this._bg_spine.node.active = false;
        let info = this.info;
        let data = this.data;

        if (!info || !data) {
            console.error("没有活动数据，code:", this.code);
            return;
        }

        this.clearShowFrameTimer();

        this._curSelectIndex = 0;
        this._index = 0;
        this.rewardsList = this.getRewardsList();
        this.updateReward()
        // this.updateCost()
        this.LoopFrame()
        this.showItemInfo()
        this.showHeadInfo()
    }

    private getRewardsList() {
        /** 获取奖励配置 */
        let config = this.info.config[0]
        let rewardsConfig = config[0];
        let rewardsData = this.data.buyRecords;
        let refreshId = this.data.refreshId;
        let rewardInfo = this.info.config[3];
        let dataList = [];
        let ret = {}
        let rewardsEff2Data = {};

        for (let x = 0; x < rewardInfo.length; x++) {
            ret[rewardInfo[x][0]] = rewardInfo[x][1]
        }
        for (let y = 0; y < rewardsData.length; y++) {
            rewardsEff2Data[rewardsData[y].grid] = rewardsData[y];
        }


        for (let i = 0; i < rewardsConfig.length; i++) {
            let rewards = rewardsConfig[i];
            let item = rewardsEff2Data[rewards[0]];
            if (rewards[2] == refreshId && item) {
                let rewardData = ret[rewards[1]]
                for (let k = 0; k < rewardData.length; k++) {
                    if (rewardData[k][0] == item.id) {
                        dataList.push({
                            grid: item.grid,
                            refreshId: refreshId,
                            id: rewardData[k][0],
                            cost: rewardData[k][1],
                            reward: rewardData[k][2],
                            limit: rewardData[k][4] - item.num,
                            quality: rewardData[k][7] != undefined ? rewardData[k][7] : 0,
                            discount: Math.floor(rewardData[k][6] / 1000),
                            desc: Array.isArray(rewardData[k][5]) ? rewardData[k][5] : [rewardData[k][5]]
                        });
                        break;
                    }

                }
            }
        }

        return dataList;
    }
    private updateReward() {
        let dataList: ActViewLiveStreamCompData[] = [];
        this.rewardsList.forEach((item, index) => {
            let data: IEntityData = {
                type: item.reward[0][0],
                code: item.reward[0][1],
                num: item.reward[0][2]
            }
            let info: ActViewLiveStreamCompData = {
                info: data,
                index: index,
                discount: item.discount,
                limit: item.limit,
                quality: item.quality,
                select: index == this._curSelectIndex ? true : false,
                btnFunc: () => {
                    if (index == this._curSelectIndex) {
                        return;
                    }
                    this._list.node.emit(LiveStreamEvent.Update, index, !(index == this._curSelectIndex));
                }
            }
            dataList.push(info);
        })

        if (this._isBuy) {
            this._isBuy = false
            this._list.maxCountPerProcess = 0
            this._list.framePreProcess = 1
        }
        else {
            this._list.maxCountPerProcess = 1
            this._list.framePreProcess = 3
        }

        this._list.dataProvider = dataList;
    }
    private updateCost() {
        let refreshTimes = this.data.refreshTimes;
        this._btn_refresh.node.children[0].getComponent(cc.Label).string = i18n('奖励');
        if (refreshTimes > 0) {
            this._costBar.node.active = false;
        } else {
            this._costBar.node.active = true;
            let config = this.info.config[0];
            let refreshCost = config[2];
            let cost: any = [];
            for (let i = 0; i < refreshCost.length; i++) {
                if (refreshCost[i][0] == this.data?.refreshId) {
                    cost = refreshCost[i][1][0];
                }
            }
            let resourceBarItem: IResourseBarItemData = {
                type: cost[0],
                code: cost[1],
                num: cost[2]
            }
            this._costBar.setData(resourceBarItem);
        }
    }
    private LoopFrame() {
        let fadeTween = cc.tween(this._show_frame.node).to(1, { opacity: 0 }).call(() => {
            if (this._redTween) {
                this._redTween.stop()
            }
        });
        let fadeInTween = cc.tween(this._show_frame.node).to(1, { opacity: 255 });
        let fadeInFuncByFrame = () => {
            // this._index = Math.floor(Math.random() * (this.rewardsList.length - 1));
            this._index++;
            if (this._index > this.rewardsList.length - 1) this._index = 0
            fadeInTween.start();
            this._updateShowFrame(this._index);
        }
        let fadeFuncByFrame = () => {
            this._show_frame.node.opacity = 255;
            fadeTween.start();
            this._showFrameTimer2 = TimeMgr.Ins.callLater(2, fadeInFuncByFrame.bind(this));
        }
        /** 展示商品轮播 */
        this._show_frame.node.opacity = 255;
        this._updateShowFrame(this._index);
        if (this._showFrameTimer <= 0) {
            this._showFrameTimer = TimeMgr.Ins.callInterval(10, fadeFuncByFrame.bind(this));
        }

        /** 直播描述轮播 */
        this._item_introduction.node.opacity = this._img_bubble.node.opacity = 255;
        this._updateIntroductionLabel();
        let fadeBlinkTween = cc.tween(this._item_introduction.node).to(0.2, { opacity: 0 }).call(() => { this._updateIntroductionLabel() }).to(0.2, { opacity: 255 }).union();
        let fadeBlinkBgTween = cc.tween(this._img_bubble.node).to(0.2, { opacity: 0 }).to(0.2, { opacity: 255 }).union();
        if (this._labelTimer <= 0) {
            this._labelTimer = TimeMgr.Ins.callInterval(2, () => {
                fadeBlinkBgTween.start()
                fadeBlinkTween.start()
            })
        }

        /** 玩家购买信息轮播 */
        if (this._recordTimer <= 0) {
            let recordsIndex: number = 0;
            this.buyRecordsPop(recordsIndex);
            this._recordTimer = TimeMgr.Ins.callInterval(2, () => {
                this.buyRecordsPop(recordsIndex);
                ++recordsIndex;
                if (recordsIndex > this.data.playerBuyRecords.length - 1) recordsIndex = 0;
            });
        }

    }
    /** 更新updateShowFrame */
    private _updateShowFrame(index: number) {
        if (this.rewardsList[index]) {
            let config = this.rewardsList[index];
            this._item.data = {
                type: config.reward[0][0],
                code: config.reward[0][1]
                // num: config.reward[0][2],
            };
            // this._item.isShowNameLabel = false;
            this._item.node.scale = 0.7
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(config.cost[0][0], config.cost[0][1]);
            let icon = loader.icon;
            this._img_icon.source = icon;
            this._lb_price.string = `${config.cost[0][2]}`;
            if (!this._redTween) {
                this._redTween = UIUtils.blink(this._red_point.node, 0.5);
            }
            this._redTween.start();
        }
    }
    /** 更新描述文本 */
    private _updateIntroductionLabel() {
        if (this.rewardsList[this._curSelectIndex]) {
            let config = this.rewardsList[this._curSelectIndex];
            let entryConfig = config.desc;
            let index = Math.floor((Math.random() * entryConfig.length));
            this._item_introduction.string = i18n(this.info.config[2][Number(entryConfig[index]) - 1]);
        }
    }
    /** 打开玩法说明 */
    private _onHelpBtnHandler(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0))
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }
    /** 刷新 */
    private _onRefreshBtnHandler(): void {
        if (this._ActViewLiveStreamRefresh.active) {
            return
        }
        let config = this.info.config[0];

        let refreshCostData: Array<LiveStreamRefreshData> = [];
        let refreshCostConfig = config[2];
        refreshCostConfig.forEach(item => {
            let data: LiveStreamRefreshData = {
                id: item[0],
                costArr: item[1],
                showArr: item[2],
            }
            refreshCostData.push(data);
        })
        if (this.data.refreshTimes > 0) {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({ oper: 2, refreshId: this.data.refreshId })
            })
        } else {
            this._params = refreshCostData;
            this.updateList();
            this._ActViewLiveStreamRefresh.active = true;
            this._touchNode.node.active = true;
            this._stopGiftTween();



            let oriPos = this._btn_refresh.node.position
            oriPos = this._btn_refresh.node.parent.convertToWorldSpaceAR(oriPos)
            oriPos = this._ActViewLiveStreamRefresh.parent.convertToNodeSpaceAR(oriPos)
            this._ActViewLiveStreamRefresh.position = oriPos
            this._ActViewLiveStreamRefresh.scale = 0
            this._giftTween = cc.tween(this._ActViewLiveStreamRefresh)
                .to(0.2, { scale: 1, x: 0, y: 556.591 }, EaseUtils.GetEaseData(EaseType.InQuart))
                .call(() => {
                    this._stopGiftTween()
                })
                .start()

        }
    }
    /** 购买 */
    private _onBuyBtnHandler(): void {
        if (this.rewardsList[this._curSelectIndex]) {
            let item = this.rewardsList[this._curSelectIndex];
            if (item.limit > 0) {
                if (EntityDataLoader.Ins.checkEnough(item.cost, true)) {
                    this._isBuy = true
                    ActivityModule.Ins.doCommonOperation({
                        code: this.code,
                        jsonArgs: JSON.stringify({ oper: 1, grid: item.grid })
                    })
                }

            } else {
                PopMgr.Ins.show(i18n("购买次数不足"));
            }
        }
    }
    /** 销毁计时器 */
    private clearShowFrameTimer() {
        if (this._showFrameTimer > 0) {
            TimeMgr.Ins.remove(this._showFrameTimer);
            this._showFrameTimer = 0;
        }
        if (this._showFrameTimer2 > 0) {
            TimeMgr.Ins.remove(this._showFrameTimer2);
            this._showFrameTimer2 = 0;
        }
        if (this._labelTimer > 0) {
            TimeMgr.Ins.remove(this._labelTimer);
            this._labelTimer = 0;
        }
        if (this._recordTimer > 0) {
            TimeMgr.Ins.remove(this._recordTimer);
            this._recordTimer = 0;
        }
        if (this._redTween) {
            this._redTween.stop()
            this._redTween = undefined
        }
        LiveStreamRecordBubbleMgr.Ins.clear();
    }
    /** 购买记录飘窗 */
    private buyRecordsPop(index: number) {
        let playerBuyRecordsData = this.data.playerBuyRecords;
        if (playerBuyRecordsData[index]) {
            let recordData = playerBuyRecordsData[index];
            let player_name = recordData[0] as string;
            let item_id = recordData[1];
            // let config = this.info.config[0];
            // let item_data: any
            // for (let i = 0; i < config[0].length; i++) {
            //     let temp = config[0][i];
            //     for (let j = 0; j < temp[1].length; j++) {
            //         if (item_id == temp[1][j][0]) {
            //             item_data = temp[1][j][2];
            //             break
            //         }
            //     }
            // }
            let loader = EntityDataLoader.Ins.getDataLoader({ type: item_id[0][0], code: item_id[0][1], num: item_id[0][2] });
            let item_name = loader.name;
            let pos = this._gp_pop.convertToWorldSpaceAR(cc.Vec3.ZERO);
            LiveStreamRecordBubbleMgr.Ins.showBubbleTips(player_name, item_name, index % 2, pos, this._gp_pop);
        }
    }
    /** 展示选中道具信息 */
    private showItemInfo() {
        if (this.rewardsList[this._curSelectIndex]) {
            let config = this.rewardsList[this._curSelectIndex];
            let reward = config.reward[0];
            this._show_item.data = {
                type: reward[0],
                code: reward[1]
                // num: reward[2]
            }
            this._show_item.isShowNameLabel = false;
            this._show_item.node.scale = 0.8
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0], reward[1]);
            this._lb_item_name.string = `${loader.name}`;
            this._lb_item_limit.string = i18n`限购${config.limit}次`;
            let cost = config.cost[0];
            this._resourceBar.setData({
                type: cost[0],
                code: cost[1],
                num: cost[2],
            })
            UIUtils.setGrey(this._btn_ope.node, !(config.limit > 0));
        }
    }
    /** 展示购买玩家头像信息 */
    private showHeadInfo() {
        let data = this.data;
        if (data?.baseInfos?.length > 0) {
            this._playerHeadList.node.active = true;
            let headListData: IActView342PlayerHeadComponentData[] = [];
            for (let i = 0; i < data.baseInfos.length; ++i) {
                headListData.push({ baseInfo: data.baseInfos[i] });
            }
            this._playerHeadList.dataProvider = headListData;
        } else {
            this._playerHeadList.node.active = false;
        }
    }

    /** 刷新弹窗 */
    updateList() {
        let dataList = [];
       
        for (let i = 0; i < this._params.length; i++) {
            let cfg = this._params[i];
            let id = cfg.id;
            let cost = cfg.costArr;
            let show = cfg.showArr;
            let costLoader = EntityDataLoader.Ins.getDataLoader({ type: cost[0][0], code: cost[0][1], num: cost[0][2] });
            let showLoader = EntityDataLoader.Ins.getDataLoader({ type: show[0][0], code: show[0][1] });
            let pushData = {
                info: EntityDataLoader.Ins.getDataLoader({ type: show[0][0], code: show[0][1], num: showLoader.hasNum }),
                costInfo: costLoader,
                isChoose: false,
                id: id,
                showItem: show,
            }
            dataList.push(pushData);
        }

        // dataList.sort((a, b) => {
        //     if (a.info.hasNum == b.info.hasNum) {
        //         return a.id - b.id
        //     } else {
        //         return b.info.hasNum - a.info.hasNum;
        //     }
        // })

        if (dataList.length > 0) {
            if (this._curClickCode > 0) {
                let targetCode = this._curClickCode
                this._curClickCode = 0;
                this._curClickIndex = 0;
                for (let i = 0; i < dataList.length; i++) {
                    let t = dataList[i];
                    if (t.id == targetCode) {
                        this._curClickCode = targetCode;
                        this._curClickIndex = i;
                        t.isChoose = true;
                        break;
                    }
                }
            }
            if (this._curClickCode <= 0) {
                this._curClickIndex = 0;
                this._curClickCode = dataList[this._curClickIndex].id;
                dataList[this._curClickIndex].isChoose = true;
            }
        }
        this._ScrollView.replaceAll(dataList)
        this.updateDescPart();
    }

    /** 更新道具描述 */
    updateDescPart() {
        if (this._ScrollView.dataProvider.length <= 0) {
            this._btnUse.node.active = false;
            this._contentNode.opacity = 0;
            return;
        }
        let data = this._ScrollView.dataProvider[this._curClickIndex];
        let info = data.info as ItemDataLoader;
        this._itemDesc.string = info.config.desc;
        this._itemBg.source = this.getColorBg(info.color);
        this._itemIcon.source = info.icon;
        // this._itemNum.string = `x${NumberFormatUtils.formatNumStyle1(info.hasNum)}`
        this._itemName.string = info.name;
        this._btnUse.getComponentInChildren(cc.Label).string = i18n`赠 送`
    }

    /** 道具品质颜色 */
    getColorBg(color: number) {
        switch (color) {
            case EColorType_Common_Enum.EColorTypeGreen:
                return ResPathUtils.getTexturePath('common/item_frame/common_img_newpinzhikuang_1')
            case EColorType_Common_Enum.EColorTypeBlue:
                return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_2")
            case EColorType_Common_Enum.EColorTypePurple:
                return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_3")
            case EColorType_Common_Enum.EColorTypeOrange:
                return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_4")
            case EColorType_Common_Enum.EColorTypeRed:
                return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_5")
            case EColorType_Common_Enum.EColorTypeLegend:
                return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_5")
            default:
                return "";
        }
    }

    /**
     * 点击事件回调
     * @param args 
     * @param index 
     * @param data 
     */
    private touchItemCallBack(args, index, data) {
        if (this._curClickIndex == index) return
        let dataList = this._ScrollView.dataProvider;
        /** 重置状态 */
        let preData = dataList[this._curClickIndex];
        preData.isChoose = false;
        this._ScrollView.updateItem(this._curClickIndex, preData);

        /** 选中当前 */
        this._curClickIndex = index;
        let curData = dataList[this._curClickIndex];
        curData.isChoose = true;
        this._curClickCode = curData.id;
        this._ScrollView.updateItem(this._curClickIndex, curData);
        this.updateDescPart();
    }

    private _onClickUseBtn() {
        let data = this._ScrollView.dataProvider[this._curClickIndex];
        if (!data) return

        let code = data.id;
        if (EntityDataLoader.Ins.checkEnough([[data.info.type, data.info.code, data.showItem[0][2]]], false)) {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({ oper: 2, refreshId: code, costType: 2 })
            })
        } else {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({ oper: 2, refreshId: code, costType: 1 })
            })
        }
    }

    private clickCloseHandler() {
        this._touchNode.node.active = false;
        this._stopGiftTween()
        let targetPos = this._btn_refresh.node.position
        targetPos = this._btn_refresh.node.parent.convertToWorldSpaceAR(targetPos)
        targetPos = this._ActViewLiveStreamRefresh.parent.convertToNodeSpaceAR(targetPos)
        this._giftTween = cc.tween(this._ActViewLiveStreamRefresh)
            .to(0.2, { scale: 0, position: targetPos }, EaseUtils.GetEaseData(EaseType.InQuart))
            .call(() => {
                this._ActViewLiveStreamRefresh.active = false;
                this._stopGiftTween()
            })
            .start()
    }

    private clickPreviewHandler() {
        let data = this._ScrollView.dataProvider[this._curClickIndex];
        if (data && data.id) {
            let config = this.info.config[0];
            let rewardsConfig = config[0];
            let rewardInfo = this.info.config[3];
            let dataList = [];
            let ret = {}
            for (let k = 0; k < rewardInfo.length; k++) {
                ret[rewardInfo[k][0]] = rewardInfo[k][1];
            }
            for (let i = 0; i < rewardsConfig.length; i++) {
                let rewards = rewardsConfig[i];
                let rewardData = ret[rewards[1]];
                if (rewards[2] == data.id) {
                    for (let j = 0; j < rewardData.length; j++) {
                        let temp = rewardData[j];
                        dataList.push({
                            id: data.id,
                            reward: temp[2],
                        });
                    }
                }
            }
            UIMgr.Ins.open(ActViewLiveStreamPreview, UILayerType.View, dataList);
        }
    }
}