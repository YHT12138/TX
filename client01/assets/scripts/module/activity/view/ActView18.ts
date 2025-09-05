/*
 * @Author: yg
 * @Date: 2022/06/16
 * @Description: 吃月饼
 */
import { UIMgr } from "../../../core/manager/UIMgr";
import { MsgUtils } from "../../../core/utils/MsgUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { BagModuleEventType } from "../../bag/types/BagModuleEventType";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { RewardList } from "../../common/entites/base/RewardList";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { CommonRewardView } from "../../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../../common/entites/view/ICommonRewardData";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActReward } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

export type Act18ConfigType = [
    [[code: number, scoreNum: number]],
    [[code: number, score: number, reward: ActReward]],
]

const color = {
    // [EColorType_Common_Enum.EColorTypeGreen] :"#89ddbe",
    // [EColorType_Common_Enum.EColorTypePurple] :"#eedb5c",
    // [EColorType_Common_Enum.EColorTypeOrange] :"#ff814b",
    // [EColorType_Common_Enum.EColorTypeGreen] :"#89ddbe",
    // [EColorType_Common_Enum.EColorTypeGreen] :"#89ddbe",
}

@RefClass
export class ActView18 extends ActivityBasePanel {

    private _list: cc.Node;
    private _closeBtn: GameButton;
    private _helpBtn: GameButton;

    private _config: Act18ConfigType;
    private gp_tips: cc.Node;
    private btnNode: GameButton;
    private allProgressNum: cc.Label;
    private bonus_points_pro_bar: cc.ProgressBar;

    private _handles = [];

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView18";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._list = this.ResBase.getNode("rewardList");
        this.gp_tips = this.ResBase.getNode("gp_tips");
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this.btnNode = this.ResBase.getComponent("btnNode", GameButton);
        this.allProgressNum = this.ResBase.getComponent("allProgressNum", cc.Label);
        this.bonus_points_pro_bar = this.ResBase.getComponent("bonus_points_pro_bar", cc.ProgressBar);

