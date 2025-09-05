import { List } from "../../../extension/basecore/List";
import { GuildWarMainView } from "../GuildWarMainView";
import { IGuildWarBattleExpression } from "./IGuildWarBattleExpression";

export class GuildWarBattleExpression implements IGuildWarBattleExpression {
	protected readonly EntityPos = {
		// 左开始点、左塔点、左停顿点、右停顿点、右塔点、右开始点
		Top: [cc.v2(-272, -120), cc.v2(-294, 62), cc.v2(-280, 240), cc.v2(-170, 255), cc.v2(-7, 274), cc.v2(109, 246)],
		Mid: [cc.v2(-206, -169), cc.v2(-113, -77), cc.v2(-50, -35), cc.v2(35, 15), cc.v2(88, 92), cc.v2(161, 158)],
		Bot: [cc.v2(-161, -263), cc.v2(5, -269), cc.v2(230, -275), cc.v2(290, -255), cc.v2(294, -8), cc.v2(289, 113)],
	};

	protected readonly FlyTargetPos = [cc.v2(-500, -450), cc.v2(500, 450)];

	protected readonly RouteModel = {
		Top: [5, 2],
		Mid: [6, 3],
		Bot: [4, 1],
	};

	protected readonly ModelNum = 6;
	protected readonly MoveSpeed = 130;
	protected readonly FlyTime = 0.8;
	protected readonly RotateTime = 0.2;
	protected readonly RotateSpeed = 100;

	protected _twList: List<cc.Tween> = new List<cc.Tween>();

	play(view: GuildWarMainView, route?: number): void {}

	clear(): void {
		while (this._twList.length > 0) {
			this._twList.shift().stop();
		}
	}
}
