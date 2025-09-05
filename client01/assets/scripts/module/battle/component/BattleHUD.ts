import { BaseComponent } from "../../../extension/components/BaseComponent";
import { EffectManager } from "../../../core/behavior_tree/componets/effect/EffectManager";
import { PerformType } from "../../../core/constant/ClientEnum";
import { NodeObjectFactory } from "../../../core/pool/NodeObjectFactory";
import { NodeObjectType } from "../../../core/pool/NodeObjectType";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { LogMgr } from "../../../extension/log/LogMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { BattleData, BattleEntityData, BattleTeamData } from "../data/BattleDataDefine";
import { BattleEntityType, BattleUpdateFlowFlag } from "../define/BattleClientDef";
import { BattleUtils } from "../utils/BattleUtils";
import { BattleBaseModel } from "./BattleBaseModel";
import { BattleEntityModel } from "./BattleEntityModel";
import { BattleBaseWidget } from "./widget/BattleBaseWidget";
import { BattleMsgJump } from "./widget/BattleMsgJump";
import { BattleHitCountBoard } from "./widget/BattleHitCountBoard";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { EaseType } from "../../../extension/view/types/EaseType";
const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleHUD")
export class BattleHUD extends BaseComponent {

	@property(cc.Node)
	msgLayer?: cc.Node = undefined;

	@property(cc.Node)
	objUILayer?: cc.Node = undefined;

	@property(cc.Node)
	effectLayer?: cc.Node = undefined;

	@property(cc.Node)
	objsLayerBottom?: cc.Node = undefined;

	@property(cc.Node)
	blackBg?: cc.Node = undefined;

	@property(cc.Node)
	objsLayer?: cc.Node = undefined;

	@property(cc.Node)
	bgLayer?: cc.Node = undefined;

	@property(cc.Prefab)
	heroPerfab: cc.Prefab = undefined;

	@property(cc.Prefab)
	torchPerfab: cc.Prefab = undefined;

	@property(cc.Prefab)
	summonerPerfab: cc.Prefab = undefined;

	@property(cc.Node)
	battle_bg: cc.Node = undefined;

	private _hideBG: cc.Node;

	private _msgJump?: BattleMsgJump;

	private _hitCountBoard?: BattleHitCountBoard;

	//存放对象英雄
	_entityObjs: Dictionary<number, BattleBaseModel> = new Dictionary<number, BattleBaseModel>();

	private static readonly BLACK_BG_ALPHA = 178;

	//设置界面信息
	updateData(data: BattleData) {
		this.sendBattleDataChanged(data);
	}

	updateTeam(teams: List<BattleTeamData>) {
		this.sendTeamInfoChanged(teams);
	}

	public getSceneBgPos(): cc.Vec3 {
		return this.battle_bg?.position;
	}

	public setScenePos(pos: cc.Vec3) {
		if(this.battle_bg){
			this.battle_bg.position = pos;

			if(!this._hideBG){
				this._hideBG = this.battle_bg.getChildByName("img_bg_2")
			}
			let show = Math.abs(pos.x) > 0.00001;
			if(this._hideBG.active != show){
				this._hideBG.active = show;
			}
		}
	}

	updateEntities(entityDatas: List<BattleEntityData>) {
		//删除不存在的
		let oldKeys = this._entityObjs.getKeys();
		for (let i = 0; i < oldKeys.length; i++) {
			let entityID = oldKeys.get(i);
			let miss = true;
			for (let j = 0; j < entityDatas.length; j++) {
				let tData = entityDatas.get(j);
				if (tData.entityId == entityID && tData.active && !tData.isDead) {
					miss = false;
					break;
				}
			}
			if (miss) {
				let cmp = this._entityObjs.remove(entityID);
				if(cmp && cmp.node.isValid){
					NodeObjectFactory.Ins.put(NodeObjectType.BattleHeroObj, cmp.node);
				}else{
					cmp.node.destroy();
				}
			}
		}

		//修改创建新的
		for (let i = 0; i < entityDatas.length; i++) {
			let entityData = entityDatas.get(i);
			if (entityData.active) {
				let cmp = this._entityObjs.getValue(entityData.entityId);
				// this.log("获取对象", entityData.entityId)
				if (cmp == null) {
					// this.log("创建对象", entityData.entityId)
					let obj = this.newEntity(entityData.entityType);
					cmp = obj.getComponent(BattleBaseModel);
					cmp.initWithUILayer(this.objUILayer);
					cmp.isBackground = this.isBackground;
					obj.parent = this.objsLayer;
					this._entityObjs.add(entityData.entityId, cmp);
				}
				entityData.updateFlag = BattleUpdateFlowFlag.ALL;
				cmp.setData(entityData);
			}
		}
		this.sendEntitiesDataChanged(entityDatas);

		//检查对象

		this.checkObjs();
	}

