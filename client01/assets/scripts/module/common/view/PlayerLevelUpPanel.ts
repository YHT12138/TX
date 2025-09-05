import { ListView } from "../../../component/ui/list/ListView";
import { ModuleOpenLO } from "../../../config/ModuleOpenLO";
import { UnlockLO } from "../../../config/UnlockLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MODULE_Common_Enum, UnlockType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { LevelUpRewardP_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { PlayerModule } from "../../player/PlayerModule";
import { CommonModule } from "../CommonModule";
import { EntityDataParser } from "../entites/EntityDataParser";
import { CommonModuleEventType } from "../types/CommonModuleEventType";
import { OnRewardGetOrderType } from "../types/OnRewardGetOrderType";
import { OrderCommendType } from "../types/OrderCommendType";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-09-28 11:24:47
 * @LastEditors: yf
 * @LastEditTime: 2021-10-12 15:15:11
 */
@RefClass
export class PlayerLevelUpPanel extends BasePanel {
	private _gp_main: GameButton;
	private _spine4: GameSpine;
	private _spine3: GameSpine;
	private _gp_rewards: ListView;
	private _lb_oldLevel: cc.Label;
	private _lb_newLevel: cc.Label;
	private _gp_unlock: cc.Node;
	private _gp_center: cc.Node;
	private _gp_fly: cc.Node;
	private _spine2: GameSpine;
	private _spine1: GameSpine;
	private _lb_close: cc.Label;
	private _gp_1: cc.Node;
	private _gp_2: cc.Node;
	private _gp_3: cc.Node;
	private _gp_4: cc.Node;
	private _gp_5: cc.Node;

	private viewName = "";
	private moduleConfigs: ModuleOpenLO[] = [];
	private originLen = 0;
	private isFlying = false;
	private _tween: cc.Tween;
	private gpFlys: cc.Node[] = [];
	private instanceGpFly: cc.Node;
	private gap = 150;
	private scale = 0.75;

