import { BaseItem } from "../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { ILateUpdate } from "../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../extension/update/UpdateMgr";
import { RandomUtils } from "../../extension/utils/RandomUtils";
import { DealOfflineHangUpR_HangUpSystem_S2C } from "../../proxy/proto/HangUpSystemProto";
// import { PushOfflineHangUpInfoP_HangUpSystem_S2C } from "../../proxy/proto/HangUpSystemProto";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { HangupPathUtils } from "./HangupPathUtils";

const CREEP_CREATE_CD = 0.3;
const CREEP_CREATE_CD2 = 0.5;
const CREEP_MOVE_TIME = 0.6;
const CREEP_MOVE_TIME2 = 1.3;
const REWARD_MOVE_TIME = 0.3;
const CREEP_NUM = 8;

@RefClass
export class HangupBattleOfflineRewardView extends BasePanel implements ILateUpdate {

	// private countdownLb!: cc.Label;
	private lb_desc: cc.Label;
	private lb_desc2: cc.Label;

	private lb_level1: cc.Label;
	private lb_level2: cc.Label;

	private blueButton: GameButton;
	//private effect2: GameSpine;
	private effect3: GameSpine;
	private effect5: GameSpine;
	private effect3TrackEntry: sp.spine.TrackEntry;


	private gp_top: cc.Node;
	private gp_mid: cc.Node;
	private gp_reward: cc.Node;
	private gp_bottom: cc.Node;


	private scrolllist: ScrollerListComponent<IEntityData>;

	private rewards: IEntityDataLoader[] = [];

	constructor() {
		super();
		this.skinName = "hangup/prefabs/view/hangupBattleOfflineRewardView";
	}

	public init(root: cc.Node) {
		super.init(root);

		this.lb_desc = this.ResBase.getComponent("lb_desc", cc.Label);
		this.lb_desc2 = this.ResBase.getComponent("lb_desc2", cc.Label);


		this.lb_level1 = this.ResBase.getComponent("lb_level1", cc.Label);
		this.lb_level2 = this.ResBase.getComponent("lb_level2", cc.Label);

		this.blueButton = this.ResBase.getComponent("blueButton", GameButton);
		// this.btn_buyTime = this.ResBase.getComponent("btn_buyTime", GameButton);
		this.scrolllist = this.ResBase.getComponent("ScrollView_reward", ScrollerListComponent);
		let item = this.ResBase.getComponent("base_item", BaseItem);
		item.touchEnable = true;

		this.effect3 = this.ResBase.getComponent("effect3", GameSpine);
		this.effect5 = this.ResBase.getComponent("effect5", GameSpine);
		//this.effect2 = this.ResBase.getComponent("effect2", GameSpine);


		this.gp_top = this.ResBase.getNode("gp_top")
		this.gp_mid = this.ResBase.getNode("gp_mid")
		this.gp_reward = this.ResBase.getNode("gp_reward")
		this.gp_bottom = this.ResBase.getNode("gp_bottom")

	}

	//在此处初始化界面数据
	public initRunData(args: { s2c: DealOfflineHangUpR_HangUpSystem_S2C | DealOfflineHangUpR_HangUpSystem_S2C , curSectionID: number }) {

		super.initRunData();

		// AudioMgr.Ins.playSound(AudioConfig.UI_Reward_Get);
		let info = args?.s2c;
		let curSectionID = args.curSectionID;

		let rewards: IEntityDataLoader[] = []
		if (info?.clientReward) {
			rewards = EntityDataParser.Ins.getRewardFromSClientReward(info.clientReward).rewardList.entites.getArray();
		} else {
			rewards = [EntityDataLoader.Ins.getDataLoader({ type: 3, code: 30000116, num: 100 }),
			EntityDataLoader.Ins.getDataLoader({ type: 3, code: 30000117, num: 23 }),
			EntityDataLoader.Ins.getDataLoader({ type: 3, code: 30000118, num: 5 }),
			EntityDataLoader.Ins.getDataLoader({ type: 3, code: 30000119, num: 1 })]
		}

		this.rewards = rewards;
		this.scrolllist.dataProvider = rewards;
		// let challengeInfo = HangUpModule.Ins.challengeInfo;
		this.lb_level2.string = i18n`第${curSectionID}关`
		this.lb_level1.string = i18n`第${curSectionID - (info?.sectionId || 0)}关`


		// this.lb_desc.string = `离线时长：${TimerManager.Ins.getFormatBySecond2(info.interval)}`
		this.lb_desc.string = ""
		this.lb_desc2.string = i18n`闯关进度：${info?.sectionId}`

		this.gp_top.active = false;
		this.gp_mid.active = false;
		this.gp_reward.opacity = 0;
		this.gp_bottom.active = false;

		//this.effect2.source = "hangup/spine/ui_lixianchuangguan_1/ui_lixianchuangguan_3"
		// this.effect5.source = "hangup/spine/ui_lixianchuangguan_1/ui_lixianchuangguan_1_3"

		//this.effect2.play("ui_lixianchuangguan_3", true, true)
		//this.effect2.node.opacity = 0;

		this._addCount = 0;

		if (this.effect3.source == "") {
			//离线闯关背景动画
			this.effect3.source = HangupPathUtils.getSpinePath("LXCG_01")
			this.effect3.setLoadCompletedHandle(this.effect3LoadDone.bind(this))
		} else {
			this.effect3LoadDone()
		}

	}