	//
	checkObjs(){

		if(SDKMgr.Ins.getPerformConfig(PerformType.BattleLabFunction, 1) == 0){
			return
		}

		//先有对象
		let objs = {}
		let uiNods = {}

		for (let i = 0; i < this._entityObjs.length; i++) {
			let obj = this._entityObjs.getValueByIndex(i);
			objs[obj.node.uuid] = true;
			let cmp = obj.getComponent(BattleEntityModel)
			let uiN = cmp?.getUIInfo();
			if(uiN){
				uiNods[uiN.node.uuid] = true;
			}
		}

		for (let i = 0; i < this._tmpObjs.length; i++) {
			let obj = this._tmpObjs[i];
			objs[obj.node.uuid] = true;
			let cmp = obj.getComponent(BattleEntityModel)
			let uiN = cmp?.getUIInfo();
			if(uiN){
				uiNods[uiN.node.uuid] = true;
			}
		}

		for (let i = 0; i < this.objsLayer.children.length; i++) {
			let c = this.objsLayer.children[i];
			if(c.getComponent(BattleEntityModel) && !objs[c.uuid]){
				c.destroy();
			}
		}

		//检查血条
		for (let i = 0; i < this.objUILayer.children.length; i++) {
			let c = this.objUILayer.children[i];
			if(!uiNods[c.uuid]){
				c.destroy();
			}
		}

	}




	//更新层级
	updateEntityLayer(data: BattleEntityData) {
		if (data.updateFlag & BattleUpdateFlowFlag.LAYER) {
			// let cmp = this._entityObjs.getValue(data.entityId);
			// if (cmp) {
			// 	if (data.focus) {
			// 		cmp.node.parent = this.objsLayer;
			// 	} else {
			// 		cmp.node.parent = this.objsLayerBottom;
			// 	}
			// 	data.updateFlag != BattleUpdateFlowFlag.VISIBLE;
			// 	cmp.setData(data);
			// }
			data.updateFlag &= ~BattleUpdateFlowFlag.LAYER;
		}
	}

	updateEntity(data: BattleEntityData) {
		let cmp = this._entityObjs.getValue(data.entityId);
		if (cmp) {
			cmp.setData(data);
		} else {
			LogMgr.log("对象不存在");
		}
	}

	updateEntityOpacity(data: BattleEntityData, opacity: number) {
		let cmp = this._entityObjs.getValue(data.entityId);
		if (cmp) {
			cmp.node.opacity = opacity;
		} else {
			LogMgr.log("对象不存在");
		}
	}

	resetEntity(data: BattleEntityData) {
		let cmp = this._entityObjs.getValue(data.entityId);
		if (cmp) {
			cmp.setData(data);
			cmp.playRevived();
		} else {
			LogMgr.log("对象不存在");
		}
	}

	onEnitityBeiginAction(entityID: number) {


	}

	onEnitityEndAction(entityID: number) {


	}

	yellSkill(entityID: number, skillID: number) {
		if (this._isBackground) return;
	}

	//聚焦
	focusBg(showBlack: boolean, immediacy: boolean) {
		this.blackBg.stopAllActions();
		if (immediacy) {
			if (showBlack) {
				this.blackBg.opacity = BattleHUD.BLACK_BG_ALPHA;
			} else {
				this.blackBg.opacity = 0;
			}
		} else {
			if (showBlack) {
				//显示黑底
				let tween = cc.tween(this.blackBg);
				tween.to(0.3, { opacity: BattleHUD.BLACK_BG_ALPHA }, { easing: EaseUtils.GetEaseFun(EaseType.OutCirc) });
				tween.start();
			} else {
				let tween = cc.tween(this.blackBg);
				tween.to(0.3, { opacity: 0 }, { easing: EaseUtils.GetEaseFun(EaseType.OutCirc) });
				tween.start();
			}
		}
	}

	startRecordHit(entityID: number, skillID: number){
		this._hitCountBoard?.setRecordHit(entityID, skillID);
	};

    finishRecordHit(){
		this._hitCountBoard?.setRecordHit(0);
	};


	playAction(entityID: number, action: string, timeScale: number = 1, timeScaleReset?: boolean, mix?: number) {
		let cmp = this._entityObjs.getValue(entityID);
		if (cmp) {
			// if (action == "run" && cmp._data.camp == 1) {//处理 死亡动作 渐隐消失后 在移动 cmp._data.camp == 1 我方
			// 	this.scheduleOnce(() => { 
			// 		// 0.3秒后执行的代码
			// 		cmp.tigger(action, timeScale, timeScaleReset, mix);
			// 	  }, 0.3);
			// }else {
				cmp.tigger(action, timeScale, timeScaleReset, mix);
			// }
			
		}
	}

