import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { RoleSpine } from "../../../extension/game/RoleSpine";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { BattleModule } from "../BattleModule";
import { BattleModuleEventType } from "../types/BattleModuleEventType";
import { BattleUtils } from "../utils/BattleUtils";
import { BattleBossDescViewVo } from "../vos/BattleBossDescViewVo";

@RefClass
export class BattleBossDescView extends BaseView {
	private readonly aotuCloseTime: number = 3000;
	private readonly mvoeDuration: number = 0.3;

	private desc_gp!: cc.Node;
	private bg_img!: cc.Node;
	private bottom_img!: cc.Node;
	private model!: RoleSpine;
	private hero_name_img: GameSprite;
	private name_gp!: cc.Node;
	private _twList: List<cc.Tween> = new List<cc.Tween>();
	private _closeTimer: NodeJS.Timeout = undefined;
	private _args: BattleBossDescViewVo;

	private lb_boss_name!: cc.Label;
	private lb_boss_desc!: cc.Label;

	constructor() {
		super();
		this.skinName = "battle/prefabs/view/battle_boss_desc_view";
		this.ignoreWidgetBottomAdjust = true;
		this.ignoreWidgetTopAdjust = true;
	}

	public init(root: cc.Node) {
		super.init(root);

		this.desc_gp = this.ResBase.getNode("desc_gp");
		this.bg_img = this.ResBase.getNode("bg_img");
		this.bottom_img = this.ResBase.getNode("bottom_img");
		this.model = this.ResBase.getComponent("model", RoleSpine);
		this.hero_name_img = this.ResBase.getComponent("hero_name_img", GameSprite);
		this.name_gp = this.ResBase.getNode("name_gp");

		this.lb_boss_name = this.ResBase.getComponent("lb_boss_name", cc.Label);
		this.lb_boss_desc = this.ResBase.getComponent("lb_boss_desc", cc.Label);

	}

	//在此处初始化界面数据
	public initRunData(args: BattleBossDescViewVo) {
		super.initRunData();
		this._args = args;
		let avCfg = BattleUtils.getAvatarCfg(args.code, EBattleType_Battle_Enum.EBattleTypeHangUpSystem);
		let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, args.code) as HeroDataLoader;
		this.model.source = ""
		if(avCfg.isMulTex == 1){
			this.model.qualityLevel = MODEL_QUALITY.HIGH;
		}else{
			this.model.qualityLevel = MODEL_QUALITY.NORMAL;
		}
		this.model.source = heroDataLoader.model;
		this.model.play("daiji", false, true);
		this.lb_boss_desc.string = heroDataLoader.desc;
		this.lb_boss_name.string = heroDataLoader.name;
	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	protected addEvents() {
		super.addEvents();
	}

	//移除监听 界面隐藏时就会调用
	protected removeEvents() {
		super.removeEvents();
	}

	private _delayTimer: NodeJS.Timeout = undefined;

	public updateView(args: BattleBossDescViewVo) {
		let bottomTw = cc
			.tween(this.bottom_img)
			.set({ x: -544 })
			.to(this.mvoeDuration, { x: -125 }, { easing: EaseUtils.GetEaseFun(EaseType.OutBack) })
			.start();
		this._twList.add(bottomTw);

		let modelTw = cc
			.tween(this.model.node)
			.set({ y: -600})
			.to(this.mvoeDuration, { y: -70 })
			.call(() => {
				let self = this;
				let shakeTw = UIUtils.shake(this.desc_gp, 1, 20, 5, 2);
				shakeTw.start();
				self._twList.add(shakeTw);
				self.model.node.scale = 1;
				let chTw = cc.tween(this.model.node)
				.to(0.16, { scaleY: 0.5}, { easing: EaseUtils.GetEaseFun(EaseType.InSine) })
				.to(0.16, { scaleY: 1.0}, { easing: EaseUtils.GetEaseFun(EaseType.OutSine) })
				.to(0.16, { scaleY: 0.7}, { easing: EaseUtils.GetEaseFun(EaseType.InSine) })
				.to(0.16, { scaleY: 1.0}, { easing: EaseUtils.GetEaseFun(EaseType.OutSine) })
				.call(()=>{
					self.model.play("gongji", false, true);
					self.model.setCompleteListener(() => {
						self.model.play("daiji", false, true);
						self.model.setCompleteListener(null);
					});
				})
				.start();
				self._twList.add(chTw);

				self._delayTimer = setTimeout(() => {
					this.close();
				}, self.aotuCloseTime);
			})
			.start();
		this._twList.add(modelTw);

		let bgTw = cc
			.tween(this.bg_img)
			.set({ x: 720 })
			.to(this.mvoeDuration, { x: 0 }, { easing: EaseUtils.GetEaseFun(EaseType.OutBack) })
			.start();
		this._twList.add(bgTw);

		let nameTw = cc.tween(this.name_gp).set({ opacity: 0 }).delay(this.mvoeDuration).to(this.mvoeDuration, { opacity: 255 }).start();
		this._twList.add(nameTw);
	}

	public close(isDestroy: boolean = true) {
		let bottomTw = cc
			.tween(this.bottom_img)
			.delay(this.mvoeDuration)
			.to(this.mvoeDuration, { x: 544 }, { easing: EaseUtils.GetEaseFun(EaseType.InOutBack) })
			.start();
		this._twList.add(bottomTw);

		let modelTw = cc
			.tween(this.model.node)
			.delay(this.mvoeDuration)
			.to(this.mvoeDuration, { x: 544 }, { easing: EaseUtils.GetEaseFun(EaseType.InOutBack) })
			.start();
		this._twList.add(modelTw);

		let bgTw = cc
			.tween(this.bg_img)
			.delay(this.mvoeDuration)
			.to(this.mvoeDuration, { x: -720 }, { easing: EaseUtils.GetEaseFun(EaseType.InOutBack) })
			.start();
		this._twList.add(bgTw);

		let nameTw = cc.tween(this.name_gp).to(this.mvoeDuration, { opacity: 0 }).start();
		this._twList.add(nameTw);

		this._closeTimer = setTimeout(() => {
			super.close(isDestroy);
			while (this._twList.length > 0) {
				this._twList.shift()?.stop();
			}
			BattleModule.Ins.dispatchEvent(BattleModuleEventType.BossDescViewClose, this._args.code);
		}, this.mvoeDuration * 2 * 1000);
	}

	protected onClose() {
		super.onClose();
		if (this._closeTimer) {
			clearTimeout(this._closeTimer);
			this._closeTimer = undefined;
		}
		if (this._delayTimer) {
			clearTimeout(this._delayTimer);
			this._delayTimer = undefined;
		}
	}
}
