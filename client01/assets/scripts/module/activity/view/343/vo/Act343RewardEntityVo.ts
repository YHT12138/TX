import { List } from "../../../../../extension/basecore/List";
import { IEntityData } from "../../../../common/entites/base/IEntityData";
import { BaseAct343EntityVo } from "./BaseAct343EntityVo";

export class Act343RewardEntityVo extends BaseAct343EntityVo {
	public index: number = -1;
	public rewardList: List<IEntityData> = new List<IEntityData>();
	public buildImgRes: string = "";
	public buildScale: number = 1;
	public isFloat: boolean = true;
	public isShowNum: boolean = true;
}
