/*
* @Descripttion:
* @version:
* @Author: Jopix
* @Date: 2021-07-15 11:10:07
* @LastEditors: yf
* @LastEditTime: 2022-03-18 10:58:33
*/
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../../proxy/proto/PropertyProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { touchGoldModule } from "../../touchGold/touchModule";
import { touchGoldEventType } from "../../touchGold/types/touchGoldEventTypes";
import { IEntityData } from "../entites/base/IEntityData";
import { EntityDataLoader } from "../entites/EntityDataLoader";
import { EntityActionType } from "../entites/types/EntityActionType";
import { RESOURCE_BAR_WAY_CONFIG } from "./ResourceBarConfig";

const { ccclass, property } = cc._decorator;

export interface IResourseBarItemData {
	type: number;
	code: number;
	num?: number;
	showHave?: boolean;
	showEnough?: boolean;
	clickFunc?: () => void;
}

@ccclass
export class ResourseBarItemComponent extends BaseComponent {
	@property(GameSprite)
	spriteIcon: GameSprite = undefined;

	@property(cc.RichText)
	labelNum: cc.RichText = undefined;

	@property(GameButton)
	buttonAdd: GameButton = undefined;

	@property(GameSprite)
	red: GameSprite = undefined;

	@property({ tooltip: "数量不足时文字颜色" })
	notEnoughColor?: cc.Color = undefined;
	private _souceLabelColor: cc.Color = cc.Color.WHITE;

	private _data: IResourseBarItemData;

	onLoad(): void {
		if (this.spriteIcon) {
			this.spriteIcon.genMipmaps = true;
		}
		if (this.labelNum != null) {
			this._souceLabelColor = this.labelNum.node.color;
		}
	}

	setData(data: IResourseBarItemData) {
		this.removeEvent(this._data);
		this._data = data;
		this._updateData();
		this.addEvent(this._data);
	}

	private _updateData() {
		if (this._data) {
			this.updateRedPoint()
			let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this._data.type, this._data.code);
			let icon = loader.icon;
			let num = 0;
			if (this._data.num == null || this._data.num == undefined) {
				num = loader.hasNum;
			} else {
				num = this._data.num;
			}
			EntityDataLoader.Ins.returnDataLoader(loader);
			this.spriteIcon.source = icon;
			console.log("spriteIcon ",icon)
			// this.labelNum.string = `${NumberFormatUtils.formatNumStyle1(num)}`;
			// if (this._data.needShowHave) {
			//     this.labelNum.string += `/${NumberFormatUtils.formatNumStyle1(loader.hasNum)}`;
			// }
			let textHave = "";
			let textNeed = "";
			textNeed = `${NumberFormatUtils.formatNumStyle1(num)}`;
			if (this._data.showHave) {
				textHave = `${NumberFormatUtils.formatNumStyle1(loader.hasNum)}`;
				textNeed = "/" + textNeed;
			}

			let showEnough = this._data.showEnough == undefined ? this._data.showHave : this._data.showEnough;
			if (showEnough) {
				let color = loader.hasNum >= num ? "86feec" : "ff5c73";
				textHave = `<color=#${color}>${textHave}</c>`;
			}
			this.labelNum.string = `${textHave}${textNeed}`;

			if (this.notEnoughColor) {
				if (loader.hasNum < this._data.num) {
					this.labelNum.node.color = this.notEnoughColor
				} else {
					this.labelNum.node.color = this._souceLabelColor;
				}
			} else {
				this.labelNum.node.color = this._souceLabelColor;
			}
			this.buttonAdd.node.active = this._data.clickFunc ? true : false;
		}
	}


	private updateRedPoint() {
		if (this._data.code == EPropertyType_Property_Enum.EPropertyTypeGold
			&& this._data.clickFunc
			&& touchGoldModule.Ins.info?.freeTimes > 0
			&& UnlockMgr.Ins.checkPass(MODULE_Common_Enum.TouchGoldHand, false).allow
		) {
			// let pos = new cc.Vec3(15, 10.5)
			if (this.red != null) {
				this.red.node.active = true;
			} else {
				NoticeMgr.Ins.addNoticeImg(this.buttonAdd.node, new cc.Vec3(15, 10.5), 0.5);
			}
			// 

		}
		else {
			// NoticeMgr.Ins.removeNoticeImg(this.buttonAdd.node);
			if (this.red != null) {
				this.red.node.active = false;
			} else {
				NoticeMgr.Ins.removeNoticeImg(this.buttonAdd.node);
			}

		}
	}

	public onClick() {
		if (this._data && this._data.clickFunc) {
			this._data.clickFunc();
		} else if (this._data) {
			let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this._data.type, this._data.code);
			let vec4
			if (this.node.parent) {
				let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
				vec4 = new cc.Vec4(worldPos.x, worldPos.y, 100, 50);
			}
			loader.showDetails(EntityActionType.Detial, vec4)
		}
	}

	private _dataChange() {
		this._updateData();
	}

	private addEvent(data: IEntityData) {

		if (data) {
			let type = data.type
			let code = data.code
			if (RESOURCE_BAR_WAY_CONFIG[type] && RESOURCE_BAR_WAY_CONFIG[type][code]) {
				RESOURCE_BAR_WAY_CONFIG[type][code].removeEvent(this, this._dataChange);
				RESOURCE_BAR_WAY_CONFIG[type][code].addEvent(this, this._dataChange);
			}
		}
	}

	private removeEvent(data: IEntityData) {
		if (data) {
			let type = data.type
			let code = data.code
			if (RESOURCE_BAR_WAY_CONFIG[type] && RESOURCE_BAR_WAY_CONFIG[type][code]) {
				RESOURCE_BAR_WAY_CONFIG[type][code].removeEvent(this, this._dataChange);
			}
		}
	}

	protected onEnable(): void {
		// this.buttonAdd.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this)
		this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this)
		touchGoldModule.Ins.addListener(touchGoldEventType.updateInfo, this.updateRedPoint, this)
	}

	protected onDisable(): void {
		// this.buttonAdd.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this)
		this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this)
		touchGoldModule.Ins.removeListener(touchGoldEventType.updateInfo, this.updateRedPoint, this)
		this.removeEvent(this._data);
	}

}
