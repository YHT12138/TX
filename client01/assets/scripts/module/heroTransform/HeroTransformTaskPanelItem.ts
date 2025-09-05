import { IListItem } from "../../component/ui/list/ListView";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { TaskLO } from "../../config/TaskLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";

const { ccclass, property } = cc._decorator;

export interface IHeroTransformTaskPanelItemData {
    taskCode: number,
    key: number,
    isTarget: boolean
}

@ccclass
export class HeroTransformTaskPanelItem extends BaseComponent implements IListItem {
    @property(GameLabel)
    taskLabel: GameLabel = undefined;

    @property(GameLabel)
    taskProgressLabel: GameLabel = undefined;

    @property(GameLabel)
    taskContentLabel: GameLabel = undefined;

    @property(GameLabel)
    taskRewardLabel: GameLabel = undefined;

    @property(CommonButtonComponent)
    okBtn: CommonButtonComponent = undefined;



    private _taskCfg: TaskLO = undefined;

    public index: number;

    private _data: IHeroTransformTaskPanelItemData;
    public get data(): IHeroTransformTaskPanelItemData { return this._data; }
    public set data(data: IHeroTransformTaskPanelItemData) { this.setData(data); }

    public setData(data: IHeroTransformTaskPanelItemData): void {
        if (!data) return console.error(`数据为空`);
        this._data = data;

        let taskCfg = TaskLO.get(data.taskCode);
        if (taskCfg == undefined) return console.error(`技能配置错误`);
        this._taskCfg = taskCfg;

        this.taskLabel.string = taskCfg.name;
        this.taskContentLabel.string = taskCfg.desc;
        this.taskRewardLabel.string = taskCfg.transformProgress.toString();

        let nowProgress = data.key;
        if (taskCfg.target.length <= 0) return console.error(`技能配置错误`);
        let target = taskCfg.target[0];
        this.taskProgressLabel.string = `进度:${nowProgress}/${target}`;

        if (this.data.isTarget == false) {
            if (taskCfg.jumpModule == undefined) {
                this.okBtn.label.string = `未配置跳转`
                this.okBtn.color = BTN_COLOR.GRAY;
            }
            else {
                this.okBtn.label.string = `前往`
                this.okBtn.color = BTN_COLOR.YELLOW;
            }
        }
        else {
            this.okBtn.label.string = `已达成`;
            this.okBtn.color = BTN_COLOR.GRAY;
        }
    }

    private _onClickOkBtn() {
        if (this.okBtn.label.string == `前往`) {
            if (this._taskCfg.jumpModule == undefined) return console.error(`跳转模块配置错误`);
            JumpMgr.Ins.jumpTo(this._taskCfg.jumpModule);
            return;
        }
    }

    protected onEnable(): void {
        this.okBtn.addListener(BtnEventType.OnTouchTap, this._onClickOkBtn, this);
    }

    protected onDisable(): void {
        this.okBtn.removeListener(BtnEventType.OnTouchTap, this._onClickOkBtn, this);
    }
}
