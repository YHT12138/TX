import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GrayEffect } from "../../../extension/components/GrayEffect";
import { GameSpine } from "../../../extension/game/GameSpine";
import { UsePropBySort_Bag_C2S } from "../../../proxy/proto/BagProto";
import { BagProxy } from "../../../proxy/proxy/BagProxy";
import { BagModule } from "../../bag/BagModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { RewardList } from "../../common/entites/base/RewardList";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { ICrystalUseParams } from "../types/CrystalTowerType";
import { CrystalTowerBigItemVo } from "../vos/CrystalTowerBigItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class CrystalTowerBigItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Label)
	num_lb: cc.Label = undefined;

	@property(CommonButtonComponent)
	open_btn: CommonButtonComponent = undefined;

	@property(cc.Label)
	name_lb: cc.Label = undefined;

	@property(cc.RichText)
	desc_lb: cc.RichText = undefined;

	@property(GameSpine)
	crystal_model: GameSpine = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: CrystalTowerBigItemVo;
	public get data(): CrystalTowerBigItemVo {
		return this._data;
	}
	public set data(data: CrystalTowerBigItemVo) {
		this._data = data;
		this._dirty = true;
	}

	// 连开时点太快会触发界面关闭，因此限制连点速度
	private _lastClickTime: number = 0;

	protected onLoad(): void {}

	onEnable() {
		this.open_btn.addListener(BtnEventType.OnTouchTap, this._onOpenBtnTouchEndHandler, this);
		this._lastClickTime = new Date().getTime();
	}

	private _isRegister: boolean = false;

	update() {
		if (this._dirty) {
			this._dirty = false;

			let boxLoader: IEntityDataLoader = this.data.cfg.costs.entites.get(0);

			// 注册道具变化事件监听
			if (!this._isRegister) {
				this._isRegister = true;
				BagModule.Ins.addItemListen(boxLoader.code, this._boxUpdateHandler, this);
			}

			this.crystal_model.source = `crystal_tower/spine/commom_shuijing_0${this.data.cfg.code}/commom_shuijing_0${this.data.cfg.code}`;

			if (!this._baoPlaying) {
				this.crystal_model.timeScale = 1;
				this.crystal_model.play("daiji", true, true);
			}

			if (boxLoader.hasNum) {
				this.open_btn.node.getComponent(GrayEffect).enabled = false;
				let btnStr = boxLoader.hasNum > 10 ? 10 : boxLoader.hasNum + "";
				this.open_btn.label.string = i18n`开启${btnStr}个`;
				this.num_lb.string = `x${boxLoader.hasNum}`;
				this.open_btn.node.active = true;
			} else {
				this.open_btn.node.getComponent(GrayEffect).enabled = true;
				this.open_btn.label.string = i18n("没有魂火");
				this.num_lb.string = `x0`;
				this.open_btn.node.active = false;
			}

			this.name_lb.string = boxLoader.name;
			this.desc_lb.string = this.data.cfg.desc;
		}
	}

	onDisable() {
		if (this.data) {
			let boxLoader: IEntityDataLoader = this.data.cfg.costs.entites.get(0);
			BagModule.Ins.removeItemListen(boxLoader.code, this._boxUpdateHandler, this);
		}

		this.open_btn.removeListener(BtnEventType.OnTouchTap, this._onOpenBtnTouchEndHandler, this);

		this._isRegister = false;

		this.crystal_model.setCompleteListener(null);

		this._baoPlaying = false;
	}

	protected onDestroy(): void {}

	private _onOpenBtnTouchEndHandler() {
		let curTime = new Date().getTime();
		let clickTimeTap = curTime - this._lastClickTime;
		if (clickTimeTap < 300) {
			console.log("点太快了");
			return;
		}

		this._lastClickTime = curTime;

		let boxLoader: IEntityDataLoader = this.data.cfg.costs.entites.get(0);
		if (!boxLoader.hasNum) {
			PopMgr.Ins.show(i18n("暂无魂火"));
			return;
		}

		let s2c = new UsePropBySort_Bag_C2S();
		s2c.code = boxLoader.code;
		s2c.num = boxLoader.hasNum > 10 ? 10 : boxLoader.hasNum;
		let extPramas: ICrystalUseParams = {
			isUseCrystal: true,
			rewardCallback: this.rewardCallback.bind(this),
			useCount: s2c.num,
			useItemCode: s2c.code,
		};
		BagProxy.Ins.UsePropBySortRequest(s2c, [extPramas]);
	}

	private _baoPlaying: boolean = false;
	private rewardCallback(rewards: RewardList, useCount: number, useItemCode: number): void {
		this._baoPlaying = true;
		this.data.rewardCallback(rewards, useCount, useItemCode);

		let self = this;
		let playTime = 0;
		this.crystal_model.timeScale = 1.5;
		this.crystal_model.setCompleteListener(() => {
			if (playTime < 1) {
				playTime++;
				return;
			}

			self.crystal_model.setCompleteListener(() => {
				self.crystal_model.setCompleteListener(null);
				this.crystal_model.timeScale = 1;
				this.crystal_model.play("daiji", true, true);
			});
			self.crystal_model.play("bao2", false, true);
		});
		this.crystal_model.play("bao1", true, true);
	}

	private _boxUpdateHandler() {
		this._dirty = true;
	}
}