	private _effectRole: GameSpine;
	private _effectRoleSheil: GameSpine;
	private _creepLayer: cc.Node;

	private effect3LoadDone() {
		let pleyOpr = () => {
			this.effect3TrackEntry = this.effect3.setAnimation(0, "daiji", false);
			this.effect3.setLoadCompletedHandle(undefined);
			this.effect3.setEventListener(this.effect3EventStart.bind(this))
		}

		if (this.effect3.isLoaded) {
			pleyOpr();
		} else {
			this.effect3.setLoadCompletedHandle(() => {
				this.effect3.setLoadCompletedHandle(null);
				pleyOpr();
			});
		}
	}

	private effect3EventStart(TrackEntry, event) {

		//TODO jsb层拿到的stringValue 是 null值
		if (event.data.name == "paobu" && (event.stringValue == "" || !event.stringValue)) {
			//一开始
			this.effectStart();
		}
	}

	private effectStart() {

		this.gp_top.active = true;
		this.gp_mid.active = true;
		//this.effect2.node.opacity = 255;

		//@ts-ignore
		let attachUtil = this.effect3.attachUtil;
		let boneNodes = attachUtil.generateAttachedNodes("zhujue");
		let boneNode = boneNodes[0];
		boneNode.zIndex = 100;
		if (this._effectRole && this._effectRole.node.parent) {

		} else {
			let node = new cc.Node();
			this._effectRole = node.addComponent(GameSpine);
			this._effectRole.qualityLevel = MODEL_QUALITY.LOW;
			this._effectRole.source = ResPathUtils.getModelPath("ZHUJUE_01/ZHUJUE_01")
			let nodeSheil = new cc.Node();
			this._effectRoleSheil = nodeSheil.addComponent(GameSpine);
			this._effectRoleSheil.source = HangupPathUtils.getSpinePath("ui_lixianchuangguan_4")
			boneNode.addChild(node);
			this._creepLayer = new cc.Node();
			boneNode.addChild(this._creepLayer);
			nodeSheil.position = cc.v3(50, 80, 0)
			boneNode.addChild(nodeSheil)
		}
		this.effect3.setEventListener(this.effect3Event.bind(this))
		this._effectRole.node.position = cc.v3(0, 0, 0)
		this._effectRole.node.scale = 0.33;
		this._effectRole.play("paobu", true, true);
		this._effectRoleSheil.node.opacity = 0
		this._creepIndex = 0;
		this._cd = 0;
		this._moving = false;
		this._moving2 = false;
		setTimeout(() => {
			this._moving = true;
		}, 700)
		this.updateProcress()
	}


	private _xunhuan2: number = 0;

	private effect3Event(TrackEntry, event) {

		let eventName = event.stringValue;
		// console.log("event", TrackEntry, event);
		// MsgUtils.Ins.addMidMsg(eventName);
		if (eventName == "daiji") {
			this._effectRole.play("daiji", true, true);
		} else if (eventName == "tanhao") {
			this._moving = false;
			this.setAllCreepState(false)

			this.showReward()
		} else if (eventName == "paobu2") {
			this._moving = true;
			this.setAllCreepState(true);
			this._effectRole.play("paobu2", true, true);
			this._effectRoleSheil.node.opacity = 255;
			this._effectRoleSheil.play("ui_lixianchuangguan_4", true, true);
			this.effect3.setEventListener(undefined)
			this.effect3TrackEntry.animationStart = 1.9 + 0.6;
			this.effect3TrackEntry.animationEnd = 3.2 + 0.6;
			this.effect3TrackEntry.loop = true;
		}
	}


