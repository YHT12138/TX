import { RefClass } from "../../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../../extension/pool/IPoolInstance";

export enum TaskPopType {
	None,
	Task,
	Activity,
}

@RefClass
export class TaskAchievePopInfoVo implements IPoolInstance {
	code: number = 0;
	titleStr: string = "";
	descStr: string = "";
	popType: TaskPopType = TaskPopType.None;
	jumpCode: number = 0;
	stayTime: number = 0;
	curValue: number = 0;
	maxValue: number = 0;
	implTime: number = 0;
	delayTime: number = 0;

	impl(): void {
		this.implTime = new Date().getTime();
		this.delayTime = 0;
	}

	recover(): void {
		this.code = 0;
		this.titleStr = "";
		this.descStr = "";
		this.popType = TaskPopType.None;
		this.jumpCode = 0;
		this.stayTime = 0;
		this.curValue = 0;
		this.maxValue = 0;
		this.implTime = 0;
		this.delayTime = 0;
	}
}
