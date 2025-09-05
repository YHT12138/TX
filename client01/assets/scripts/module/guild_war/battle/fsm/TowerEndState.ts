import { GuidlWarResMapCfg, GuildWarBattleStatus } from "../../types/GuildWarType";
import { TowerEntityVo } from "../../vos/TowerEntityVo";
import { TowerEntity } from "../base/TowerEntity";
import { BaseTowerState } from "./BaseTowerState";

export class TowerEndState extends BaseTowerState {

	/**
	 * 进入该状态时
	 * @param entity
	 */
	public enter(entity: TowerEntity): void {
		this._entity = entity;
		let vo = entity.vo as TowerEntityVo;

		if (vo.isWin) {
			/////////////////////// 贴图相关 //////////////////////////
			let textureResCfg: GuidlWarResMapCfg = BaseTowerState.ResMap[vo.team][vo.towerType].UI_Normal;;
			this._entity.setTexture(textureResCfg.path);

			/////////////////////// 特效相关 //////////////////////////
			let effResCfg: GuidlWarResMapCfg = BaseTowerState.ResMap[vo.team][vo.towerType].EFF_Halation;
			this._entity.playEff(effResCfg, true, true);

			this._playComplete()
		} else {
			/////////////////////// 贴图相关 //////////////////////////
			let textureResCfg: GuidlWarResMapCfg = BaseTowerState.ResMap[vo.team][vo.towerType].UI_Broken;;
			this._entity.setTexture(textureResCfg.path);

			/////////////////////// 特效相关 //////////////////////////
			let effResCfg: GuidlWarResMapCfg = BaseTowerState.ResMap[vo.team][vo.towerType].EFF_Boom;
			this._entity.playEff(effResCfg, false, true, this._playComplete.bind(this));
		}
	}

	/**
	 * 爆炸特效播放完毕
	 */
	private _playComplete() {
		this.isComplete = true;
		// 切换状态
		this._entity.setState(GuildWarBattleStatus.Over);
	}

	/**
	 * 退出该状态时
	 */
	public exit(): void { }

	/**
	 * 获取状态枚举
	 * @returns
	 */
	public getStateEnum(): GuildWarBattleStatus {
		return GuildWarBattleStatus.FightEnd;
	}

}
