import { IListItem } from "../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { UsePropBySort_Bag_C2S } from "../../../proxy/proto/BagProto";
import { BagProxy } from "../../../proxy/proxy/BagProxy";
import { BagModule } from "../../bag/BagModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { RewardList } from "../../common/entites/base/RewardList";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { ICrystalUseParams } from "../types/CrystalTowerType";
import { CrystalTowerListItemVo } from "../vos/CrystalTowerListItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class CrystalTowerListItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	crystal_bg_img: cc.Node = undefined;

	@property(cc.Label)
	num_lb: cc.Label = undefined;

	@property(GameButton)
	open_btn: GameButton = undefined;

	@property(cc.Label)
	name_lb: cc.Label = undefined;

	@property(cc.Label)
	open_num_lb: cc.Label = undefined;

	@property(cc.RichText)
	desc_lb: cc.RichText = undefined;

	@property(GameSprite)
	crystal_model: GameSprite = undefined;

	@property(CommonButtonComponent)
	help_btn: CommonButtonComponent = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: CrystalTowerListItemVo;
	public get data(): CrystalTowerListItemVo {
		return this._data;
	}
	public set data(data: CrystalTowerListItemVo) {
		this._data = data;
		this._dirty = true;
	}

	// 连开时点太快会触发界面关闭，因此限制连点速度
	private _lastClickTime: number = 0;

	protected onLoad(): void {}

	onEnable() {
		this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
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

			//屏蔽魂火动画
			//this.crystal_model.source = `crystal_tower/spine/commom_shuijing_0${this.data.cfg.code}/commom_shuijing_0${this.data.cfg.code}`;
			//this.crystal_model.play("daiji", true, true);
            this.crystal_model.source = `crystal_tower/ui/ui_atlas/sj_icon_shuijing${this.data.cfg.code}`;


			//this.crystal_bg_img.color = new cc.Color().fromHEX(HeroUtils.getHeroBgByColor(boxLoader.color));
			console.log(this.data.cfg.code)
			this.crystal_bg_img.getComponent(GameSprite).source = `crystal_tower/ui/ui_atlas/sj_img_shuijingdi${this.data.cfg.code}`

			if (boxLoader.hasNum > 0) {
				UIUtils.setGrey(this.open_btn.node, false);
				let btnStr = boxLoader.hasNum > 10 ? 10 : boxLoader.hasNum + "";
				this.open_num_lb.string = i18n`使用${btnStr}个`;
				this.num_lb.string = `x${boxLoader.hasNum}`;
			} else {
				UIUtils.setGrey(this.open_btn.node, true);
				this.open_num_lb.string = i18n("没有魂火");

				if (boxLoader.hasNum < 0) {
					this.num_lb.string = `${boxLoader.hasNum}`;
				} else {
					this.num_lb.string = `x0`;
				}
			}

			this.name_lb.string = boxLoader.name;
			this.name_lb.node.color = new cc.Color().fromHEX(COLOR_2_FONT_COLOR[boxLoader.color]);
			this.desc_lb.string = this.data.cfg.desc;
		}
	}

	onDisable() {
		if (this.data) {
			let boxLoader: IEntityDataLoader = this.data.cfg.costs.entites.get(0);
			BagModule.Ins.removeItemListen(boxLoader.code, this._boxUpdateHandler, this);
		}

		this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.open_btn.removeListener(BtnEventType.OnTouchTap, this._onOpenBtnTouchEndHandler, this);

		this._isRegister = false;
	}

	protected onDestroy(): void {}

	private _onHelpBtnTouchEndHandler() {
		let vo: CommonRulerHelperViewVo = {
			// moduleId: MODULE_Common_Enum.CrystalTower,
			content: JSON.parse(this.data.cfg.crystalContent),
			worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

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

	private rewardCallback(rewards: RewardList, useCount: number, useItemCode: number): void {
		this.data.rewardCallback(rewards, useCount, useItemCode);
	}

	private _boxUpdateHandler() {
		this._dirty = true;
	}
}
