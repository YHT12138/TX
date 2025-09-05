/*
 * @Author: yg
 * @Date: 2023/08/10
 * @Description: 七日狂欢活动
 */

import { ListView } from "../../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { UnequalProgressBar } from "../../../../component/ui/progressBar/UnequalProgressBar";
import { ITabBarItemData, TabBarComponent } from "../../../../component/ui/tabbar/TabBarComponent";
import { TabBarItemComponent } from "../../../../component/ui/tabbar/TabBarItemComponent";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../../core/userCache/UserCacheMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { NoticeType } from "../../../notice/NoticeType";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { Act407ConfigType, Act407DataType, Act407GiftConfigType, Act407TabValueConfigType, Act407TaskConfigType, ActReward } from "../../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView407DayItem } from "./ActView407DayItem";
import { ActView407ProgressRewardItem, IActView407ProgressRewardItemData } from "./ActView407ProgressRewardItem";
import { ActView407TaskItem, ActView407TaskItemType, IActView407TaskItemData } from "./ActView407TaskItem";

type CustomActInfo = {
    daySelectSource: string,
    dayNormalSource: string,
    tips1: string,
    tips2: string,
}

const ActConfig: { [code: number]: CustomActInfo } = {
    [EActivityType_Activity_Enum.SevenDayCarnival]: {
        daySelectSource: 'activity/ui/407/auto/jnh_img_rili1',
        dayNormalSource: 'activity/ui/407/auto/jnh_img_rili3',
        tips1: '七天',
        tips2: '狂欢嘉年华',
    },
    [EActivityType_Activity_Enum.SevenDayCarnival2]: {
        daySelectSource: 'activity/ui/407/auto/jnh_img_rili1',
        dayNormalSource: 'activity/ui/407/auto/jnh_img_rili2',
        tips1: '半月',
        tips2: '目标送福利',
    },
}

type ClientTabInfo = {
    tabTxt: string;
    taskList?: Act407TaskConfigType[],
    giftList?: Act407GiftConfigType[],
    weight: number;
};

const GiftTabType = 1000000;
const GiftTabTypeTxt = '超值特惠';
const GiftTabTypeSortWeight = 1000000;

@RefClass
export class ActView407 extends ActivityBaseView {
    private _bannerImg: GameSprite;
    private _timeTxt: GameLabel;
    private _tipsTxt1: GameLabel;
    private _tipsTxt2: GameLabel;
    private _day1: ActView407DayItem;
    private _day2: ActView407DayItem;
    private _day3: ActView407DayItem;
    private _day4: ActView407DayItem;
    private _day5: ActView407DayItem;
    private _day6: ActView407DayItem;
    private _day7: ActView407DayItem;
    private _progressBar: UnequalProgressBar;
    private _pbRewardList: ListView;
    private _curScoreTxt: GameLabel;
    private _taskList: ScrollerListComponent<IActView407TaskItemData>;
    private _tabBar: TabBarComponent;

    private _curSelectDay: number = 0;
    private _curSelectTabType: number = 0;