	playHit(entityID: number, action: string, timeScale: number = 1, timeScaleReset?: boolean, mix?: number) {
		let cmp = this._entityObjs.getValue(entityID);
		if (cmp) {
			cmp.playHit(action, timeScale, timeScaleReset, mix);
		}
	}

	playDying(entity: BattleEntityData, effectMgr: EffectManager) {
		let cmp = this._entityObjs.getValue(entity.entityId);
		if (cmp) {
			cmp.playDying(effectMgr);
			this.sendDead(entity.entityId);
		}
	}

	playSound(path: string){
		if(this.isBackground) return ;
		AudioMgr.Ins.playSound(path);
	}

	addJumpMsg(str: string, pos: cc.Vec3, style: number) {
		if (this._isBackground ) return;
		this._msgJump?.addMsg(str, pos, style);
	}

	addDamage(idx: number, sourcdID: number, entityID: number, pos: cc.Vec3, skillID: number, value: number, status: number, buffType: number) {
		if (this._isBackground ) return;

		this.sendDamaged(idx, sourcdID, entityID, pos, skillID, value, status, buffType);
	}

	play() {
		let entityObjs = this._entityObjs.getValues();
		for (let i = 0; i < entityObjs.length; i++) {
			let cmp = entityObjs.get(i);
			cmp.play();
		}
	}

	pause() {
		let entityObjs = this._entityObjs.getValues();
		for (let i = 0; i < entityObjs.length; i++) {
			let cmp = entityObjs.get(i);
			cmp.pause();
		}
	}

	setTimeScale(value: number) {
		let entityObjs = this._entityObjs.getValues();
		for (let i = 0; i < entityObjs.length; i++) {
			let cmp = entityObjs.get(i);
			cmp.setTimeScale(value);
		}
		this.sendTimeScaleChanged(value);
	}


	private _tmpObjs : List<BattleEntityModel> = new List<BattleEntityModel>();
    public hangupEntity(){

		for (let i = this._tmpObjs.length - 1; i >= 0; i--) {
			let obj = this._tmpObjs.get(i);
			if(obj.node.isValid && obj.isExpressionCompleted()){
				this._tmpObjs.removeAt(i);
				NodeObjectFactory.Ins.put(NodeObjectType.BattleHeroObj, obj.node);
			}
		}
		// console.log("次数", this._tmpObjs.length)
		for (let i = this._entityObjs.length - 1; i >= 0; i--) {
			let entityID = this._entityObjs.getKeyByIndex(i);
			let camp = BattleUtils.GetCampByID(entityID);
			if(camp == 2){
				let cmp = this._entityObjs.removeAt(i);
				let heroCmp = cmp.node.getComponent(BattleEntityModel);
				if(heroCmp){
					if(heroCmp._data.isDead && !heroCmp.isExpressionCompleted()){
						this._tmpObjs.add(heroCmp);
					}else{
						NodeObjectFactory.Ins.put(NodeObjectType.BattleHeroObj, cmp.node);
					}
				}else{
					cmp.node.destroy();
				}
			}
		}
    }

	public cleanHangupEntity(){
		for (let i = 0; i < this._tmpObjs.length; i++) {
			let obj = this._tmpObjs.get(i);
			if(obj.node.isValid){
				NodeObjectFactory.Ins.put(NodeObjectType.BattleHeroObj, obj.node);
			}
		}
		this._tmpObjs.clear();
	}

	private _isBackground: boolean = false;
	public set isBackground(value: boolean) {

		if(this._isBackground != value){
			this._isBackground = value;
			this.sendBackgroundStatusChanged(this._isBackground)
			//模型
			for (let i = 0; i < this._entityObjs.length; i++) {
				let cmp = this._entityObjs.getValueByIndex(i)
				if(cmp){
					cmp.isBackground = value;
				}
			}
		}

	}
	public get isBackground(): boolean {
		return this._isBackground;
	}

	/////////////////////////////////////////////生命周期///////////////////////////////////////////////


	reset(){
		for (let i = this._entityObjs.length - 1; i >= 0; i--) {
			let cmp = this._entityObjs.getValueByIndex(i);
			if(cmp){
				let data = cmp.getData();
				if(data.isDead){
					this._entityObjs.removeAt(i);
					this.deleteEntity(cmp);
				}else{
					cmp.reset();
				}
			}
		}
		this.resetWidgets();
		this._msgJump?.reset();
	}

