/**
 * @description: 登录界面
 * @author: Zeros
 */

import { UIMgr } from "../../core/manager/UIMgr";
import { List } from "../../extension/basecore/List";
import { Mathf } from "../../extension/basecore/Mathf";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { ILateUpdate } from "../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../extension/update/UpdateMgr";
import { RandomUtils } from "../../extension/utils/RandomUtils";
import { BaseView } from "../../core/view/compoment/BaseView";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { LogMgr } from "../../extension/log/LogMgr";

@RefClass
export class LoadingView extends BaseView implements ILateUpdate {

    private _progressWidget: cc.Widget;
    private _percentText: cc.Label;
    private _tipText: cc.RichText;

    private _progress: number = 0;
    private _lastProgressValue: number = -1;
    private _completeDelayTime = 0;
    private _toEndTime = 0;
    private _toEndProgress = 0;
    private _isDone: boolean = false;
    private _tipIndex: number = 0;
    private _startCallback: Function;
    private _doneCallback: Function;
    private _curFunnyTip: string = "";
    private _passTime: number = 0;

    private static FunnyTipSwitchTime = 2.5;
    private static FakerSpeed: number = 0.35;
    private static CompleteDelayTime: number = 0.3;
    private static ToEndTime: number = 0.25;
    private static FixRate: number = 0.85;

    private static GameTips: List<string> = new List<string>().push(
        "挑战副本前，根据敌方阵容调整己方阵容能有奇效",
        "快速战斗可获得海量的高价值的奖励哦",
        "挂机收益有累计上限哦，别忘回来收菜啦",
        "队士的星级越高，属性越强大哦",
        "竞技场每天24点结算排名奖励",
        "找不到目标，不知道做什么？不妨跟着红点一起走哦",
    );

    public constructor() {
        super()
        this.skinName = "login/prefabs/view/loading/loadingView";
        this.alwaysCache = true;
    }

    /**
     * @description: 初始化
     * @param {cc} root
     */
    public init(root: cc.Node) {
        super.init(root);

        this._progressWidget = this.ResBase.getComponent("bar", cc.Widget);
        this._percentText = this.ResBase.getComponent("percentText", cc.Label);
        this._tipText = this.ResBase.getComponent("tipText", cc.RichText);

        this._progressWidget.isAbsoluteRight = false;
    }

    /**
     * @description: 重置
     */
    public initRunData() {
        this._progressWidget.right = 1;
    }

    /**
     * @description: 更新界面
     * @param {Function} callback
     */
    public updateView(callback: Function) {
        this._startCallback = callback;
        this._isDone = false;
        this.startProgress();
    }

    /**
     * @description: 选择下一个提示
     * @param {boolean} isReset 是否重置
     */
    private caseNextTips(isReset: boolean = false) {
        if (isReset) {
            this._tipIndex = RandomUtils.getRandomInt(0, LoadingView.GameTips.length - 1);
        } else {
            this._tipIndex++;
            this._tipIndex = this._tipIndex % LoadingView.GameTips.length;
        }

        this._tipText.string = i18n`<outline color=#3a3a3a width=2><color=#ffea8a>小提示：</c><color=#ffffff>${i18n(LoadingView.GameTips.get(this._tipIndex))}</c></outline>`
    }

    /**
     * @description: 时间更新
     * @param {number} deltaTime
     */
    public onLateUpdate(deltaTime: number): void {
        if (deltaTime <= 0)
            return;

        this._passTime += deltaTime;
        if (this._passTime > LoadingView.FunnyTipSwitchTime) {
            this._passTime = 0;
            this.caseNextTips();
        }

        if (!this._isDone) {
            let fakerLeftProgress = Mathf.clamp(LoadingView.FixRate - this._progress, 0, 1);
            let speed = Mathf.clamp(deltaTime * (fakerLeftProgress * LoadingView.FakerSpeed), 0, 1);

            this._progress += speed;
            this.updateProgress(this._progress);
        } else {
            if (this._progress < 1) {
                this._toEndTime += deltaTime;
                let timeProgress = Mathf.clamp(this._toEndTime / LoadingView.ToEndTime, 0, 1);
                this._progress += cc.easing.circIn(timeProgress) * this._toEndProgress;
                this.updateProgress(this._progress);
                return;
            }

            this._progress = 1;
            this.updateProgress(this._progress);

            this._completeDelayTime -= deltaTime;
            if (this._completeDelayTime < 0) {
                this.stopProgress();
            }
        }
    }


    /**
     * @description: 开始进度条动画
     */
    private startProgress() {
        this._progress = 0;
        this._isDone = false;
        this._lastProgressValue = -1;
        this._passTime = 0;
        this._completeDelayTime = LoadingView.CompleteDelayTime;
        this.caseNextTips(true);

        UpdateMgr.Ins.addLateUpdateHandler(this);

        this._progressWidget.right = 0;
        let callback = this._startCallback;
        this._startCallback = null;
        if (callback != null)
            callback();
    }

    /**
     * @description: 停止进度条动画
     */
    private stopProgress() {
        UpdateMgr.Ins.removeLateUpdateHandler(this);
        this.close(false);
    }

    protected onClose() {
        super.onClose();

        let callback = this._doneCallback;
        this._doneCallback = null;
        if (callback != null) {
            callback();
        }
    }

    /**
     * @description: 更新进度
     * @param {number} rate
     */
    private updateProgress(rate: number) {
        let progressRate = 1 - Mathf.clamp(rate, 0, 1);
        if (this._progressWidget.right != progressRate)
            this._progressWidget.right = progressRate;

        let pValue = Math.floor(rate * 10000)
        if (this._lastProgressValue != pValue) {
            this._lastProgressValue = pValue;
            pValue /= 100;
            let left = Math.floor(pValue);
            let right = Math.floor((left > 0 ? pValue % left : pValue) * 100);
            let leftStr = left.toString();
            let rigthStr = right.toString();
            while (leftStr.length < 2) {
                leftStr = "0" + leftStr;
            }
            while (rigthStr.length < 2) {
                rigthStr = rigthStr + "0";
            }

            this._percentText.string = this._curFunnyTip + "(" + leftStr + "." + rigthStr + "%)";
        }
    }


    public toFinish(callback: Function) {
        this._doneCallback = callback;
        this._isDone = true;
        this._toEndTime = 0;
        this._toEndProgress = 1 - this._progress;
    }

    public static open(callback: Function) {
        UIMgr.Ins.open(LoadingView, UILayerType.Loading, callback);
    }
}