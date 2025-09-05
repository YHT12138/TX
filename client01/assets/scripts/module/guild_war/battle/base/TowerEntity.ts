import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { GuidlWarResMapCfg, GuildWarBattleStatus } from "../../types/GuildWarType";
import { TowerEntityVo } from "../../vos/TowerEntityVo";
import { TowerFSM } from "../fsm/TowerFSM";
import { GuildWarBattleMgr } from "../GuildWarBattleMgr";
import { BaseGuildWarEntity } from "./BaseGuildWarEntity";

export class TowerEntity extends BaseGuildWarEntity<TowerEntityVo> {
	// 防御塔特效
	private _eff: GameSpine;
	// 防御塔贴图
	private _texture: GameSprite;
	// 状态管理器
	private _fsm: TowerFSM = null;

	public init(parent: cc.Node, vo: TowerEntityVo, mgr: GuildWarBattleMgr): void {
		this._root = mgr.createNode(vo.name, 0.5, 0);
		this._texture = this._root.addComponent(GameSprite);

		let effNode = mgr.createNode(`${vo.name}_eff`);
		effNode.y = vo.effOffsetY;
		this._eff = effNode.addComponent(GameSpine);

		this._root.addChild(effNode);

		super.init(parent, vo, mgr);

		// 初始化状态
		this._fsm = new TowerFSM();
		this._fsm.setState(vo.status, this);
	}

	/**
	 * 播放防御塔特效
	 * @param effRes
	 * @param isLoop
	 * @param reset
	 * @param callback
	 * @returns
	 */
	public playEff(effRes: GuidlWarResMapCfg, isLoop: boolean, reset: boolean, callback: () => void = null) {
		if (!this._eff) {
			return;
		}

		this._eff.source = effRes.path;
		this._eff.play(effRes.name, isLoop, reset);
		this._eff.setCompleteListener(() => {
			this._eff.setCompleteListener(null);
			callback && callback();
		});
	}

	/**
	 * 设置防御塔贴图
	 * @param textureRes
	 * @returns
	 */
	public setTexture(textureRes: string) {
		if (!this._texture) {
			return;
		}

		this._texture.source = textureRes;
	}

	/**
	 * 设置状态
	 * @param status
	 */
	public setState(status: GuildWarBattleStatus): void {
		if (this.vo.status == status) {
			return;
		}

		this.vo.status = status;
		this._fsm.setState(status, this);
	}
}
