import { SecondAchievementTaskLO } from "../../../config/SecondAchievementTaskLO";
import { TaskLO } from "../../../config/TaskLO";
import { RANKING_TASK } from "../../../core/constant/ClientEnum";
import { LogMgr } from "../../../extension/log/LogMgr";
import { TaskType_Task_Enum, Task_Task_S2C } from "../../../proxy/proto/TaskProto";
import { TaskModule } from "../TaskModule";
import { TaskModuleEventType } from "../types/TaskModuleEventType";

export class TaskVO {
	// 任务code
	public code: number = 0;
	// 任务类型
	public type: number = TaskType_Task_Enum.Zero;
	//任务key, 进度的分子显示
	public key: number = 0;
	//任务是否领取了
	public isTarget: boolean = false;
	// 是否完成了
	public isDone: boolean = false;
	// 任务目标
	public target: number = 0;
	//位置
	public index: number = 0;

	private _config: SecondAchievementTaskLO | TaskLO = undefined;

	public get config(): SecondAchievementTaskLO | TaskLO {
		switch (this.type) {
			case TaskType_Task_Enum.SecondAchievement: {
				this._config = SecondAchievementTaskLO.get(this.code);
				break;
			}
			default: {
				this._config = TaskLO.get(this.code);
				break;
			}
		}

		if (!this._config) {
			LogMgr.logError("找不到任务配置 type=" + this.type + " " + this.code + "=" + this.code);
		}

		return this._config;
	}

	public update(data: Task_Task_S2C, type: number) {
		this.code = data.code;
		this.key = data.key;
		this.type = type;
		this.isTarget = data.isTarget;
		this.target = this.config.target.get(0);
		if (RANKING_TASK.indexOf(this.config.subType) != -1) {
			this.isDone = this.key <= this.target;
		} else {
			this.isDone = this.key >= this.target;
		}
		this.index = data.index || 0;
		TaskModule.Ins.dispatchEvent(TaskModuleEventType.UpdateOneTaskInfo, this);
	}
}
