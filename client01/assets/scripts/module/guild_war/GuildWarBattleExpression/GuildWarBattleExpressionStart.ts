import { RoleSpine, ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { GuildWarMainView } from "../GuildWarMainView";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarBattleStatus, GuildWarStartViewShowTime } from "../types/GuildWarType";
import { GuildWarBattleExpression } from "./GuildWarBattleExpression";

export class GuildWarBattleExpressionStart extends GuildWarBattleExpression {
	play(view: GuildWarMainView, route?: number): void {
		let routeMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };

		let routeName = routeMap2Name[route];

		// for (let routeName in this.RouteModel) {
		console.log(routeName + "路开始");

		let indexArr: number[] = this.RouteModel[routeName];
		let posArr: cc.Vec2[] = this.EntityPos[routeName];

		let model_l: RoleSpine = view[`model_0${indexArr[0]}`];
		model_l.play(ROLE_ACTION.DJ, true, true);

		let time01 = cc.Vec2.distance(posArr[0], posArr[2]) / this.MoveSpeed;
		let twL = cc
			.tween(model_l.node)
			.set({ x: posArr[0].x, y: posArr[0].y, angle: 0 })
			.delay(GuildWarStartViewShowTime)
			.call(() => {
				model_l.play(ROLE_ACTION.PB, true, true);
			})
			.to(time01, { x: posArr[2].x, y: posArr[2].y })
			.call(() => {
				model_l.play(ROLE_ACTION.GJ, true, true);

				this._twList.remove(twL);

				console.log("更新战斗状态  " + route + "  GuildWarBattleStatus.Fighting");
				GuildWarModule.Ins.battleStatus.setValue(route, GuildWarBattleStatus.Fighting);
			})
			.start();

		this._twList.add(twL);

		let model_r: RoleSpine = view[`model_0${indexArr[1]}`];
		model_r.play(ROLE_ACTION.DJ, true, true);

		let time02 = cc.Vec2.distance(posArr[5], posArr[3]) / this.MoveSpeed;
		let twR = cc
			.tween(model_r.node)
			.set({ x: posArr[5].x, y: posArr[5].y, angle: 0 })
			.delay(GuildWarStartViewShowTime)
			.call(() => {
				model_r.play(ROLE_ACTION.PB, true, true);
			})
			.to(time02, { x: posArr[3].x, y: posArr[3].y })
			.call(() => {
				model_r.play(ROLE_ACTION.GJ, true, true);

				this._twList.remove(twR);
			})
			.start();

		this._twList.add(twR);
		// }
	}
}
