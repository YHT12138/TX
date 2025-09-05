import { BaseLog } from "../../../../extension/log/BaseLog";
import { GuidlWarResMap, GuildTowerType, GuildWarBattleStatus } from "../../types/GuildWarType";
import { TowerEntity } from "../base/TowerEntity";
import { IEntityState } from "./IEntityState";

export abstract class BaseTowerState extends BaseLog implements IEntityState {
	// 资源路径配置
	protected static ResMap: GuidlWarResMap = {
		[0]: {
			[GuildTowerType.Normal]: {
				UI_Broken: { name: "gj_img_lanshuijing3", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing3" }, // 废蓝塔
				UI_Normal: { name: "gj_img_lanta", path: "guild_war/ui/ui_atlas/gj_img_lanta" }, // 蓝塔

				EFF_Burn: { name: "ui_feixuranshao_1", path: "guild_war/spine/eff/ui_feixuranshao_1" },
				EFF_Halation: { name: "ui_fangyutaguangyun_lang", path: "guild_war/spine/eff/ui_fangyutaguangyun_lang" },
				EFF_Boom: { name: "ui_fangyutabaoza_lang", path: "guild_war/spine/eff/ui_fangyutabaoza_lang" },
			},
			[GuildTowerType.Highland]: {
				UI_Broken: { name: "gj_img_lanshuijing2", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing2" }, // 废蓝魂火
				UI_Normal: { name: "gj_img_lanshuijing", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing" }, // 蓝魂火

				EFF_Burn: { name: "ui_feixuranshao_1", path: "guild_war/spine/eff/ui_feixuranshao_1" },
				EFF_Halation: { name: "ui_shuijingguangyun_lang", path: "guild_war/spine/eff/ui_shuijingguangyun_lang" },
				EFF_Boom: { name: "ui_shuijingbaoza_lang", path: "guild_war/spine/eff/ui_shuijingbaoza_lang" },
			}
		},
		[1]: {
			[GuildTowerType.Normal]: {
				UI_Broken: { name: "gj_img_hongshuijing3", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing3" }, // 废红塔
				UI_Normal: { name: "gj_img_hongta", path: "guild_war/ui/ui_atlas/gj_img_hongta" }, // 红塔

				EFF_Burn: { name: "ui_feixuranshao_1", path: "guild_war/spine/eff/ui_feixuranshao_1" },
				EFF_Halation: { name: "ui_fangyutaguangyun_hong", path: "guild_war/spine/eff/ui_fangyutaguangyun_hong" },
				EFF_Boom: { name: "ui_fangyutabaoza_hong", path: "guild_war/spine/eff/ui_fangyutabaoza_hong" },
			},
			[GuildTowerType.Highland]: {
				UI_Broken: { name: "gj_img_hongshuijing2", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing2" }, // 废红魂火
				UI_Normal: { name: "gj_img_hongshuijing", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing" }, // 红魂火

				EFF_Burn: { name: "ui_feixuranshao_1", path: "guild_war/spine/eff/ui_feixuranshao_1" },
				EFF_Halation: { name: "ui_shuijingguangyun_hong", path: "guild_war/spine/eff/ui_shuijingguangyun_hong" },
				EFF_Boom: { name: "ui_shuijingbaoza_hong", path: "guild_war/spine/eff/ui_shuijingbaoza_hong" },
			}
		}
	};
	// 状态是否执行结束
	public isComplete: boolean = false;
	// 灯塔实体对象
	protected _entity: TowerEntity = undefined;

	/**
	 * 进入状态
	 * @param entity
	 */
	public abstract enter(entity: TowerEntity): void;

	/**
	 * 退出状态
	 */
	public abstract exit(): void;

	/**
	 * 获取当前状态枚举
	 */
	public abstract getStateEnum(): GuildWarBattleStatus;

	/**
	 * 销毁
	 */
	public dispose(): void {
		this._entity = null;
		this.isComplete = false;
	}
}
