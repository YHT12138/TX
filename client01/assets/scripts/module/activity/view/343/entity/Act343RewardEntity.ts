import { UIMgr } from "../../../../../core/manager/UIMgr";
import { BtnEventType } from "../../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../../extension/game/GameButton";
import { GameSpine } from "../../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { EaseType } from "../../../../../extension/view/types/EaseType";
import { UILayerType } from "../../../../../extension/view/types/UILayerType";
import { EaseUtils } from "../../../../../extension/view/utils/EaseUtils";
import { EntityDataLoader } from "../../../../common/entites/EntityDataLoader";
import { EntityActionType } from "../../../../common/entites/types/EntityActionType";
import { CommonRewardPreviewView } from "../../../../common/entites/view/CommonRewardPreviewView";
import { ICommonRewardData } from "../../../../common/entites/view/ICommonRewardData";
import { ActView343ItemSimpleDetailView } from "../ActView343ItemSimpleDetailView";
import { Act343RewardEntityVo } from "../vo/Act343RewardEntityVo";
import { BaseAct343Entity } from "./BaseAct343Entity";

export class Act343RewardEntity extends BaseAct343Entity<Act343RewardEntityVo> {
	private static readonly FadeinTime: number = 0.4;
	private static readonly FadeoutTime: number = 0.4;
	private static readonly StayTime: number = 0;
	public static readonly MoveTime: number = Act343RewardEntity.FadeinTime + Act343RewardEntity.StayTime + Act343RewardEntity.FadeoutTime;

	// 建筑
	private build_img: GameSprite = null;
	// 特殊奖励文字图片
	private special_txt_img: cc.Node = null;
	// 建筑特效
	private build_eff: GameSpine = null;
	// 建筑特效
	private build_normal_eff: GameSpine = null;
	// 奖励icon
	private reward_gp: cc.Node = null;
	// 奖励浮动tween
	private _tw: cc.Tween = undefined;
	// 气泡原始y值
	private _rewardOriginY: number = 0;
	// icon向上浮动tween
	private _iconFloatTw: cc.Tween = undefined;

	public init(vo: Act343RewardEntityVo, entity: cc.Node, parent: cc.Node): void {
		super.init(vo, entity, parent);

		this.build_img = entity.getChildByName("build_img").getComponent(GameSprite);
		this.build_img.node.active = false;

		this.special_txt_img = entity.getChildByName("special_txt_img");
		this.special_txt_img.opacity = 0;

		this.reward_gp = entity.getChildByName("reward_gp");
		this.reward_gp.active = false;
		this._rewardOriginY = this.reward_gp.y;

		this.build_eff = entity.getChildByName("build_eff").getComponent(GameSpine);
		this.build_eff.node.active = false;

		this.build_normal_eff = entity.getChildByName("build_normal_eff").getComponent(GameSpine);
		this.build_normal_eff.node.active = false;

		this._clearTw();
		this._clearIconFloatTw();

		entity.scale = 1;
		if (this.vo.buildImgRes) {
			this.build_img.source = `activity/ui/343/ui/${this.vo.buildImgRes}`;
			this.build_img.node.active = true;
			this.special_txt_img.opacity = 255;
			this.build_normal_eff.node.active = true;
			entity.scale = vo.buildScale;
		} else {
			let rewardList = this.vo.rewardList;
			let loader = EntityDataLoader.Ins.getDataLoader(rewardList.get(0));

			this.reward_gp.active = true;
			this.reward_gp.getChildByName("num_lb").getComponent(cc.Label).string = `X${loader.num}`;
			this.reward_gp.getChildByName("item_icon").getComponent(GameSprite).source = loader.icon;
			this.reward_gp.getChildByName("qipao_img").opacity = vo.isFloat ? 255 : 0;
		}

		this.reward_gp.getChildByName("num_lb").opacity = vo.isShowNum ? 255 : 0;
	}

	public show(): void {
		this.entity.getChildByName("click_node").getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._onEntityTouchEnd, this);

		if (this.vo.isFloat) {
			this.playDriftTw();
		}

