import { TimerManager } from "../../../core/manager/TimerManager";
import { List } from "../../../extension/basecore/List";
import { RoleSpine } from "../../../extension/game/RoleSpine";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { RouteBattleRecord_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";
import { GuildWarMainView } from "../GuildWarMainView";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarBattleStatus } from "../types/GuildWarType";
import { GuildWarBattleExpression } from "./GuildWarBattleExpression";

export class GuildWarBattleExpressionFighting extends GuildWarBattleExpression {
	play(view: GuildWarMainView, route?: number): void {
		let routeMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };

		let routes: List<RouteBattleRecord_GuildWar_S2C> = GuildWarModule.Ins.myRecords;
		routes.forEach((routeInfo: RouteBattleRecord_GuildWar_S2C) => {
			let lastBattleRecord = routeInfo.records?.get(routeInfo.records.length - 1);
			let routeName = routeMap2Name[routeInfo.index];
			let indexArr: number[] = this.RouteModel[routeName];
			let posArr: cc.Vec2[] = this.EntityPos[routeName];

			let model_l: RoleSpine = view[`model_0${indexArr[0]}`];
			let model_r: RoleSpine = view[`model_0${indexArr[1]}`];

			model_l.node.angle = 0;
			model_r.node.angle = 0;

			if (!lastBattleRecord || TimerManager.Ins.getServerTime() >= lastBattleRecord.battleDt) {
				// 该路战斗已经结束
				if (routeInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
					model_l.play("daiji", true, true);
					model_l.node.setPosition(posArr[5].x, posArr[5].y);
				} else if (routeInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
					model_r.play("daiji", true, true);
					model_r.node.setPosition(posArr[0].x, posArr[0].y);
				} else {
					model_l.node.setPosition(9999, 0);
					model_r.node.setPosition(9999, 0);
				}
				console.log("更新战斗状态  " + routeInfo.index + "  GuildWarBattleStatus.Waiting");
				GuildWarModule.Ins.battleStatus.setValue(routeInfo.index, GuildWarBattleStatus.Waiting);
			} else {
				// 该路战斗暂未结束
				model_l.play("gongji", true, true);
				model_l.node.setPosition(posArr[2].x, posArr[2].y);

				model_r.play("gongji", true, true);
				model_r.node.setPosition(posArr[3].x, posArr[3].y);
				console.log("更新战斗状态  " + routeInfo.index + "  GuildWarBattleStatus.Fighting");
				GuildWarModule.Ins.battleStatus.setValue(routeInfo.index, GuildWarBattleStatus.Fighting);
			}
		});
	}
}
