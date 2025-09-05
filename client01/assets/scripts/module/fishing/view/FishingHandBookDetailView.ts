/*
 * @Author: jinkyle.li
 * @Date: 2022-11-08 22:19:39
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-21 21:41:09
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { commonProgressBar } from "../../../component/ui/progressBar/commonProgressBar";
import { FishingGroundLO } from "../../../config/FishingGroundLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { FishHistoryInfo_Fishing_S2C } from "../../../proxy/proto/FishingProto";
import { FishingHandBookChapterItem, FishingHandBookChapterItemVo } from "../component/FishingHandBookChapterItem";
import { FishingHandBookItemRenderComponent, IFishingHandBookItemRenderData } from "../component/FishingHandBookItemRenderComponent";
import { FishingEventType } from "../FishingEventType";
import { FishingModule } from "../FishingModule";


@RefClass
export class FishingHandBookDetailView extends BasePanel {

    private _content: ScrollerListComponent<any>;
    private _btn_close: GameButton;
    private _btn_next: GameButton;
    private _lb_name: GameLabel;
    private _btn_list: cc.Node;
    private scrollNode: cc.Node
    private block_click_node: cc.Node
    private _list_chapter: ScrollerListComponent<FishingHandBookChapterItemVo>;
    private progress_lb: GameLabel;
    private fish_progress_bar: commonProgressBar;
    // private reward_box_btn: GameButton;
    // private box_red_point: cc.Node;

    private _currentChapterId: number = 0;
    // 箱子缓动动画
    private _boxShakeTw: cc.Tween = undefined;

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingHandBookDetailView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(FishingHandBookItemRenderComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this._btn_next = this.ResBase.getComponent("btn_next", GameButton);
        this.progress_lb = this.ResBase.getComponent("progress_lb", GameLabel);
        this._lb_name = this.ResBase.getComponent("lb_name", GameLabel);
        this.scrollNode = this.ResBase.getNode("scrollNode");
        this.block_click_node = this.ResBase.getNode("block_click_node");
        this._list_chapter = this.ResBase.getComponent("list_chapter", ScrollerListComponent);
        this._list_chapter.setItemComponent(FishingHandBookChapterItem);
        this._btn_list = this.ResBase.getNode("btn_list");
        this.fish_progress_bar = this.ResBase.getComponent("fish_progress_bar", commonProgressBar);
        // this.reward_box_btn = this.ResBase.getComponent("reward_box_btn", GameButton);
        // this.box_red_point = this.ResBase.getNode("box_red_point");

        // this._boxShakeTw = cc.tween(this.reward_box_btn.node).repeatForever(
        //     cc
        //         .tween(this.reward_box_btn.node)
        //         .repeat(3, cc.tween(this.reward_box_btn.node).to(0.1, { angle: -5 }).to(0.1, { angle: 5 }))
        //         .delay(0.4)
        // );

        this._onShowChapter(false);
    }

    protected addEvents(): void {
        super.addEvents();
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_next.addListener(BtnEventType.OnTouchTap, this._onNextTap, this)
        this._btn_list.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this._onChapterBtnTouchTapHandler, this)
        FishingModule.Ins.addListener(FishingEventType.FishingHandBookUpdate, this._onRefreshInfo, this)
        this.block_click_node.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._onScaleNodeTouchEndHandler, this);
        FishingModule.Ins.addListener(FishingEventType.FishingHandBookChapterSelected, this._onFishingHandBookChapterSelectedHandler, this);
        // this.reward_box_btn.addListener(BtnEventType.OnTouchEnd, this._onRewardBoxBtnTouchEndHandler, this);
        // FishingModule.Ins.addListener(FishingEventType.GetHandbookTargetRewardRResponse, this._onGetHandbookTargetRewardRResponseHandler, this);
        FishingModule.Ins.addListener(FishingEventType.FishLookOverFishUpdate, this._onFishLookOverFishUpdateHandler, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_next.removeListener(BtnEventType.OnTouchTap, this._onNextTap, this)
        this._btn_list.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this._onChapterBtnTouchTapHandler, this)
        FishingModule.Ins.removeListener(FishingEventType.FishingHandBookUpdate, this._onRefreshInfo, this)
        this.block_click_node.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this._onScaleNodeTouchEndHandler, this);
        FishingModule.Ins.removeListener(FishingEventType.FishingHandBookChapterSelected, this._onFishingHandBookChapterSelectedHandler, this);
        // this.reward_box_btn.removeListener(BtnEventType.OnTouchEnd, this._onRewardBoxBtnTouchEndHandler, this);
        // FishingModule.Ins.removeListener(FishingEventType.GetHandbookTargetRewardRResponse, this._onGetHandbookTargetRewardRResponseHandler, this);
        FishingModule.Ins.removeListener(FishingEventType.FishLookOverFishUpdate, this._onFishLookOverFishUpdateHandler, this);
    }

    private _onRefreshInfo(target, args: number[]) {
        PopMgr.Ins.addMidMsg(i18n('激活成功'))
        let code = args[0]
        let targetIndex = -1;
        this._content.dataProvider.some((data, index) => {
            if (data.code == code) {
                targetIndex = index
                return true
            }
        });
        if (targetIndex > 0) {
            this._content.updateItem(targetIndex, this._content.dataProvider[targetIndex])
            let handbookList = FishingModule.Ins.fishHandBookMap.getValue(this._currentChapterId);
            if (!handbookList) {
                this._currentChapterId = 0;
                handbookList = FishingModule.Ins.fishHandBookMap.getValue(this._currentChapterId);
            }

            this._checkNotice()
            this._updateProgress()
            this._updateList()
        } else {
            this.updateView()
        }
    }

    private _onNextTap() {
        let nextChapterId = -1;
        for (let i = 0, len = this._list_chapter.dataProvider.length; i < len; i++) {
            let vo = this._list_chapter.dataProvider[i];
            if (vo.chapterId == this._currentChapterId + 1) {
                nextChapterId = vo.chapterId;
                break;
            }
        }

        if (nextChapterId == -1) {
            return;
        }

        // if (nextChapterId > -1 && FishingGroundLO.get(nextChapterId).unlockLevel > FishingModule.Ins.fishingInfo.fishingLevel) {
        //     PopMgr.Ins.addMidMsg('暂未解锁')
        //     return
        // }
        this._currentChapterId = this._currentChapterId + 1
        this.updateView({scrollToTop: true})
    }

    private _onChapterBtnTouchTapHandler() {
        //this._onShowChapter(!this.scrollNode.active);
    }

    private _onScaleNodeTouchEndHandler() {
        this._onShowChapter(false);
    }

    private _onShowChapter(isShow: boolean) {
        //this.scrollNode.active = isShow;
        this.block_click_node.active = isShow;
    }

    /**
     * 选中章节
     * @param target
     * @param args
     */
    private _onFishingHandBookChapterSelectedHandler(target: FishingModule, args: [FishingHandBookChapterItemVo]) {
        let vo = args[0];
        let sceneId = vo.chapterId
        // if (FishingGroundLO.get(sceneId) &&  FishingGroundLO.get(sceneId).unlockLevel > FishingModule.Ins.fishingInfo.fishingLevel) {
        //     PopMgr.Ins.addMidMsg('暂未解锁')
        //     this._node_chapter.node.active = false
        //     return
        // }
        if (this._currentChapterId != sceneId) {
            this._currentChapterId = sceneId
            this.updateView({scrollToTop: true})

            this._list_chapter.dataProvider.forEach((vo: FishingHandBookChapterItemVo, index: number) => {
                let selectItem = this._list_chapter?.getItemByIndex(index)?.getComponent(FishingHandBookChapterItem);
                if (this._currentChapterId == vo.chapterId) {
                    selectItem && (selectItem.isSelect = true);
                } else {
                    selectItem && (selectItem.isSelect = false);
                }
            })
        }
        this._onShowChapter(false);
    }

    // /**
    //  * 点击领奖箱子
    //  */
    // private _onRewardBoxBtnTouchEndHandler() {
    //     let { curValue, maxValue } = FishingModule.Ins.getHandBookProgressValueByChapterCode(this._currentChapterId);

    //     if (FishingModule.Ins.fishingInfo.targetList?.indexOf(this._currentChapterId) == -1) {
    //         if (maxValue != 0 && curValue >= maxValue) {
    //             let c2s: GetHandbookTargetReward_Fishing_C2S = new GetHandbookTargetReward_Fishing_C2S();
    //             c2s.chapterId = this._currentChapterId;
    //             FishingProxy.Ins.GetHandbookTargetRewardRequest(c2s);
    //         } else {

    //         }
    //     } else {
    //         PopMgr.Ins.show("该宝箱奖励已领取");
    //     }
    // }

    // /**
    //  * 领取进度奖励回调
    //  */
    // private _onGetHandbookTargetRewardRResponseHandler() {
    //     this.updateView();
    // }

    /**
     * 查看过的鱼的数据更新
     */
    private _onFishLookOverFishUpdateHandler() {
        this._checkNotice();
    }

    public initRunData(args) {
        super.initRunData();
        this._currentChapterId = FishingModule.Ins.fishingInfo.sceneId
        this._updateList()
    }

    private _updateList() {
        let dataList: FishingHandBookChapterItemVo[] = []
        FishingModule.Ins.fishHandBookMap.foreach((key, value, index) => {
            let vo: FishingHandBookChapterItemVo = {
                chapterId: key,
                nameStr: value.get(0).chapterName,
                isSelect: this._currentChapterId == key,
            }
            dataList.push(vo);
        })
        this._list_chapter.dataProvider = dataList;
    }

    private _checkNotice() {
        this._btn_list.getChildByName('red_dot').active = false
        // 旧的红点检测
        FishingModule.Ins.fishHandBookMap.getKeys().some(chapterId => {
            if (FishingModule.Ins.checkHandBookCanActive(chapterId)) {
                this._btn_list.getChildByName('red_dot').active = true
                return true
            }
        })

        // // 新的红点检测
        // FishingModule.Ins.fishHandBookMap.getKeys().some(chapterId => {
        //     if (FishingModule.Ins.checkIsNewFishAndNotLookByChapterCode(chapterId) || FishingModule.Ins.isHandBookChapterRewardAchieve(chapterId)) {
        //         this._btn_list.getChildByName('red_dot').active = true
        //         return true
        //     }
        // })
    }

    public updateView(arg?): void {
        super.updateView(arg);
        let dataList: IFishingHandBookItemRenderData[] = [];

        let handbookList = FishingModule.Ins.fishHandBookMap.getValue(this._currentChapterId);
        if (!handbookList) {
            this._currentChapterId = 0;
            handbookList = FishingModule.Ins.fishHandBookMap.getValue(this._currentChapterId);
        }

        this._lb_name.string = handbookList[0].chapterName
        handbookList.forEach((info, index) => {
            dataList.push({
                chapterCode: this._currentChapterId,
                handBookCode: info.code,
                name: info.name,
                fishCodeList: info.fishCfg,
                rewardAttr: info.rewardAttr
            })
        })

        if(arg && arg.scrollToTop){
            this._content.dataProvider = dataList;
        }else{
            this._content.replaceAll(dataList)
        }

        this._checkNotice();
        this._updateProgress();

        if (FishingGroundLO.get(this._currentChapterId + 1)) {
            this._btn_next.node.active = true;
        } else {
            this._btn_next.node.active = false;
        }
    }

    private _updateProgress() {
        let { curValue, maxValue } = FishingModule.Ins.getHandBookProgressValueByChapterCode(this._currentChapterId);

        // this.progress_lb.string = `${curValue}/${maxValue}`;

        this.fish_progress_bar.init(curValue, maxValue);

        // this._boxShakeTw.stop();
        // this.reward_box_btn.node.angle = 0;
        // this.box_red_point.active = false;
        // if (FishingModule.Ins.fishingInfo.targetList?.indexOf(this._currentChapterId) == -1) {
        //     // this.reward_box_btn.node.getComponent(GameSprite).source = "fishing/ui/common_icon_pwsbx5";
        //     if (maxValue != 0 && curValue >= maxValue) {
        //         // this._boxShakeTw.start();
        //         // this.box_red_point.active = true;
        //     }
        // } else {
        //     // this.reward_box_btn.node.getComponent(GameSprite).source = "fishing/ui/common_icon_pwsbxdk5";
        // }
    }

    protected onClose(): void {
        this._onShowChapter(false);

        FishingModule.Ins.fishingHistoryInfoMap.foreach((code: number, fishHistoryInfo: FishHistoryInfo_Fishing_S2C) => {
            let chapterCodeDic = FishingModule.Ins.fishCodeMapChapter.getValue(fishHistoryInfo.code);
            if (chapterCodeDic) {
                chapterCodeDic.foreach((chapterCode: number, handBookCodeList: List<number>) => {
                    handBookCodeList.forEach((handBookCode: number) => {
                        if (FishingModule.Ins.isChapterUnlock(chapterCode) && !FishingModule.Ins.isFishLookOver(chapterCode, handBookCode, fishHistoryInfo.code)) {
                            FishingModule.Ins.lookOverFish(chapterCode, handBookCode, fishHistoryInfo.code);
                        }
                    });
                });
            }
        });

        super.onClose();
    }

    public destroy(): void {
        if (this._boxShakeTw) {
            this._boxShakeTw.stop();
            this._boxShakeTw = undefined;
        }

        super.destroy();
    }
}