    private _clientData: { [day: number]: { [tabType: number]: ClientTabInfo } };

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView407";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._bannerImg = this.ResBase.getComponent("bannerImg", GameSprite);
        this._timeTxt = this.ResBase.getComponent("timeTxt", GameLabel);
        this._day1 = this.ResBase.getComponent("day1", ActView407DayItem);
        this._day2 = this.ResBase.getComponent("day2", ActView407DayItem);
        this._day3 = this.ResBase.getComponent("day3", ActView407DayItem);
        this._day4 = this.ResBase.getComponent("day4", ActView407DayItem);
        this._day5 = this.ResBase.getComponent("day5", ActView407DayItem);
        this._day6 = this.ResBase.getComponent("day6", ActView407DayItem);
        this._day7 = this.ResBase.getComponent("day7", ActView407DayItem);
        this._progressBar = this.ResBase.getComponent("progressBar", UnequalProgressBar);
        this._pbRewardList = this.ResBase.getComponent("pbRewardList", ListView);
        this._pbRewardList.setItemComponent(ActView407ProgressRewardItem);
        this._curScoreTxt = this.ResBase.getComponent("curScoreTxt", GameLabel);
        this._taskList = this.ResBase.getComponent("taskList", ScrollerListComponent);
        this._taskList.setItemComponent(ActView407TaskItem);
        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._onTabBarItemClick.bind(this);
    }

    public initRunData(args?: any): void {
        super.initRunData(args);
        if (args && args.activityCode) {
            let code = args.activityCode;
            this.code = code;

            this._initClientData();
            this._curSelectDay = this._getCurDay();
            this._updateDayList();
            this._initTabBar();
            this._tabBar.setIndex(this._tabBar.data[0].index);
            this._updateTabBarRed();
            this._initProgressBar();

            let key = `ShowRedFlag_${code}`;
            UserCacheMgr.Ins.saveTodayData(key, { enterActView: true });
            NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code], code);
        }
    }

    private _initClientData(): void {
        this._clientData = {};
        let config: Act407ConfigType = this.info?.config;
        if (!config) return;
        let tabBarInfoMap: { [type: number]: Act407TabValueConfigType } = {};
        config.t_tab_value.forEach((value) => {
            tabBarInfoMap[value.type] = value;
        })
        config.t_task.forEach((value) => {
            let day = value.days;
            let type = value.tabType;
            if (!this._clientData[day]) this._clientData[day] = {};
            if (!this._clientData[day][type]) this._clientData[day][type] = { tabTxt: tabBarInfoMap[type]?.tabBarTxt ?? 'unknow', weight: tabBarInfoMap[type]?.tabBarSortWeight ?? 0 };
            if (!this._clientData[day][type].taskList) this._clientData[day][type].taskList = [];
            this._clientData[day][type].taskList.push(value);
        })

        config.t_gift_list.forEach((value) => {
            let day = value.days;
            let type = GiftTabType;
            if (!this._clientData[day]) this._clientData[day] = {};
            if (!this._clientData[day][type]) this._clientData[day][type] = { tabTxt: GiftTabTypeTxt, weight: GiftTabTypeSortWeight };
            if (!this._clientData[day][type].giftList) this._clientData[day][type].giftList = [];
            this._clientData[day][type].giftList.push(value);
        })
    }

    protected addEvents(): void {
        super.addEvents();
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        this._updateProgressBar();
        this._updateProgressReward();
        this.decorateTitleImg(this._bannerImg);
        this.decorateTimer(this._timeTxt);

        let config = ActConfig[this.code] || ActConfig[EActivityType_Activity_Enum.SevenDayCarnival];
    }

    //对应上方日期
    private _updateDayList(): void {
        let config: Act407ConfigType = this.info?.config;
        const DayOffset = config?.t_const?.showDayOffset ?? 0;
        // let datTxtStr = ["第一天", "第二天", "第三天", "第四天", "第五天", "第六天", "第七天"];
        for (let i = 1; i <= 7; ++i) {
            let isCur = this._curSelectDay == i;
            let actConfig = ActConfig[this.code] ?? ActConfig[EActivityType_Activity_Enum.SevenDayCarnival];
            this[`_day${i}`].data = {
                index: i,
                bgSource: isCur ? actConfig.daySelectSource : actConfig.dayNormalSource,
                dayTxt: i18n`第${i + DayOffset}天`,
                showRed: this._checkDayRed(i),
                onClick: this._onDayItemClick.bind(this),
            }
        }
        
    }

    private _onDayItemClick(index: number): void {
        if (this._curSelectDay != index) {
            let curDay = this._getCurDay();
            if (curDay < index) {
                PopMgr.Ins.show(i18n('活动尚未开启'));
                return;
            }
            this._curSelectDay = index;
            this._updateDayList();
            this._initTabBar();
            this._tabBar.setIndex(this._tabBar.data[0].index);
            this._updateTabBarRed();
        }
    }

    private _initTabBar(): void {

        let config = this._clientData[this._curSelectDay];
        let listData: ITabBarItemData[] = [];
        for (let key in config) {
            let type = +key;
            let info = config[key];
            listData.push({ index: type, text: i18n(info.tabTxt) });
        }
        listData.sort((a, b) => {
            return config[a.index].weight - config[b.index].weight;
        })
        this._tabBar.setData(listData);
    }

    private _updateTabBarRed(): void {
        let tabData = this._tabBar.data;
        tabData.forEach((data, index) => {
            let red = this._checkTabRed(this._curSelectDay, data.index);
            let node = this._tabBar.node.children[index]?.getComponent(TabBarItemComponent)?.noticeParent;
            if (node) node.active = red;
        })
    }

    private _onTabBarItemClick(index: number, data?: ITabBarItemData): void {
        this._curSelectTabType = index;
        this._taskList.hasPlayAnimation = false;
        this._updateTaskList();
    }

    private _initProgressBar(): void {
        let config: Act407ConfigType = this.info?.config;
        if (!config) return;

        let maxScore = 0;
        let sections: number[] = [];
        let showFirstReward = false;
        config?.t_prog_reward?.forEach((value, index) => {
            let needScore = value.num;
            if (index == 0 && needScore <= 0) {
                showFirstReward = true;
            } else {
                sections.push(needScore);
            }
            if (needScore > maxScore) {
                maxScore = needScore;
            }
        })
        this._progressBar.sections = sections;
        this._progressBar.maxValue = maxScore;

        let maxWidth = this._progressBar.progress.totalLength;
        let sectionWidth = (maxWidth / sections.length);
        this._pbRewardList.content.paddingLeft = showFirstReward ? 0 : sectionWidth;
        this._pbRewardList.content.spacingX = sectionWidth - 5;
    }

    private _updateProgressBar(): void {
        let data: Act407DataType = this.data;
        let curScore = data?.taskScore ?? 0;
        this._progressBar.curValue = curScore;
        this._curScoreTxt.string = curScore.toString();
    }

    private _updateProgressReward(): void {
        let listData: IActView407ProgressRewardItemData[] = [];
        let config: Act407ConfigType = this.info?.config;
        let data: Act407DataType = this.data;
        let taskProgRecord = Array.isArray(data?.taskProgRecord) ? data.taskProgRecord : [];
        let curScore = data?.taskScore ?? 0;
        config?.t_prog_reward?.forEach((value) => {
            let received = taskProgRecord.includes(value.id);
            let needNum = value.num;
            listData.push({
                actCode: this.code,
                id: value.id,
                rewards: value.rewards,
                needScore: needNum,
                received: received,
                showRed: !received && curScore >= needNum,
            })
        })
        this._pbRewardList.dataProvider = listData;
    }

    private _updateTaskList(): void {
        let listData: IActView407TaskItemData[] = [];
        let dayInfo = this._clientData[this._curSelectDay];
        let tabInfo = dayInfo?.[this._curSelectTabType];
        if (tabInfo) {
            let isGift = this._curSelectTabType == GiftTabType;
            let itemType = isGift ? ActView407TaskItemType.Gift : ActView407TaskItemType.Task;
            let infoList = isGift ? tabInfo.giftList : tabInfo.taskList;
            infoList.forEach((value) => {
                listData.push({
                    actCode: this.code,
                    type: itemType,
                    taskInfo: isGift ? undefined : value,
                    giftInfo: isGift ? value : undefined,
                })
            })
            listData.sort((a, b) => {
                if (itemType == ActView407TaskItemType.Gift) {
                    let stateA = this._getGiftState(a.giftInfo);
                    let stateB = this._getGiftState(b.giftInfo);
                    if (stateA == stateB) {
                        return a.giftInfo.id - b.giftInfo.id;
                    } else {
                        return stateA - stateB;
                    }
                } else {
                    let stateA = this._getTaskState(a.taskInfo);
                    let stateB = this._getTaskState(b.taskInfo);
                    if (stateA == stateB) {
                        return a.taskInfo.code - b.taskInfo.code;
                    } else {
                        return stateA - stateB;
                    }
                }
            })
        }
        this._taskList.replaceAll(listData);
    }

    private _getTaskState(taskInfo: Act407TaskConfigType): number {
        // 1领取，2前往，3未达成，4已领取
        let data: Act407DataType = this.data;
        let tasks = Array.isArray(data?.tasks) ? data.tasks : [];
        let task = tasks.find((value) => value.code == taskInfo.code);
        if (task?.targeted) return 4;

        let curNum = task?.key ?? 0;
        let taskTarget: number[] = JSON.parse(taskInfo.target) ?? [];
        let targetNum = taskTarget[0] ?? 0;
        if (curNum >= targetNum) return 1;

        if (taskInfo.jumpModuleId) return 2;
        return taskInfo.jumpModuleId ? 2 : 3;
    }

    private _getGiftState(giftInfo: Act407GiftConfigType): number {
        // 1领取，2购买，3已领取
        let data: Act407DataType = this.data;
        let giftBuyRecord = Array.isArray(data?.giftBuyRecord) ? data.giftBuyRecord : [];
        let curBuyNum = 0;
        for (let i = 0; i < giftBuyRecord.length; ++i) {
            let value = giftBuyRecord[i];
            if (value.id == giftInfo.id) {
                curBuyNum = value.num;
                break;
            }
        }
        let maxBuyNum = giftInfo.limit;
        if (curBuyNum >= maxBuyNum) return 3;

        if (giftInfo.product_id) return 2;

        return 1;
    }

    private _getCurDay(): number {
        return Math.ceil(((TimerManager.Ins.getServerTime() - this.info.startDt) / 86400));
    }

    private _checkDayRed(day: number): boolean {
        let dayInfo = this._clientData[day];
        for (let key in dayInfo) {
            let type = +key;
            if (this._checkTabRed(day, type)) return true;
        }
        return false;
    }

    private _checkTabRed(day: number, type: number): boolean {
        let dayInfo = this._clientData[day];
        if (!dayInfo) return false;

        let tabInfo = dayInfo[type];
        if (!tabInfo) return false;

        let curDay = this._getCurDay();
        if (curDay < day) return false;

        let data: Act407DataType = this.data;
        if (type == GiftTabType) {
            let list = tabInfo.giftList;
            for (let i = 0; i < list.length; ++i) {
                let info = list[i];
                if (info.product_id) continue;

                if (info.days > curDay) continue;

                let giftBuyRecord = Array.isArray(data?.giftBuyRecord) ? data.giftBuyRecord : [];
                let curBuyNum = 0;
                for (let i = 0; i < giftBuyRecord.length; ++i) {
                    let value = giftBuyRecord[i];
                    if (value.id == info.id) {
                        curBuyNum = value.num;
                        break;
                    }
                }
                let maxBuyNum = info.limit;
                if (curBuyNum >= maxBuyNum) continue;
                if (info.costs.length == 0) return true;
            }
        } else {
            let list = tabInfo.taskList;
            for (let i = 0; i < list.length; ++i) {
                let info = list[i];
                let tasks = Array.isArray(data?.tasks) ? data.tasks : [];
                let task = tasks.find((value) => value.code == info.code);
                if (task?.targeted) continue;

                // 未到开启天数
                if (info.days > curDay) continue;

                // 领取不限制时间
                // if (info.onlyTheDay && curDay != info.days) continue;

                let curNum = task?.key ?? 0;
                let taskTarget: number[] = JSON.parse(info.target) ?? [];
                let targetNum = taskTarget[0] ?? 0;
                if (curNum >= targetNum) return true;
            }
        }

        return false;
    }

    public onDataUpdate(source: any, args: any[]): void {
        let code = args[0]
        if (code == this.code) {
            this._updateProgressBar();
            this._updateProgressReward();
            this._updateTaskList();

            // 红点
            this._updateTabBarRed();
            this._updateDayList();
        }
    }
}