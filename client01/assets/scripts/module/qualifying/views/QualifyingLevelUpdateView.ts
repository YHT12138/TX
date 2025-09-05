/*
 * @Author: yg
 * @Date: 2022/11/25
 * @Description: 排位赛等级变更界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { IQualifyingLevelUpdateViewItemData, QualifyingLevelUpdateViewItem } from "../items/QualifyingLevelUpdateViewItem";
import { QualifyingStageItem } from "../items/QualifyingStageItem";
import { QualifyingModule } from "../QualifyingModule";
import { QualifyingUtils } from "../utils/QualifyingUtils";

export interface IQualifyingLevelUpdateViewData {

}

@RefClass
export class QualifyingLevelUpdateView extends BasePanel {
    private _hangupRewardGp: cc.Node;
    private _hangUpList: ListView;
    private _qualifyingStageItem: QualifyingStageItem;
    private _closeTips: GameLabel;

    private _canClose: boolean;

    public constructor() {
        super();
        this.skinName = "qualifying/prefabs/qualifyingLevelUpdateView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._hangupRewardGp = this.ResBase.getNode("hangupRewardGp");
        this._hangUpList = this.ResBase.getComponent("hangUpList", ListView);
        this._hangUpList.setItemComponent(QualifyingLevelUpdateViewItem);
        this._qualifyingStageItem = this.ResBase.getComponent("qualifyingStageItem", QualifyingStageItem);
        this._closeTips = this.ResBase.getComponent("closeTips", GameLabel);
    }

    protected addEvents(): void {
        super.addEvents();
        this.root.on(cc.Node.EventType.TOUCH_END, this.close, this);

        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDone, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this.root.off(cc.Node.EventType.TOUCH_END, this.close, this);

        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDone, this);
    }

    public updateView(arg?: IQualifyingLevelUpdateViewData): void {
        super.updateView(arg);

        this._initAnimState();
        this._qualifyingStageItem.level = this._getInitShowLevel();
        // 防卡死
        TimeMgr.Ins.callLater(6, () => {
            this._canClose = true;
        })
    }

    private _initAnimState(): void {
        this._hangupRewardGp.active = false;
        this._closeTips.node.active = false;
        this._qualifyingStageItem.showStar = true;
        this._qualifyingStageItem.showStageNameBg = true;
        this._qualifyingStageItem.showStageName = true;

        this._canClose = false;
    }

    private _getInitShowLevel(): number {
        let oldLevel = QualifyingModule.Ins.oldInfo?.level ?? 1;
        let newLevel = QualifyingModule.Ins.info?.level ?? 1;
        if (oldLevel != newLevel) {
            let oldCfg = QualifyingUtils.getLevelCfg(oldLevel);
            let newCfg = QualifyingUtils.getLevelCfg(newLevel);
            if (oldCfg && newCfg) {
                if (oldCfg.stars >= newCfg.stars && oldCfg.stageEffect == newCfg.stageEffect) {
                    // 没有动画，直接展示新数据
                    return newLevel;
                }
            }
        }
        // 默认展示旧段位数据，等动画完毕再更新
        return oldLevel;
    }

    private _playOpenAnim(): void {
        let oldInfo = QualifyingModule.Ins.oldInfo;
        if (oldInfo) {
            let newInfo = QualifyingModule.Ins.info;
            let oldCfg = QualifyingUtils.getLevelCfg(oldInfo.level);
            let newCfg = QualifyingUtils.getLevelCfg(newInfo.level);
            if (!oldCfg || !newCfg) return;
            if (oldCfg.stage == newCfg.stage && oldCfg.stars != newCfg.stars) {
                // 同阶升星或降星，注意这里的时序，动画需要在star赋值data后进行，OpenAnimationDone时可认为已满足
                let endCb = () => {
                    this._qualifyingStageItem.level = newInfo.level;
                    this._playHangUpRewardGpAnim();
                };
                if (oldCfg.stars < newCfg.stars) {
                    this._qualifyingStageItem.playUpStarAnim(oldCfg.stars, endCb);
                } else {
                    this._qualifyingStageItem.playDownStarAnim(newCfg.stars, endCb);
                }
            } else {
                // 不同阶，展示升段动画，未升段直接展示
                if (oldCfg.stageEffect == newCfg.stageEffect) {
                    this._qualifyingStageItem.level = newInfo.level;
                    this._playHangUpRewardGpAnim();
                } else {
                    // 2024年8月7日 屏蔽排行榜升段特效
                    // this._qualifyingStageItem.playEffectUpdateAnim(oldInfo.level, newInfo.level, this._playHangUpRewardGpAnim.bind(this));
                    this._qualifyingStageItem.level = newInfo.level;
                    this._playHangUpRewardGpAnim();
                }
            }
        } else {
            this._canClose = true;
        }
    }

    private _playHangUpRewardGpAnim(): void {
        this._updateHangUpRewardGp();
        if (this._hangupRewardGp.active) {
            cc.tween(this._hangupRewardGp)
                .set({ opacity: 0 })
                .to(0.3, { opacity: 255 })
                .call(() => {
                    this._canClose = true;
                    this._closeTips.node.active = true;
                }).start();
        } else {
            this._canClose = true;
        }
    }

    private _updateHangUpRewardGp(): void {
        let oldInfo = QualifyingModule.Ins.oldInfo;
        if (oldInfo) {
            let newInfo = QualifyingModule.Ins.info;
            let oldCfg = QualifyingUtils.getLevelCfg(oldInfo.level);
            let newCfg = QualifyingUtils.getLevelCfg(newInfo.level);
            if (!oldCfg || !newCfg) return;

            let showHangUp = false;
            let listData: IQualifyingLevelUpdateViewItemData[] = [];
            if (oldCfg.hangUpMaxDuration && newCfg.hangUpMaxDuration) {
                let targetTime = 60 * 60;
                let lastRewardRate = targetTime / oldCfg.hangUpCd;
                let curRewardRate = targetTime / newCfg.hangUpCd;
                newCfg.hangUpRewards.entites.forEach((curLoader, index) => {
                    let lastLoaderIndex = oldCfg.hangUpRewards.entites.getIndexByFunc((loader) => loader.code == curLoader.code);
                    let lastLoader = oldCfg.hangUpRewards.entites.get(lastLoaderIndex);
                    let curRewardNum = curLoader.num * curRewardRate;
                    let lastRewardNum = lastLoader ? (lastLoader.num * lastRewardRate) : 0;
                    listData.push({
                        leftLoader: lastLoader || curLoader,
                        leftNum: lastRewardNum,
                        rightLoader: curLoader,
                        rightNum: curRewardNum
                    })
                    if (curRewardNum > lastRewardNum) showHangUp = true;
                })
            }

            if (showHangUp) {
                this._hangupRewardGp.active = true;
                this._hangUpList.dataProvider = listData;
            } else {
                this._hangupRewardGp.active = false;
            }
        }
    }

    private _onViewOpenAnimationDone(uiMgr: UIMgr, args: any[]): void {
        if (args[0] == this.name) {
            this._playOpenAnim();
        }
    }

    public close(isDestroy: boolean = false) {
        if (this._canClose) {
            super.close(isDestroy);
        }
    }
}