		super.show();
	}

	public hide(): void {
		this.entity.getChildByName("click_node").getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this._onEntityTouchEnd, this);

		this._clearTw();

		super.hide();
	}

	/**
	 * 播放漂浮动画
	 * @returns
	 */
	private playDriftTw() {
		if (this.isBuild() || !this.reward_gp) {
			return;
		}

		// 浮动动画
		this._tw = cc.tween(this.reward_gp);
		this._tw.to(1, { y: this._rewardOriginY + 15 });
		this._tw.to(1, { y: this._rewardOriginY });
		this._tw.union();
		this._tw.repeatForever();
		this._tw.start();
	}

	/**
	 * 播放建筑特效
	 * @param cb
	 */
	public playBuildEff(cb: () => void) {
		let playEff = () => {
			this.build_eff.setCompleteListener(() => {
				this.build_eff.setCompleteListener(null);
				this.build_eff.node.active = false;

				cb();
			});
			let action = this.build_eff.defaultAnimation ||this.build_eff.animation;
			this.build_eff.play(action, false, true);
		}

		this.build_eff.node.active = true;
		if (this.build_eff.isLoaded) {
			playEff();
		} else {
			this.build_eff.setLoadCompletedHandle(() => {
				this.build_eff.setLoadCompletedHandle(null);
				playEff();
			});
		}
	}

	/**
	 * 播放icon向上飘动的动画
	 */
	public playIconFloat(parent: cc.Node, cb: () => void = null) {
		this._clearIconFloatTw();

		let float_gp = null;

		// if (this.isBuild()) {
		// 	float_gp = cc.instantiate(this.special_txt_img);
		// } else {
		float_gp = cc.instantiate(this.reward_gp);
		float_gp.getChildByName("num_lb").opacity = 255;
		// }

		parent.addChild(float_gp);

		let pos = parent.convertToNodeSpaceAR(this.entity.convertToWorldSpaceAR(float_gp.position));
		float_gp.setPosition(pos);

		let startY = 40 + float_gp.y;
		let toY = startY + 100;
		let originScale = float_gp.scale;
		let startScale = 0;
		let toScale = float_gp.scale + 0.15;
		let startOpacity = 255;
		let toOpacity = 0;

		this._iconFloatTw = cc.tween(float_gp)
			.set({ scale: startScale, opacity: startOpacity, y: startY })
			.parallel(
				cc.tween(float_gp).to(Act343RewardEntity.MoveTime, { y: toY }, EaseUtils.GetEaseData(EaseType.OutSine)),
				cc.tween(float_gp)
					.to(Act343RewardEntity.FadeinTime, { scale: toScale, opacity: startOpacity }, EaseUtils.GetEaseData(EaseType.OutBack))
					.delay(Act343RewardEntity.StayTime)
					.to(Act343RewardEntity.FadeoutTime, { opacity: toOpacity, scale: originScale })
			)
			.call(() => {
				float_gp.removeFromParent();
				float_gp.destroy();
				this._iconFloatTw = undefined;
				cb?.();
			})
			.start();
	}

	/**
	 * 是否为建筑
	 */
	public isBuild() {
		return !!this.vo?.buildImgRes;
	}

	private _onEntityTouchEnd() {
		if (!this.vo.rewardList) {
			return;
		}

		let rewardList = this.vo.rewardList;
		if (rewardList.length == 1) {
			let loader = EntityDataLoader.Ins.getDataLoader(rewardList.get(0));
			// loader.showDetails(EntityActionType.Detial);
			UIMgr.Ins.open(ActView343ItemSimpleDetailView, UILayerType.View, { data: loader })

		} else {
			let entityList = EntityDataLoader.Ins.getRewardList(this.vo.rewardList);
			let viewVo: ICommonRewardData = {
				entityList: entityList,
				tip: i18n("随机获得其中一种奖励"),
			};
			UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, viewVo);
		}
	}

	private _clearTw() {
		if (this._tw) {
			this._tw.stop();
			this._tw = undefined;
		}
	}

	private _clearIconFloatTw() {
		if (this._iconFloatTw) {
			this._iconFloatTw.stop();
			this._iconFloatTw = undefined;
		}
	}

	public destroy(): void {
		this.build_eff.setCompleteListener(null);

		this._clearTw();
		this._clearIconFloatTw();

		super.destroy();
	}
}
