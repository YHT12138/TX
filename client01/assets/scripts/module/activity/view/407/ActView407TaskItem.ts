/*
 * @Author: yg
 * @Date: 2023/08/10
 * @Description: 七天狂欢任务item
 */

import { IListItem, ListView } from "../../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { JumpMgr } from "../../../../core/manager/JumpMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../../core/utils/LanguageUtils";
import { UnlockMgr } from "../../../../core/utils/UnlockMgr";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { RechargeMgr } from "../../../recharge/RechargeMgr";
import { RechargeModule } from "../../../recharge/RechargeMoudle";
import { ActivityModule } from "../../ActivityModule";
import { Act407DataType, Act407GiftConfigType, Act407TaskConfigType } from "../../types/ActivityClientEnum";

const { ccclass, property } = cc._decorator;

export enum ActView407TaskItemType {
    /**任务 */
    Task,
    /**礼包 */
    Gift,
}

export interface IActView407TaskItemData {
    actCode: number;
    type: ActView407TaskItemType;
    taskInfo?: Act407TaskConfigType;
    giftInfo?: Act407GiftConfigType;
}

@ccclass
export class ActView407TaskItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public taskGp: cc.Node = undefined;
    @property(GameSprite)
    public taskBg: GameSprite = undefined;
    @property(GameLabel)
    public taskScoreTxt: GameLabel = undefined;
    @property(GameLabel)
    public taskTitleTxt: GameLabel = undefined;
    @property(ListView)
    public taskRewardList: ListView = undefined;
    @property(GameLabel)
    public taskProgressTxt: GameLabel = undefined;
    @property(CommonButtonComponent)
    public taskOperateBtn: CommonButtonComponent = undefined;
    @property(GameSprite)
    public taskReceiveImg: GameSprite = undefined;

    @property(cc.Node)
    public giftGp: cc.Node = undefined;
    @property(GameSprite)
    public giftBg: GameSprite = undefined;
    @property(GameLabel)
    public giftTitleTxt: GameLabel = undefined;
    @property(ListView)
    public giftRewardList: ListView = undefined;
    @property(GameLabel)
    public buyLimitTxt: GameLabel = undefined;
    @property(CommonButtonComponent)
    public buyBtn: CommonButtonComponent = undefined;
    @property(GameSprite)
    public giftReceiveImg: GameSprite = undefined;
    @property(cc.Node)
    public operateCost: cc.Node = undefined;
    @property(GameSprite)
    public costIcon: GameSprite = undefined;
    @property(GameLabel)
    public costNum: GameLabel = undefined;


    public index: number;
    private _data: IActView407TaskItemData;

    public get data(): IActView407TaskItemData {
        return this._data;
    }

    public set data(data: IActView407TaskItemData) {
        this.setData(data);
    }

    public setData(data: IActView407TaskItemData): void {
        if (!data) return;
        this._data = data;

        let isTask = data.type == ActView407TaskItemType.Task;
        this.taskGp.active = isTask;
        this.giftGp.active = !isTask;
        let actData: Act407DataType = ActivityModule.Ins.getData(data.actCode);
        if (isTask) {
            let taskInfo = data.taskInfo;
            if (!taskInfo) return;
            let id = taskInfo.code;
            let tasks = Array.isArray(actData?.tasks) ? actData.tasks : [];
            let task = tasks.find((value) => value.code == id);
            let received = !!task?.targeted;
            let curNum = task?.key ?? 0;
            let taskTarget: number[] = JSON.parse(taskInfo.target) ?? [];
            
            let targetNum = taskTarget[0] ?? 0;
            let canGet = !received && curNum >= targetNum;
            // this.taskBg.source = `activity/ui/407/auto/${canGet ? 'jnh_img_liebiaodi' : 'jnh_img_liebiaodi'}`;
            this.taskBg.source = `activity/ui/407/auto/jnh_img_liebiaodi`;
            this.taskScoreTxt.string = (taskInfo?.score ?? 0).toString();
            this.taskTitleTxt.string = i18n(taskInfo.desc);
            this.taskProgressTxt.string = `${curNum}/${targetNum}`;
            this.taskOperateBtn.color = canGet ? BTN_COLOR.SHOP_DAILY1 : (taskInfo.jumpModuleId ? BTN_COLOR.BAG_BLUE : BTN_COLOR.SHOP_DAILY2);
            this.taskOperateBtn.string = i18n(canGet ? '领取' : (taskInfo.jumpModuleId ? '前往' : '未达成'));
            this.taskProgressTxt.node.active = !received;
            this.taskOperateBtn.node.active = !received;
            this.taskReceiveImg.node.active = received;
            this.taskRewardList.dataProvider = GeneralConfig.convertRewardList(taskInfo.rewards);
        } else {
            let giftInfo = data.giftInfo;
            if (!giftInfo) return;
            
            let id = giftInfo.id;
            let giftBuyRecord = Array.isArray(actData?.giftBuyRecord) ? actData.giftBuyRecord : [];
            let curBuyNum = 0;
            for (let i = 0; i < giftBuyRecord.length; ++i) {
                let value = giftBuyRecord[i];
                if (value.id == id) {
                    curBuyNum = value.num;
                    break;
                }
            }
            let maxBuyNum = giftInfo.limit;
            let received = curBuyNum >= maxBuyNum;
            this.giftBg.source = `activity/ui/huodong_img_liebiao`;
            this.giftTitleTxt.string = i18n(giftInfo.name);
            this.buyLimitTxt.string = i18n`限购：${curBuyNum}/${maxBuyNum}`;
            //this.buyLimitTxt.node.color = ColorUtils.hexToCCColor(received ? 0xfaf2e1 : 0xfaf2e1);
            this.buyBtn.node.active = !received;
            this.giftReceiveImg.node.active = received;
            let goodId = giftInfo.product_id;
            if (goodId) {
                let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
                if (!goodInfo) {
                    PopMgr.Ins.show(i18n("找不到商品信息"));
                    return;
                }
                this.buyBtn.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price);
                this.buyBtn.color = BTN_COLOR.YELLOW;
                this.operateCost.active = false;
            } else {
                let cost = giftInfo.costs;
                if (cost.length) {
                    this.buyBtn.string = '';
                    this.buyBtn.color = BTN_COLOR.YELLOW;
                    this.operateCost.active = true;
                    let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0][0], cost[0][1]);
                    this.costIcon.source = loader.icon;
                    this.costNum.string = cost[0][2].toString();
                } else {
                    this.buyBtn.string = i18n("领 取");
                    this.buyBtn.color = BTN_COLOR.GREEN;
                    this.operateCost.active = false;
                }
            }
            this.giftRewardList.dataProvider = GeneralConfig.convertRewardList(giftInfo.rewards);
        }
    }

    public onEnable(): void {
        this.taskOperateBtn.addListener(BtnEventType.OnTouchTap, this._onTaskOperateBtnClick, this);
        this.buyBtn.addListener(BtnEventType.OnTouchTap, this._onBuyBtnClick, this);
    }

    public onDisable(): void {
        this.taskOperateBtn.removeListener(BtnEventType.OnTouchTap, this._onTaskOperateBtnClick, this);
        this.buyBtn.removeListener(BtnEventType.OnTouchTap, this._onBuyBtnClick, this);
    }

    private _onTaskOperateBtnClick(): void {
        let data = this.data;
        let taskInfo = data.taskInfo;
        if (!data || !taskInfo) return;
        
        let actData: Act407DataType = ActivityModule.Ins.getData(data.actCode);
        let id = taskInfo.code;
        let tasks = Array.isArray(actData?.tasks) ? actData.tasks : [];
        let task = tasks.find((value) => value.code == id);
        
        if (task?.targeted) {
            PopMgr.Ins.show(i18n('已领取'));
        } else {
            let curNum = task?.key ?? 0;
            let taskTarget: number[] = JSON.parse(taskInfo.target) ?? [];
            let targetNum = taskTarget[0] ?? 0;
            if (curNum < targetNum) {
                if (taskInfo.jumpModuleId) {
                    if (UnlockMgr.Ins.checkPass(taskInfo.jumpModuleId, true).allow) {
                        JumpMgr.Ins.jumpTo(taskInfo.jumpModuleId);
                    }
                } else {
                    PopMgr.Ins.show(i18n('未达成'));
                }
            } else {
                ActivityModule.Ins.doCommonOperation({
                    code: data.actCode,
                    jsonArgs: JSON.stringify({
                        operType: 1,
                        code: id,
                    })
                })
            }
        }
    }

    private _onBuyBtnClick(): void {
        let data = this.data;
        let giftInfo = data.giftInfo;
        if (!data || !giftInfo) return;
        
        let actData: Act407DataType = ActivityModule.Ins.getData(data.actCode);
        let id = giftInfo.id;
        let giftBuyRecord = Array.isArray(actData?.giftBuyRecord) ? actData.giftBuyRecord : [];
        let curBuyNum = 0;
        for (let i = 0; i < giftBuyRecord.length; ++i) {
            let value = giftBuyRecord[i];
            if (value.id == id) {
                curBuyNum = value.num;
                break;
            }
        }
        let maxBuyNum = giftInfo.limit;
        if (curBuyNum < maxBuyNum) {
            let goodId = giftInfo.product_id;
            let actCode = data.actCode;
            let giftCode: number = id;
            if (goodId) {
                let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
                if (!goodInfo) {
                    PopMgr.Ins.show(i18n("找不到商品信息"));
                    return;
                }

                let info = ActivityModule.Ins.getInfo(actCode);
                let ext = {
                    activityType: actCode,
                    code: giftCode,
                    productName: info.productName,
                    reward: giftInfo.rewards,
                }
                RechargeMgr.Ins.purchase(goodInfo, 2, giftCode.toString(), JSON.stringify(ext), ext);
            } else {
                if (EntityDataLoader.Ins.checkEnough(giftInfo.costs ?? [], true)) {
                    ActivityModule.Ins.doCommonOperation({
                        code: actCode,
                        jsonArgs: JSON.stringify({
                            operType: 3,
                            id: giftCode
                        })
                    })
                }
            }
        } else {
            PopMgr.Ins.show(i18n('已购买'));
        }
    }
}