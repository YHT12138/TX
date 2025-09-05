/*
 * @Author: yg
 * @Date: 2023/07/05
 * @Description: 试炼boss选择boss界面boss item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { HeroProfessionType_Hero_Enum } from "../../../proxy/proto/HeroProto";

const { ccclass, property } = cc._decorator;

export interface IProfBossSelectBossViewBossItemData {
    isSelect: boolean;
    limitProf: HeroProfessionType_Hero_Enum[];
    bossName: string;
    bossImg: string;
    index: number;
}

@ccclass
export class ProfBossSelectBossViewBossItem extends BaseComponent implements IListItem {
    private readonly START_POS = cc.v2(0, -310);

	@property(cc.Node)
	public chooseEffectNode: cc.Node = undefined;
	@property(GameSprite)
	public bossImg: GameSprite = undefined;
	@property(cc.Label)
	public bossName: cc.Label = undefined;
	@property(cc.Label)
	public limitProf: cc.Label = undefined;

	public index: number;
	// 数据
	private _data: IProfBossSelectBossViewBossItemData;
	// 脏数据标志
	private _dirty: boolean;

	public get data(): IProfBossSelectBossViewBossItemData {
		return this._data;
	}

	public set data(data: IProfBossSelectBossViewBossItemData) {
		this._data = data;
		this._dirty = true;
	}

	// 选中
	public set isSelect(isSelect: boolean) {
		if (isSelect) {
			this.chooseEffectNode && (this.chooseEffectNode.active = true);
			this._selectStatusAni(1.05);
		} else {
			this.chooseEffectNode && (this.chooseEffectNode.active = false);
			this._selectStatusAni(1);
		}
		this.data.isSelect = isSelect;
	}
	public get isSelect(): boolean {
		return this.data.isSelect;
	}

	onLoad() {
		this.chooseEffectNode && (this.chooseEffectNode.active = false);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

            let data = this.data;
			this.bossName.string = data.bossName;
			this.bossImg.source = data.bossImg;
            let limitProfStr = '';
            data.limitProf.forEach((pfor, index, arr) => {
                limitProfStr += `${PROFESSION_CONFIG[pfor]?.name ?? 'error'}${index < (arr.length - 1) ? '、' : ''}`;
            })
			this.limitProf.string = limitProfStr;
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

		this.chooseEffectNode && (this.chooseEffectNode.active = false);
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