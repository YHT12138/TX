import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameSpine } from "../../../extension/game/GameSpine";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { CanyonMagicalListItemVo } from "../vos/CanyonMagicalListItemVo";

const colorMap2EffName = [
	{
		cx: "ui_hdxsb_cx_l",
		xh: "ui_hdxsb_xh_l",
		js: "ui_hdxsb_js_l",
	},
	{
		cx: "ui_hdxsb_cx_z",
		xh: "ui_hdxsb_xh_z",
		js: "ui_hdxsb_js_z",
	},
	{
		cx: "ui_hdxsb_cx_c",
		xh: "ui_hdxsb_xh_c",
		js: "ui_hdxsb_js_c",
	},
	{
		cx: "ui_hdxsb_cx_h",
		xh: "ui_hdxsb_xh_h",
		js: "ui_hdxsb_js_h",
	},
	{
		cx: "ui_hdxsb_cx_j",
		xh: "ui_hdxsb_xh_j",
		js: "ui_hdxsb_js_j",
	},
];

const { ccclass, property } = cc._decorator;
@ccclass
export class CanyonMagicalListItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	baseItemNode: cc.Node = undefined;
	@property(GameSpine)
	cxEff: GameSpine = undefined;
	@property(GameSpine)
	xhEff: GameSpine = undefined;
	@property(GameSpine)
	jsEff: GameSpine = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: CanyonMagicalListItemVo;
	public get data(): CanyonMagicalListItemVo {
		return this._data;
	}
	public set data(data: CanyonMagicalListItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private baseItem: BaseItem = undefined;
	private timer: number = 0;

	protected onLoad(): void {
		this.baseItem = this.baseItemNode.getComponent(BaseItem);
		this.baseItem.touchEnable = true
		this.baseItem.actionType = EntityActionType.Detial_Magic
	}

	onEnable() {
		this.baseItemNode.active = false;
		this.baseItem.isShowNameLabel = true
		this.baseItem.itemNameBg = "resources/ui/common/common/common_img_heisedik.png"
		this.cxEff.node.opacity = 0;
		this.xhEff.node.opacity = 0;
		this.jsEff.node.opacity = 0;
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			let itemData: IEntityData = {
				type: this._data.rewardInfo.type,
				code: this._data.rewardInfo.code,
				num: this._data.rewardInfo.num,
				uuid: this._data.rewardInfo.uuid,
			};

			let loader = EntityDataLoader.Ins.getDataLoader(itemData);
			this.baseItem.data = itemData;

			// 2024年8月6日 屏蔽特效

			this.forceEndEffect();
			//this.baseItem.level.node.active = false

			// let resPath = "canyon/spine/";
			// let effRes = colorMap2EffName[loader.color - 3];
			// if (!effRes) {
			// 	effRes = colorMap2EffName[colorMap2EffName.length - 1];
			// }

			// this.cxEff.source = `${resPath}${effRes.cx}/${effRes.cx}`;
			// this.xhEff.source = `${resPath}${effRes.xh}/${effRes.xh}`;
			// this.xhEff.node.opacity = 0;
			// this.jsEff.source = `${resPath}${effRes.js}/${effRes.js}`;
			// this.jsEff.node.opacity = 0;

			// let self = this;
			// this.timer = TimeMgr.Ins.callLater(this._data.delay, () => {
			// 	this.cxEff.node.opacity = 255;
			// 	this.cxEff.play(effRes.cx, false, true);
			// 	this.cxEff.setCompleteListener(() => {
			// 		self.cxEff.setCompleteListener(null);
			// 		self.cxEff.node.opacity = 0;

			// 		let loopTime = 0;
			// 		self.xhEff.node.opacity = 255;
			// 		self.xhEff.play(effRes.xh, true, true);
			// 		self.xhEff.setCompleteListener(() => {
			// 			loopTime--;
			// 			if (loopTime < 0) {
			// 				self.xhEff.setCompleteListener(null);
			// 				self.xhEff.node.opacity = 0;

			// 				self.jsEff.node.opacity = 255;
			// 				self.jsEff.play(effRes.js, false, true);
			// 				self.jsEff.setCompleteListener(() => {
			// 					self.jsEff.setCompleteListener(null);
			// 					self.jsEff.node.opacity = 0;

			// 					cc.tween(self.baseItemNode).set({ active: true, opacity: 0 }).call(() => {
			// 						self.baseItem.level.node.active = false

			// 					}).to(0.3, { opacity: 255 }).start();
			// 				});
			// 			}
			// 		});
			// 	});
			// });
		}
	}


	forceEndEffect() {
		this.cxEff.clearTracks()
		this.xhEff.clearTracks()
		this.jsEff.clearTracks()
		this.cxEff.node.opacity = 0
		this.xhEff.node.opacity = 0
		this.jsEff.node.opacity = 0
		this.baseItemNode.active = true
		this.baseItemNode.opacity = 255
		this.baseItem.level.node.active = false
	}

	onDisable() {
		this.baseItemNode.active = false;
		this.cxEff.node.opacity = 0;
		this.xhEff.node.opacity = 0;
		this.jsEff.node.opacity = 0;

		this.cxEff.setCompleteListener(null);
		this.xhEff.setCompleteListener(null);
		this.jsEff.setCompleteListener(null);

		// if (this.timer > 0) {
		// 	TimeMgr.Ins.remove(this.timer);
		// 	this.timer = 0;
		// }

		this.baseItemNode.stopAllActions();
	}

	protected onDestroy(): void { }
}
