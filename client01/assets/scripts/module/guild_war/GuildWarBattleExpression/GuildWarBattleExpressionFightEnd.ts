import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { RoleSpine } from "../../../extension/game/RoleSpine";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { RouteBattleRecord_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";
import { GuildWarMainView } from "../GuildWarMainView";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarBattleStatus } from "../types/GuildWarType";
import { GuildWarBattleExpression } from "./GuildWarBattleExpression";

// // 测试代码
// const ResMap = {
// 	gj_img_hongshuijing: { name: "gj_img_hongshuijing", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing" },
// 	gj_img_hongshuijing2: { name: "gj_img_hongshuijing2", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing2" },
// 	gj_img_hongshuijing3: { name: "gj_img_hongshuijing3", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing3" },
// 	gj_img_hongta: { name: "gj_img_hongta", path: "guild_war/ui/ui_atlas/gj_img_hongta" },
// 	gj_img_lanshuijing: { name: "gj_img_lanshuijing", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing" },
// 	gj_img_lanshuijing2: { name: "gj_img_lanshuijing2", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing2" },
// 	gj_img_lanshuijing3: { name: "gj_img_lanshuijing3", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing3" },
// 	gj_img_lanta: { name: "gj_img_lanta", path: "guild_war/ui/ui_atlas/gj_img_lanta" },
// 	gj_img_hongdian1: { name: "gj_img_hongdian1", path: "guild_war/ui/ui_atlas/gj_img_hongdian1" }, // 分数红亮点
// 	gj_img_hongdian2: { name: "gj_img_hongdian2", path: "guild_war/ui/ui_atlas/gj_img_hongdian2" }, // 分数红底
// 	gj_img_landian1: { name: "gj_img_landian1", path: "guild_war/ui/ui_atlas/gj_img_landian1" }, // 分数蓝亮点
// 	gj_img_landian2: { name: "gj_img_landian2", path: "guild_war/ui/ui_atlas/gj_img_landian2" }, // 分数蓝底

// 	ui_fangyutaguangyun_lang: { name: "ui_fangyutaguangyun_lang", path: "guild_war/spine/eff/ui_fangyutaguangyun_lang" },
// 	ui_fangyutaguangyun_hong: { name: "ui_fangyutaguangyun_hong", path: "guild_war/spine/eff/ui_fangyutaguangyun_hong" },
// 	ui_feixuranshao_1: { name: "ui_feixuranshao_1", path: "guild_war/spine/eff/ui_feixuranshao_1" },
// 	ui_shuijingguangyun_hong: { name: "ui_shuijingguangyun_hong", path: "guild_war/spine/eff/ui_shuijingguangyun_hong" },
// 	ui_shuijingguangyun_lang: { name: "ui_shuijingguangyun_lang", path: "guild_war/spine/eff/ui_shuijingguangyun_lang" },
// 	ui_fangyutabaoza_hong: { name: "ui_fangyutabaoza_hong", path: "guild_war/spine/eff/ui_fangyutabaoza_hong" },
// 	ui_fangyutabaoza_lang: { name: "ui_fangyutabaoza_lang", path: "guild_war/spine/eff/ui_fangyutabaoza_lang" },
// 	ui_shuijingbaoza_hong: { name: "ui_shuijingbaoza_hong", path: "guild_war/spine/eff/ui_shuijingbaoza_hong" },
// 	ui_shuijingbaoza_lang: { name: "ui_shuijingbaoza_lang", path: "guild_war/spine/eff/ui_shuijingbaoza_lang" },
// };

export class GuildWarBattleExpressionFightEnd extends GuildWarBattleExpression {
	play(view: GuildWarMainView, route?: number): void {
		let routeMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };

		let routeName = routeMap2Name[route];

		let indexArr: number[] = this.RouteModel[routeMap2Name[route]];
		let posArr: cc.Vec2[] = this.EntityPos[routeMap2Name[route]];

		let model_l: RoleSpine = view[`model_0${indexArr[0]}`];
		let model_r: RoleSpine = view[`model_0${indexArr[1]}`];