        this._helpBtn = this.ResBase.getComponent("btn_help", GameButton);
    }

    public addEvents(): void {
        super.addEvents();
        this._handles = [];
        for (let i = 0; i < 5; i++) {
            this._handles[i] = this.onClick.bind(this, i);
        }
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        for (let i = 0; i < 5; i++) {
            let item = this._list.children[i];
            if (item) {
                let btn = item.getChildByName("ColorBtn").getComponent(CommonButtonComponent);
                btn.addListener(BtnEventType.OnTouchTap, this._handles[i], this);
            }

        }
        this.btnNode.addListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        BagModule.Ins.addListener(BagModuleEventType.Update, this.updateView, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this);
    }

    public removeEvents(): void {
        for (let i = 0; i < 5; i++) {
            let item = this._list.children[i];
            if (item && this._handles[i]) {
                let btn = item.getChildByName("ColorBtn").getComponent(CommonButtonComponent);
                btn.removeListener(BtnEventType.OnTouchTap, this._handles[i], this);
            }

        }
        this.btnNode.removeListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        BagModule.Ins.removeListener(BagModuleEventType.Update, this.updateView, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this);
        this._handles.length = 0;
    }

    protected onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: undefined
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, vo)
    }

    // private onHelp(){
    //     let vo: CommonRulerHelperViewVo = {
    //         moduleId: 100000 + this.code,
    //         worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
    //     }
    //     UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    // }

    private _curIndex: number = -1;

    private onClick(index: number) {
        this._curIndex = index;
        let item = this._config[0][index];
        if (item) {
            let code = item[0];
            let itemInfo = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, code);
            let hasNum = itemInfo.hasNum;
            let num = hasNum >= 10 ? 10 : hasNum;
            this.optcmd(code, num);
        }
    }


    private onClickAuto(num: number) {
        if (num > 1 && this._curIndex >= 0) {
            let item = this._config[0][this._curIndex];
            if (item) {
                let code = item[0];

                let itemLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, code);
                let useNum = 0;
                if (itemLoader.hasNum > 10) {
                    useNum = 10;
                } else {
                    useNum = itemLoader.hasNum == 0 ? 0 : itemLoader.hasNum;
                }

                if (useNum > 0) {
                    this.optcmd(code, useNum);
                }
            }
        }
        UIMgr.Ins.close(CommonRewardView);
    }

    private optcmd(code: number, num: number) {
        if (num > 0) {
            ActivityModule.Ins.doCommonOperation({
                code: this.info.code,
                jsonArgs: JSON.stringify({ operType: 1, itemCode: code, num: num })
            });
        } else {
            MsgUtils.Ins.addMidMsg(i18n("数量不足"));
        }
    }


    public updateView(arg?: { giftCode?: number }): void {
        super.updateView(arg);
        this.updateMain();
    }

    private updateItem(item: cc.Node, code: number) {
        let itemInfo = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, code);
        let img_bg = item.getChildByName("img_bg");
        let hasNum = itemInfo.hasNum;
        // let icon = img_bg.getChildByName("img_icom").getComponent(GameSprite);
        let num = img_bg.getChildByName("lb_num").getComponent(cc.Label);
        // icon.source = itemInfo.icon;
        num.string = i18n`拥有：${hasNum}`

        let btn = item.getChildByName("ColorBtn").getComponent(CommonButtonComponent);
        if (hasNum >= 10) {
            btn.label.string = i18n`使用${10}个`;
        } else {
            btn.label.string = i18n`使用${hasNum <= 0 ? 1 : hasNum}个`;
        }
    }

    private _curInfo = undefined;

    private updateMain(): void {
        let data = this.data;
        let info = this.info;
        let config = JSON.parse(info.content) as Act18ConfigType;
        this._config = config;
        // console.log(config);
        //刷新月饼
        for (let i = 0; i < config[0].length; i++) {
            let item = config[0][i];
            let code = item[0];
            let node = this._list.children[i];
            if (node) {
                this.updateItem(node, code)
            }
        }
        //进度条
        let targeted = data.targeted || [];
        this._curInfo = undefined
        for (let i = 0; i < config[1].length; i++) {
            let p = config[1][i];
            if (targeted.indexOf(p[0]) < 0) {
                this._curInfo = p
                break;
            }
        }
        this._updateProgress(this._curInfo)
    }


    private _updateProgress(info) {

        if (!info) {
            this.gp_tips.active = false;
            info = this._config[1][this._config[1].length - 1]
        } else {
            this.gp_tips.active = true;
        }

        let max = info[1];
        let k = Math.max(0, max - this.data.grade);
        let p = this.data.grade / max;
        let label = this.ResBase.getComponent("lbTips_num", cc.Label);
        if (k > 0) {
            label.string = i18n`${k}积分`
            this.btnNode.node.stopAllActions();
            NoticeMgr.Ins.removeNoticeImg(this.btnNode.node);
        } else {
            this.btnNode.node.stopAllActions();
            NoticeMgr.Ins.addNoticeImg(this.btnNode.node, cc.v3(40, 40));
            cc.tween(this.btnNode.node).repeatForever(
                cc.tween(this.btnNode.node)
                    .repeat(3, cc.tween(this.btnNode.node).to(0.1, { angle: -5 }).to(0.1, { angle: 5 }))
                    .delay(0.4)
            ).start();
            this.gp_tips.active = false;
        }
        this.bonus_points_pro_bar.progress = p;
        this.allProgressNum.string = `${this.data.grade}/${max}`
        let reward = info[2][0];
        let itemInfo = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0], reward[1]);
        let label2 = this.ResBase.getComponent("lbTips_name", cc.Label);
        label2.string = i18n`可获得${itemInfo.name}`
        this.ResBase.getComponent("btnNode", GameSprite).source = itemInfo.icon
    }

    public commonOperationHandle(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        // let data = JSON.parse(s2c.info)
        // ActivityModule.Ins.setData(code, data)


        let json = JSON.parse(args[0][0].jsonArgs);
        if (json.operType == 2) {
            EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
            return
        };

        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);

        // 生成 ServerRewardList供奖励界面展示用

        let items = [];
        if (s2c.info) {
            items = JSON.parse(s2c.info).bingo;
        }

        let tempList = new RewardList()
        items.forEach((value) => {
            let type = value[0]
            let code = value[1]
            let num = value[2]
            let loaderInfo = EntityDataLoader.Ins.getDataLoader({ type: type, code: code, num: num })
            if (loaderInfo) {
                tempList.addEntity(loaderInfo);
            }
        })

        if (tempList.length > 0) {
            // 打开奖励界面
            if (this._curIndex >= 0) {
                let item = this._config[0][this._curIndex];
                let code = item[0];
                let viewData: ICommonRewardData = {
                    entityList: tempList,
                    mulConfig: {
                        toggleTag: "",
                        getCost1: () => {
                            return undefined;
                        },
                        getCost2() {
                            return undefined;
                        },
                        getTip1: () => {
                            return i18n("确 定");
                        },
                        getTip2: () => {
                            let itemLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, code);
                            if (itemLoader.hasNum > 0) {
                                return itemLoader.hasNum > 10 ? i18n`再开10次` : i18n`再开${itemLoader.hasNum}次`;
                            } else {
                                return;
                            }
                        },
                        confirmHandle: this.onClickAuto.bind(this)
                    }
                };
                UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
            }
        }
    }


    private _onCliclBuyBtn(): void {

        if (this._curInfo) {
            ActivityModule.Ins.doCommonOperation({
                code: this.info.code,
                jsonArgs: JSON.stringify({ operType: 2, itemCode: this._curInfo[0], num: 1 })
            });

        } else {
            MsgUtils.Ins.addMidMsg(i18n("已全部领取"))
        }
    }

    protected onClose(): void {
        super.onClose();
    }
}