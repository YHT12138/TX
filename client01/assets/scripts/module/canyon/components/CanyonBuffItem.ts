import { BaseComponent } from "../../../extension/components/BaseComponent";
import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CanyonBuffItemVo } from "../vos/CanyonBuffItemVo";

const { ccclass, property } = cc._decorator;

@ccclass
export class CanyonBuffItem extends BaseComponent implements IListItem {
	private readonly START_POS = cc.v2(0, -310);

	@property(GameSprite)
	public bg: GameSprite = undefined;
	@property(cc.Node)
	public choose_eff: cc.Node = undefined;
	@property(GameSprite)
	public buff_icon: GameSprite = undefined;
	@property(cc.Label)
	public buff_name_lb: cc.Label = undefined;
	@property(cc.Label)
	public buff_desc_lb: cc.Label = undefined;

	public index: number;
	// 数据
	private _data: CanyonBuffItemVo;
	// 脏数据标志
	private _dirty: boolean;

	public get data(): CanyonBuffItemVo {
		return this._data;
	}

	public set data(data: CanyonBuffItemVo) {
		this._data = data;
		this._dirty = true;
	}

	// 选中
	public set isSelect(isSelect: boolean) {
		if (isSelect) {
			this.choose_eff && (this.choose_eff.active = true);
			this._selectStatusAni(1.05);
		} else {
			this.choose_eff && (this.choose_eff.active = false);
			this._selectStatusAni(1);
		}
		this.data.isSelect = isSelect;
	}
	public get isSelect(): boolean {
		return this.data.isSelect;
	}

	onLoad() {
		this.choose_eff && (this.choose_eff.active = false);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			let skillCfg = SkillBaseLO.get(this._data.info.id);

			if (!skillCfg) {
				this.logWarning("找不到技能配置");
				return;
			}

			this.buff_desc_lb.string = skillCfg.desc;
			this.buff_name_lb.string = skillCfg.name;
			this.buff_icon.source = ResPathUtils.getShuzhiPath(`skill/${skillCfg.iconName}`)
			if (skillCfg.level == 1) {
				this.bg.source = "canyon/ui/swz_img_bfk2";
			} else if (skillCfg.level == 2) {
				this.bg.source = "canyon/ui/swz_img_bfk1";
			} else {
				this.bg.source = "canyon/ui/swz_img_bfk3";
			}
		}
	}

	public onEnable(): void {
		this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
	}

	public onDisable(): void {
		this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
		if (this.tw) {
			this.tw.stop();
			this.tw = undefined;
		}
	}

	public reset() {
		if (this.tw) {
			this.tw.stop();
			this.tw = undefined;
		}

		this.choose_eff && (this.choose_eff.active = false);
		this.node.scale = 0;
		this.node.rotation = -90;
		this.node.opacity = 100;
		this.node.setPosition(this.START_POS);
	}

	private tw: cc.Tween = undefined;
	private _selectStatusAni(scale: number) {
		this.tw = cc.tween(this.node).to(0.2, { scale: scale }, { easing: cc.easing.circOut }).start();
	}

	private _onClick(): void {
		if (this.data.isSelect) {
			return;
		}
		this.node.emit(ListEvent.ListItemTouched, this);
	}
}