	// 是否关闭了
	private _closed: boolean = false;
	private params: any
	public constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath("view/common/playerLevelUpPanel");
		this.useDefaultAnimation = false;
	}

	init(root: cc.Node) {
		super.init(root);
		this._gp_main = this.ResBase.getComponent("gp_main", GameButton);
		this._spine4 = this.ResBase.getComponent("spine4", GameSpine);
		this._spine3 = this.ResBase.getComponent("spine3", GameSpine);
		this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
		this._lb_oldLevel = this.ResBase.getComponent("lb_oldLevel", cc.Label);
		this._lb_newLevel = this.ResBase.getComponent("lb_newLevel", cc.Label);
		this._gp_unlock = this.ResBase.getNode("gp_unlock");
		this._gp_center = this.ResBase.getNode("gp_center");
		this._gp_fly = this.ResBase.getNode("gp_fly");
		this._spine2 = this.ResBase.getComponent("spine2", GameSpine);
		this._spine1 = this.ResBase.getComponent("spine1", GameSpine);
		this._lb_close = this.ResBase.getComponent("lb_close", cc.Label);
		this._gp_1 = this.ResBase.getNode("gp_1");
		this._gp_2 = this.ResBase.getNode("gp_2");
		this._gp_3 = this.ResBase.getNode("gp_3");
		this._gp_4 = this.ResBase.getNode("gp_4");
		this._gp_5 = this.ResBase.getNode("gp_5");

		this.instanceGpFly = cc.instantiate(this._gp_fly);
		this._gp_fly.removeFromParent();

	}

	initRunData() {
		this._closed = false;
		this._spine3.source = ResPathUtils.getNewUIEffectPath("common_gongnengkaiqi_03");
		this._spine3.play("common_gongnengkaiqi_03", true);
		// this._spine4.source = ResPathUtils.getUIEffectPath("common_dengjitisheng");
		this._spine4.play("common_dengjitisheng_1", false);
		this._spine4.setCompleteListener(this.onSpine4PlayDone.bind(this))
	}

	updateView(params: any) {
		let oldLevel = 0;
		let newLevel = 0;
		if (params) {
			this.params = params
			this.viewName = params.viewName;
			let s2c = params.s2c as LevelUpRewardP_PlayerInfo_S2C;
			oldLevel = s2c.oldLevel;
			newLevel = s2c.level;
			let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward).rewardList;
			let rewards = rewardList.entites.cloneJsList();
			this._gp_rewards.dataProvider = rewards;

			this._lb_oldLevel.string = oldLevel + i18n("级");
			this._lb_newLevel.string = newLevel + i18n("级");
		}
		// this._img_darkBg.node.active = true
		this._lb_close.node.active = true;
		this._gp_unlock.active = true;
		this._spine3.node.active = true;

		let moduleIds = CommonModule.Ins.getNextModuleIds(this.viewName);
		let unlockIds = []
		if (moduleIds.length == 0) {
			//没有才要
			let moduleOpenConfigs = ModuleOpenLO.store
			moduleOpenConfigs.foreach((key, config) => {
				if (!config.isOpen) return
				let moduleId = config.moduleId

				let unlockConfig = UnlockLO.get(moduleId)
				let condition = JSON.parse(unlockConfig.condition)
				if (condition[0] == UnlockType_Common_Enum.Level) {
					let allow = UnlockMgr.Ins.checkPass(moduleId, false).allow
					if (!allow) {
						unlockIds.push([config, condition[1]])
					}
				}
			})

			unlockIds.sort((a: any, b: any) => {
				return a[1] - b[1]
			})
			if (unlockIds.length > 0) {
				let unlockLevel = unlockIds[0][1]
				let index = 1
				for (let i = 1; i < unlockIds.length; i++) {
					if (unlockIds[i][1] != unlockLevel) {
						index = i
						break
					}
				}
				unlockIds.splice(index, unlockIds.length - index)
			}
		}

		let sumLength = moduleIds.length + unlockIds.length
		if (moduleIds && moduleIds.length > 0) {
			this.moduleConfigs = [];
			moduleIds.forEach((e) => {
				this.moduleConfigs.push(e);
			});
			this.originLen = this.moduleConfigs.length;
			if (sumLength > 1) {
				let x = -this.gap;
				let gap = this.gap;
				if (sumLength == 2) {
					x *= 1 / 2;
				}
				this.moduleConfigs.forEach((config, index) => {
					let gp = this.getGpFly(config.pic, x + index * gap + 250, 0, config.name);
					this.gpFlys.push(gp);
					this._gp_center.addChild(gp);
					CommonModule.Ins.addHasShowModule(config.id);
				});
				this._gp_center.width = sumLength * gap - gap + 250;
			} else {
				let config = this.moduleConfigs[0];

				let gp = this.getGpFly(config.pic, 250, 0, config.name);
				this.gpFlys.push(gp);
				this._gp_center.addChild(gp);
				CommonModule.Ins.addHasShowModule(config.id);
			}
		}

		if (unlockIds && unlockIds.length > 0) {
			if (sumLength > 1) {
				let x = -this.gap;
				let gap = this.gap;
				if (sumLength == 2) {
					x *= 1 / 2;
				}
				unlockIds.forEach((item, index) => {
					let config = item[0]
					let gp = this.getGpFly(config.pic, x + (index + moduleIds.length) * gap + 250, 0, config.name, item[1]);
					this.gpFlys.push(gp);
					this._gp_center.addChild(gp);
				});
				this._gp_center.width = sumLength * gap - gap + 250;
			} else {
				let config = unlockIds[0][0];

				let gp = this.getGpFly(config.pic, 250, 0, config.name, unlockIds[0][1]);
				this.gpFlys.push(gp);
				this._gp_center.addChild(gp);
			}
		}

		this._gp_unlock.active = sumLength != 0;
	}

	private getGpFly(icon: string, x: number, y: number, name: string, unlockLevel: number = 0) {
		let gp = cc.instantiate(this.instanceGpFly);
		gp.x = x;
		gp.y = y;
		gp.scale = this.scale;

		if (unlockLevel && unlockLevel > 0) {
			let gp_unlock = gp.children[4]
			let lb_unlockLevel = gp_unlock.children[1].getComponent(cc.Label)
			lb_unlockLevel.string = unlockLevel + "";
		} else {
			let spine1 = gp.children[0].getComponent(GameSpine);
			spine1.source = ResPathUtils.getNewUIEffectPath("common_gongnengkaiqi_01");
			spine1.play("common_gongnengkaiqi_01", true);
			let spine2 = gp.children[1].getComponent(GameSpine);
			spine2.source = ResPathUtils.getNewUIEffectPath("common_gongnengkaiqi_02");
			spine2.play("common_gongnengkaiqi_02", true);

			let gp_unlock = gp.children[4]
			gp_unlock.active = false
		}
		let img = gp.children[2].getComponent(GameSprite);
		img.source = icon;
		UIUtils.setGrey(img.node, unlockLevel && unlockLevel > 0)

		let lb = gp.children[3].getComponent(cc.Label);
		lb.string = name;
		UIUtils.setGrey(lb.node, unlockLevel && unlockLevel > 0)
		return gp;
	}

	private fly() {
		this.close();
		return;
		// if (this.isFlying) return
		// this.isFlying = true

		// this._lb_close.node.active = false
		// // this._img_title.node.active = false
		// this._spine3.node.active = false

		// let config = ModuleOpenLO.get(this.moduleConfigs[0])
		// let flyView = JSON.parse(config.flyView)
		// let index = flyView.indexOf(this.viewName)
		// let flyPos = JSON.parse(config.flyPos)
		// let targetPos = flyPos[index]
		// if (targetPos) {
		//     let gpFly = this.gpFlys[0]
		//     if (!gpFly) {
		//         console.warn("未找到飞行节点")
		//         this.flyDone()
		//         return
		//     }
		//     let targetNode = this[`_gp_${targetPos}`] as cc.Node
		//     if (targetNode) {
		//         this._tween = cc.tween<cc.Node>(gpFly);
		//         let time = 1
		//         if (this.originLen - this.moduleConfigs.length > 3) {
		//             time -= (this.originLen - this.moduleConfigs.length - 3) * 0.1
		//             if (time <= 0) time = 0.1
		//         }
		//         this._tween.to(time, { x: targetNode.x, y: targetNode.y, scale: 0 }).call(this.flyDone.bind(this))
		//         this._tween.start()
		//     } else {
		//         console.warn("模块开启未找到飞往的目的地")
		//         this.flyDone()
		//     }
		// } else {
		//     console.warn("模块开启未找到飞往的目的地")
		//     this.flyDone()
		// }
	}

	private flyDone() {
		this.isFlying = false;
		this.moduleConfigs.shift();
		let gpFly = this.gpFlys[0];
		gpFly && gpFly.removeFromParent();
		this.gpFlys.shift();
		if (this.moduleConfigs.length > 0) {
			this.fly();
		} else {
			this.close(true);
		}
	}

	addEvents() {
		this._gp_main.addListener(BtnEventType.OnTouchTap, this.fly, this);
	}

	removeEvents() {
		this._gp_main.removeListener(BtnEventType.OnTouchTap, this.fly, this);
	}


	private onSpine4PlayDone() {
		this._spine4.setCompleteListener(undefined)
		this._spine4.play("common_dengjitisheng_2", true);
	}


	onClose() {
		super.onClose();
		if (this._tween) {
			this._tween.stop();
			this._tween = undefined;
		}
		this.gpFlys.forEach((gp) => {
			gp.removeFromParent();
		});
		this.gpFlys = [];

		if (!this._closed) {
			this._closed = true;
			CommonModule.Ins.dispatchEvent(CommonModuleEventType.CloseLevelUpView);
			CommonModule.Ins.callOrderCommend(OrderCommendType.OnRewardGet, 0, undefined, true)
			let s2c = this.params && this.params.s2c as LevelUpRewardP_PlayerInfo_S2C;
			if (s2c)
				EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, false)
			this.params = undefined
		}
	}
}