	private effect3MoveDone() {
		this._effectRole.play("paobu", true, true);
		this.effect3TrackEntry.animationStart = 3.314 + 0.6;
		this.effect3TrackEntry.animationEnd = 5.599;
		this.effect3TrackEntry.loop = true;
		this.effect3.setEventListener(undefined)
		this._effectRoleSheil.node.opacity = 0;
	}

	private _creepMoveing: List<cc.Node> = new List<cc.Node>();
	private _creepCache: List<cc.Node> = new List<cc.Node>();

	private clearCreep() {
		for (let i = 0; i < this._creepMoveing.length; i++) {
			let node = this._creepMoveing[i];
			node.stopAllActions();
			node.destroy();
		}
		this._creepMoveing.clear();
		for (let i = 0; i < this._creepCache.length; i++) {
			let node = this._creepCache[i];
			node.stopAllActions();
			node.destroy();
		}
		this._creepCache.clear();

		for (let i = 0; i < this._iconCache.length; i++) {
			let node = this._iconCache[i];
			node.stopAllActions();
			node.destroy();
		}
		this._iconCache.clear();

	}

	private setCreep(creep: cc.Node, id: number) {
		let x = 800;
		creep.scaleX = -this._common_scale;
		creep.scaleY = this._common_scale;
		creep.position = cc.v3(x, 0, 0);
		creep.angle = 0;
		creep.opacity = 255;

		let pos = cc.v2(40, creep.position.y)
		let y = RandomUtils.getRandomNumber(300, 600);
		let pos2 = cc.v2(400, y)
		let pos3 = cc.v2(700, y - 100);

		let t = CREEP_MOVE_TIME
		if (this._moving2) {
			t = CREEP_MOVE_TIME2
		}

		cc.tween(creep)
			.to(t, { x: 40 })
			.call(() => {

				if (!this._moving2) {
					this.flyRewards(creep, id);
					this.updateProcress(id);
				}
				let a = cc.repeatForever(cc.rotateBy(0.5, 360))
				creep.runAction(a);
			})
			.bezierTo(0.4, pos, pos2, pos3)
			.call(() => {
				creep.stopAllActions();
				creep.active = false;
				this._creepMoveing.remove(creep);
				this._creepCache.push(creep);
			})
			.start();
	}

	private _creepIndex = 0;
	private _moving: boolean = false;
	private _moving2: boolean = false;

	private setAllCreepState(v: boolean) {
		for (let i = 0; i < this._creepMoveing.length; i++) {
			let creep = this._creepMoveing[i];
			if (v) {
				creep.resumeAllActions();
			} else {
				creep.pauseAllActions();
			}
		}
	}

	private createCreep() {

		if (this._creepIndex >= CREEP_NUM && !this._moving2) {
			this._moving = false;
			return
		}

		let creep = undefined;
		if (this._creepCache.length > 0) {
			creep = this._creepCache.pop();
			creep.stopAllActions();
			creep.active = true;
			creep.opacity = 255;
		} else {
			let names = ["XB_01/XB_01", "XB_02/XB_02"]
			creep = new cc.Node();
			let creepSpine = creep.addComponent(GameSpine);
			creepSpine.qualityLevel = MODEL_QUALITY.LOW;
			creepSpine.source = ResPathUtils.getModelPath(names[this._creepIndex % 2])
			creepSpine.play("daiji", true)
			creep.opacity = 255;
			this._creepLayer.addChild(creep);
		}

		this.setCreep(creep, this._creepIndex);
		this._creepMoveing.push(creep);
		this._creepIndex++;
		// console.log("createCreep", this._creepIndex)
	}

	private _common_scale: number = 0.24;


	private _cd: number = 0;

	public onLateUpdate(deltaTime: number): void {

		//
		if (this._moving) {
			this._cd -= deltaTime;
			if (this._cd < 0) {
				this._cd = CREEP_CREATE_CD;
				this.createCreep();
			}
		}


		if (this._moving2) {
			this._cd -= deltaTime;
			if (this._cd < 0) {
				this._cd = CREEP_CREATE_CD2;
				this.createCreep();
			}
			return
		}


		if (this._creepIndex >= CREEP_NUM && this._creepMoveing.length <= 0) {
			this.effect3MoveDone();
			this._moving2 = true;
		}

	}

	private _flyRewardIndex: number = 0;
	private showReward() {
		this.gp_reward.opacity = 255;
		for (let i = 0; i < this.scrolllist.node.children.length; i++) {
			let item = this.scrolllist.node.children[i];
			item.getComponent(BaseItem).num.node.active = false;
		}
		this._flyRewardIndex = 0;
	}

