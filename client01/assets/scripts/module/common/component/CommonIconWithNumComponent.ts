import { BaseComponent } from "../../../extension/components/BaseComponent";
import { EntityDataLoader } from "../entites/EntityDataLoader";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IListItem } from "../../../component/ui/list/ListView";
import { EntityActionType } from "../entites/types/EntityActionType";
const { ccclass, property } = cc._decorator;

export interface ICommonIconWithNumData {
	type?: number;
	code?: number;
	num?: number;
	typeCodeNum?: number[];
	showBackground?: boolean;
	showHave?: boolean;
	showEnough?: boolean;
	forceIcon?: string;
	/**拥有道具数量偏移，默认为0 */
	haveNumOffset?: number;
}

@ccclass
export class CommonIconWithNumComponent extends BaseComponent implements IListItem {
	@property(GameSprite)
	spriteIcon: GameSprite = undefined;

	@property(cc.RichText)
	labelNum: cc.RichText = undefined;

	@property(GameSprite)
	background: GameSprite = undefined;

	@property()
	touchEnable = false;

	public index: number;
	private _data: ICommonIconWithNumData;

	protected onLoad(): void {
		if (this.spriteIcon) {
			this.spriteIcon.genMipmaps = true;
		}
	}

	setData(data: ICommonIconWithNumData) {
		this._data = data;
		if (this._data) {
			let type = data.type || (data.typeCodeNum && data.typeCodeNum[0]);
			let code = data.code || (data.typeCodeNum && data.typeCodeNum[1]);
			let num = data.num == undefined ? data.typeCodeNum && data.typeCodeNum[2] : data.num;

			let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(type, code);
			let icon = loader.icon;
			let haveNumOffset = data.haveNumOffset ?? 0;
			let info = {
				haveNum: loader.hasNum + haveNumOffset,
				icon: this._data.forceIcon ? this._data.forceIcon : icon,
			};
			EntityDataLoader.Ins.returnDataLoader(loader);
			if (this.spriteIcon) {
				this.spriteIcon.source = info.icon;
			}
			if (this.background) {
				this.background.enabled = this._data.showBackground ? true : false;
			}

			let textHave = ""
			let textNeed = ""
			textNeed = `<outline color=#000000 width=1>${NumberFormatUtils.formatNumStyle1(num)}</outline>`
			if (data.showHave) {
				textHave = `<outline color=#000000 width=1>${NumberFormatUtils.formatNumStyle1(info.haveNum)}</outline>`;
				textNeed = "/" + textNeed
			}

			let showEnough = data.showEnough == undefined ? data.showHave : data.showEnough
			if (showEnough) {
				let color = info.haveNum >= num ? "86feec" : "ff5c73"
				textHave = `<color=#${color}><outline=#000000 width=1>${textHave}</outline></c>`
			}
			this.labelNum.string = textHave + textNeed
		}
	}

	set data(data: ICommonIconWithNumData) {
		this.setData(data);
	}

	getCostData() {
		if (this._data) {
			let data = this._data
			let type = data.type || (data.typeCodeNum && data.typeCodeNum[0]);
			let code = data.code || (data.typeCodeNum && data.typeCodeNum[1]);
			let num = data.num == undefined ? data.typeCodeNum && data.typeCodeNum[2] : data.num;
			return [type, code, num]
		}
	}

	private onClick() {
		if (!this.touchEnable) return
		
		let type = this._data.type || (this._data.typeCodeNum && this._data.typeCodeNum[0]);
		let code = this._data.code || (this._data.typeCodeNum && this._data.typeCodeNum[1]);
		let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(type, code);
		loader.showDetails(EntityActionType.Detial)
	}

	protected onEnable(): void {
		this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
	}

	protected onDisable(): void {
		this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
	}
}