	clear() {
		// this.log("清理英雄")
		for (let i = 0; i < this._entityObjs.length; i++) {
			let cmp = this._entityObjs.getValueByIndex(i);
			this.deleteEntity(cmp);

		}
		this._entityObjs.clear();
		this._msgJump?.clear();
		this.cleanHangupEntity();
		this.clearWidgets();
	}


	private newEntity(entityType: BattleEntityType) : cc.Node{
		let obj : cc.Node = undefined;
		if (entityType == BattleEntityType.HERO) {
			obj = NodeObjectFactory.Ins.get(NodeObjectType.BattleHeroObj);
			if(!obj){
				obj = cc.instantiate(this.heroPerfab);
			}else{
				// this.log("不用实例化了")
			}
		} else if (entityType == BattleEntityType.TORCH) {
			obj = cc.instantiate(this.torchPerfab);
		}else if (entityType == BattleEntityType.SUMMONER) {
			if(!this.summonerPerfab){
				obj = new cc.Node();
				obj.addComponent(BattleBaseModel);
			}else{
				obj = cc.instantiate(this.summonerPerfab);
			}

		}
		return obj;
	}

	private deleteEntity(cmp: BattleBaseModel){
		if(!cmp)return ;
		let entityType = cmp.getData()?.entityType;
		let obj = cmp.node;
		if (entityType == BattleEntityType.HERO) {
			if(obj.isValid){
				NodeObjectFactory.Ins.put(NodeObjectType.BattleHeroObj, obj);
			}else{
				obj.destroy();
			}
		} else{
			obj.destroy();
		}
	}


	//-------------------拓展组件------------------

	private _widgetList : List<BattleBaseWidget>;
	protected onLoad(): void {
		this._widgetList = new List<BattleBaseWidget>();
	}

	public addBattleWidget(widget: BattleBaseWidget){
		this._widgetList.push(widget);
		if( ClassUtils.getClassName(widget) == "BattleMsgJump"){
			this._msgJump = widget as BattleMsgJump;
		}

		if( ClassUtils.getClassName(widget) == "BattleHitCountBoard"){
			this._hitCountBoard = widget as BattleHitCountBoard;
		}
	}

	public removeBattleWidget(widget:BattleBaseWidget){
		this._widgetList.remove(widget);
	}

    sendBattleDataChanged(battleData: BattleData){
		for (let i = 0; i < this._widgetList.length; i++) {
			let t = this._widgetList[i];
			t.onBattleDataChanged(battleData);
		}
	};

    sendTeamInfoChanged(teamDatas: List<BattleTeamData>){
		for (let i = 0; i < this._widgetList.length; i++) {
			let t = this._widgetList[i];
			t.onTeamInfoChanged(teamDatas);
		}
	};

    sendEntitiesDataChanged( entityDatas: List<BattleEntityData> ){
		for (let i = 0; i < this._widgetList.length; i++) {
			let t = this._widgetList[i];
			t.onEntitiesDataChanged(entityDatas);
		}
	};

	sendTimeScaleChanged(timeScale: number){
		for (let i = 0; i < this._widgetList.length; i++) {
			let t = this._widgetList[i];
			t.setTimeScale(timeScale);
		}
	}

	sendBackgroundStatusChanged(value: boolean){
		for (let i = 0; i < this._widgetList.length; i++) {
			let t = this._widgetList[i];
			t.onBackgroundStatusChanged(value);
		}
	}

	sendDamaged(idx: number, sourceID: number, entityID: number, pos: cc.Vec3, skillID: number, damage: number, status: number, buffType: number) {
		for (let i = 0; i < this._widgetList.length; i++) {
			let t = this._widgetList[i];
			t.onDamaged(idx, sourceID, entityID, pos, skillID, damage, status, buffType);
		}
	}

	sendDead(entityID: number) {
		for (let i = 0; i < this._widgetList.length; i++) {
			let t = this._widgetList[i];
			t.onDead(entityID, 0);
		}
	}

	sendBattleEnd() {
		for (let i = 0; i < this._widgetList.length; i++) {
			let t = this._widgetList[i];
			t.onBattleEnd();
		}
	}

	resetWidgets(){
		for (let i = 0; i < this._widgetList.length; i++) {
			let t = this._widgetList[i];
			t.reset();
		}
	}

	clearWidgets(){
		for (let i = 0; i < this._widgetList.length; i++) {
			let t = this._widgetList[i];
			t.clear();
		}
	}

	//-------------------拓展组件------------------

	protected onDestroy(): void {
		this._widgetList.clear();
		this._widgetList = undefined;
	}
}
