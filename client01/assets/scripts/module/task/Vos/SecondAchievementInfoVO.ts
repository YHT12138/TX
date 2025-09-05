import { List } from "../../../extension/basecore/List";
import { SecondAchievementTask_Task_S2C } from "../../../proxy/proto/TaskProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { TaskModule } from "../TaskModule";
import { TaskModuleEventType } from "../types/TaskModuleEventType";

export class SecondAchievementInfoVO {
	public level: number;
	public levelTargeted: List<number>;
	public exp: number;

	public constructor(data?: SecondAchievementTask_Task_S2C) {
		this.reset();
		data && this.update(data);
	}

	public update(data: SecondAchievementTask_Task_S2C) {
		this.level = data.level;
		if (data.levelTargeted.indexOf(1) == -1) {
			data.levelTargeted.add(1);
		}
		this.levelTargeted = data.levelTargeted.sort();
		this.exp = data.exp || 0;

		TaskModule.Ins.dispatchEvent(TaskModuleEventType.UpdateAchievementInfo);
		NoticeMgr.Ins.updateNotice(NoticeType.Task_SecondAchievemen);
	}

	public reset() {
		this.levelTargeted = new List<number>();
		this.level = 1;
		this.exp = 0;
	}
}