		let routeInfo: RouteBattleRecord_GuildWar_S2C = GuildWarModule.Ins.getRouteBattleRecordByRouteIndex(route);
		if (routeInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
			let time01 = cc.Vec2.distance(posArr[2], posArr[3]) / this.MoveSpeed;
			let time02 = cc.Vec2.distance(posArr[3], posArr[5]) / this.MoveSpeed;

			let twL = cc
				.tween(model_l.node)
				.set({ x: posArr[2].x, y: posArr[2].y, angle: 0 })
				.call(() => {
					model_l.play("daiji", true, true);
				})
				.delay(0.2)
				.call(() => {
					model_l.play("paobu", true, true);
				})
				.to(time01, { x: posArr[3].x, y: posArr[3].y })
				.to(time02, { x: posArr[5].x, y: posArr[5].y })
				.call(() => {
					model_l.play("daiji", true, true);

					this._twList.remove(twL);
				})
				.start();

			this._twList.add(twL);

			let twR = cc
				.tween(model_r.node)
				.set({ x: posArr[3].x, y: posArr[3].y, angle: 0 })
				.to(
					this.FlyTime,
					{ x: this.FlyTargetPos[1].x, y: this.FlyTargetPos[1].y },
					{
						progress: (start, end, current, ratio) => {
							model_r.node.angle += this.RotateSpeed * ratio;
							return start + (end - start) * ratio;
						},
					}
				)
				.call(() => {
					this._twList.remove(twR);
				})
				.start();

			this._twList.add(twR);

			this._updateStatus(Math.max(time01, time02), route);

			// let ta_l: GameSprite = view[`ta_${routeName}_l`];
			// let ta_r: GameSprite = view[`ta_${routeName}_r`];

			// let score_l: GameSprite = view[`score_icon_l_0${route}`];
			// let score_r: GameSprite = view[`score_icon_r_0${route}`];
			// let score_l_eff: cc.Node = view[`score_icon_l_0${route}_eff`];
			// let score_r_eff: cc.Node = view[`score_icon_r_0${route}_eff`];

			// // 该路战斗已经结束
			// ta_l.source = ResMap.gj_img_lanta.path;
			// ta_r.source = ResMap.gj_img_hongshuijing3.path;

			// let eff_l = this._createEffNode(ResMap.ui_fangyutaguangyun_lang.path, `ta_${routeName}_l_eff`, view);
			// eff_l.play(ResMap.ui_fangyutaguangyun_lang.name, true, true);

			// let eff_r = this._createEffNode(ResMap.ui_fangyutabaoza_lang.path, `ta_${routeName}_r_eff`, view);
			// eff_r.play(ResMap.ui_fangyutabaoza_lang.name, false, true);
			// eff_r.setCompleteListener(() => {
			// 	eff_r.setCompleteListener(null);
			// 	eff_r = this._createEffNode(ResMap.ui_feixuranshao_1.path, `ta_${routeName}_r_eff`, view);
			// 	eff_r.play(ResMap.ui_feixuranshao_1.name, true, true);
			// });

			// score_l.source = ResMap.gj_img_landian1.path;
			// score_r.source = ResMap.gj_img_hongdian2.path;
			// score_l_eff.opacity = 255;
			// score_r_eff.opacity = 0;
		} else if (routeInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
			let twL = cc
				.tween(model_l.node)
				.set({ x: posArr[2].x, y: posArr[2].y, angle: 0 })
				.to(
					this.FlyTime,
					{ x: this.FlyTargetPos[0].x, y: this.FlyTargetPos[0].y },
					{
						progress: (start, end, current, ratio) => {
							model_l.node.angle += this.RotateSpeed * ratio;
							return start + (end - start) * ratio;
						},
					}
				)
				.call(() => {
					this._twList.remove(twL);
				})
				.start();

			this._twList.add(twL);

			let time01 = cc.Vec2.distance(posArr[3], posArr[2]) / this.MoveSpeed;
			let time02 = cc.Vec2.distance(posArr[2], posArr[0]) / this.MoveSpeed;

			let twR = cc
				.tween(model_r.node)
				.set({ x: posArr[3].x, y: posArr[3].y, angle: 0 })
				.call(() => {
					model_r.play("daiji", true, true);
				})
				.delay(0.2)
				.call(() => {
					model_r.play("paobu", true, true);
				})
				.to(time01, { x: posArr[2].x, y: posArr[2].y })
				.to(time02, { x: posArr[0].x, y: posArr[0].y })
				.call(() => {
					model_r.play("daiji", true, true);

					this._twList.remove(twR);
				})
				.start();

			this._twList.add(twR);

			this._updateStatus(Math.max(time01, time02), route);

			// // 测试代码
			// let ta_l: GameSprite = view[`ta_${routeName}_l`];
			// let ta_r: GameSprite = view[`ta_${routeName}_r`];

			// let score_l: GameSprite = view[`score_icon_l_0${route}`];
			// let score_r: GameSprite = view[`score_icon_r_0${route}`];
			// let score_l_eff: cc.Node = view[`score_icon_l_0${route}_eff`];
			// let score_r_eff: cc.Node = view[`score_icon_r_0${route}_eff`];

			// // 该路战斗已经结束
			// ta_l.source = ResMap.gj_img_lanshuijing3.path;
			// ta_r.source = ResMap.gj_img_hongta.path;

			// let eff_l = this._createEffNode(ResMap.ui_fangyutabaoza_lang.path, `ta_${routeName}_l_eff`, view);
			// eff_l.play(ResMap.ui_fangyutabaoza_lang.name, false, true);
			// eff_l.setCompleteListener(() => {
			// 	eff_l.setCompleteListener(null);
			// 	eff_l = this._createEffNode(ResMap.ui_feixuranshao_1.path, `ta_${routeName}_l_eff`, view);
			// 	eff_l.play(ResMap.ui_feixuranshao_1.name, true, true);
			// });

			// let eff_r = this._createEffNode(ResMap.ui_fangyutaguangyun_hong.path, `ta_${routeName}_r_eff`, view);
			// eff_r.play(ResMap.ui_fangyutaguangyun_hong.name, true, true);

			// score_l.source = ResMap.gj_img_landian2.path;
			// score_r.source = ResMap.gj_img_hongdian1.path;
			// score_l_eff.opacity = 0;
			// score_r_eff.opacity = 255;
		} else {
			let twL = cc
				.tween(model_l.node)
				.set({ x: posArr[2].x, y: posArr[2].y, angle: 0 })
				.to(
					this.FlyTime,
					{ x: this.FlyTargetPos[0].x, y: this.FlyTargetPos[0].y },
					{
						progress: (start, end, current, ratio) => {
							model_l.node.angle += this.RotateSpeed * ratio;
							return start + (end - start) * ratio;
						},
					}
				)
				.call(() => {
					this._twList.remove(twL);
				})
				.start();

			this._twList.add(twL);

			let twR = cc
				.tween(model_r.node)
				.set({ x: posArr[3].x, y: posArr[3].y, angle: 0 })
				.to(
					this.FlyTime,
					{ x: this.FlyTargetPos[1].x, y: this.FlyTargetPos[1].y },
					{
						progress: (start, end, current, ratio) => {
							model_r.node.angle += this.RotateSpeed * ratio;
							return start + (end - start) * ratio;
						},
					}
				)
				.call(() => {
					this._twList.remove(twR);
				})
				.start();

			this._twList.add(twR);

			this._updateStatus(this.FlyTime, route);
		}
	}

	private _updateStatus(delayDt: number, route: number) {
		let twDelay = cc
			.tween(this)
			.delay(delayDt)
			.call(() => {
				console.log("更新战斗状态  " + route + "  GuildWarBattleStatus.Over");
				GuildWarModule.Ins.battleStatus.setValue(route, GuildWarBattleStatus.Over);
				this._twList.remove(twDelay);
			})
			.start();
		this._twList.add(twDelay);
	}

	// /**
	//  * 测试代码
	//  * 获取特效
	//  * @param res
	//  * @returns
	//  */
	// private _createEffNode(res: string, nodeName: string, view): GameSpine {
	// 	let gs: GameSpine = view[nodeName];
	// 	gs.source = res;
	// 	return gs;
	// }
}