	private _iconCache: List<cc.Node> = new List<cc.Node>();


	private flyRewards(creep: cc.Node, id: number) {

		let index = this._flyRewardIndex % this.rewards.length;
		let data = this.rewards[index];
		if (index < this.scrolllist.node.children.length) {
			let icon: cc.Node = undefined
			if (this._iconCache.length > 0) {
				icon = this._iconCache.pop();
				icon.active = true;
			} else {
				icon = new cc.Node();
				icon.addComponent(GameSprite);
				this.gp_reward.addChild(icon);
			}

			let pos = creep.parent.convertToWorldSpaceAR(cc.v2(creep.position.x + 50, creep.position.y + 50));

			let child = this.scrolllist.node.children[index]
			let targetPos = this.scrolllist.node.convertToWorldSpaceAR(child.position);
			let startPos = this.gp_reward.convertToNodeSpaceAR(cc.v2(pos));
			let endPos = this.gp_reward.convertToNodeSpaceAR(cc.v2(targetPos));
			let a = RandomUtils.getRandomNumber(0, 180) * Math.PI / 180;
			let l = RandomUtils.getRandomNumber(20, 100);
			icon.scale = 0.3
			icon.getComponent(GameSprite).source = data.icon;
			icon.position = cc.v3(startPos);
			cc.tween(icon)
				.to(REWARD_MOVE_TIME, { x: endPos.x, y: endPos.y, scale: 0.6 })
				.call(() => {
					this.addReward(icon, data, index, id);
				})
				.start();
		}
		this._flyRewardIndex++;
	}

	private showRewardNum() {
		for (let i = 0; i < this.scrolllist.node.children.length; i++) {
			let item = this.scrolllist.node.children[i];
			item.getComponent(BaseItem).num.node.active = true;
		}
		this.gp_bottom.active = true;
	}

	private _effectRewardGotList: GameSpine[] = [];


	private _addCount: number = 0;
	private addReward(node: cc.Node, data: IEntityData, index: number, id: number) {
		node.active = false;
		this._iconCache.push(node);
		let d = this.rewards[index]
		let sum = d.num + data.num
		this.rewards[index] = EntityDataLoader.Ins.getDataLoader({ type: d.type, code: d.code, num: sum });
		let child = this.scrolllist.node.children[index]
		// if(child){
		// 	child.getComponent(BaseItem).num.string = `x${sum}`
		// }

		if (!this._effectRewardGotList[index]) {
			let effect = new cc.Node();
			this._effectRewardGotList[index] = effect.addComponent(GameSpine);
			this._effectRewardGotList[index].source = "hangup/spine/ui_lixianchuangguan_1/ui_lixianchuangguan_2"
			this.gp_reward.addChild(effect);
			effect.position = cc.v3(child.position.x, child.position.y - 40, 0);
		}
		this._effectRewardGotList[index].play("ui_lixianchuangguan_2", false, true);
		this._addCount++;

		if (this._addCount == CREEP_NUM) {
			this.showRewardNum();
		}
	}


	private updateProcress(id: number = -1) {
		let p = (id + 1) / CREEP_NUM;
		let node = this.ResBase.getNode("poList")
		let k = Math.ceil(p * node.children.length);
		// console.log("pppp",id, p, k);
		for (let i = 0; i < node.children.length; i++) {
			let child = node.children[i];
			if (i < k) {
				child.getComponent(GameSprite).source = HangupPathUtils.getPath("ui/lxcg_img_gqdian2")
			} else {
				child.getComponent(GameSprite).source = HangupPathUtils.getPath("ui/lxcg_img_gqdian")
			}
		}
	}


	//添加监听 在这里添加的监听会在界面隐藏时候移除
	protected addEvents() {
		super.addEvents();

		this.blueButton.addListener(BtnEventType.OnTouchTap, this.clickToClick, this);

		UpdateMgr.Ins.addLateUpdateHandler(this);
	}

	//移除监听 界面隐藏时就会调用
	protected removeEvents() {
		super.removeEvents();
		this.blueButton.removeListener(BtnEventType.OnTouchTap, this.clickToClick, this);
		// if(this._downCount > 0){
		// 	clearInterval(this._downCount);
		// 	this._downCount = 0;
		// }
		UpdateMgr.Ins.removeLateUpdateHandler(this);

		this.clearCreep()
	}

	protected clickToClick(target: GameButton, args: any[]) {
		this.close(true);
	}
}
