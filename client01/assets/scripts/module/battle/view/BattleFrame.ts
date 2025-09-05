/**
 * @description: 战斗画幅
 * @author: chenxia
 */

import { RefClass } from "../../../extension/basecore/RefDecorator";
import { ResBase } from "../../../extension/view/compoment/ResBase";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleModule } from "../BattleModule";
import { BattleMain } from "../component/BattleMain";
import { IBattleFrame } from "../utils/IBattleFrame";
import { BaseLog } from "../../../extension/log/BaseLog";
import { GameButton } from "../../../extension/game/GameButton";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BATTLE_MAX_SPEED_RATE } from "../define/BattleClientDef";

@RefClass
export class BattleFrame extends BaseLog implements IBattleFrame {
	//当前是否属于焦点状态
	protected _battleType: EBattleType_Battle_Enum;
	protected _root: cc.Node;
	protected _battleLayer: cc.Node;
	protected _resBase: ResBase;
	protected _uuid: string;

	protected skipBtn: GameButton;
	protected speedBtn: GameButton;
	protected battle_main: BattleMain;
	protected fightName: cc.Label;
	private _viewPrefab: string;

	private _speed : number = 1;

	public constructor(path: string, battleType: EBattleType_Battle_Enum) {
		super();
		this.initRuntime();
		this._battleType = battleType;
		this._viewPrefab = path;
	}

	public initRuntime() {
		if (!this._root) {
			this._root = new cc.Node();
			let weight = this._root.addComponent(cc.Widget);
			weight.isAlignLeft = true;
			weight.left = 0;
			weight.isAlignTop = true;
			weight.top = 0;
			weight.isAlignRight = true;
			weight.right = 0;
			weight.isAlignBottom = true;
			weight.bottom = 0;
		}
		if (this._resBase == null) {
			this._resBase = new ResBase();
		}
		this._resBase.init(this._root);
	}

	
	public init(prefab: cc.Prefab): void {
		//初始化战斗
		if (!this._battleLayer) {
			this._battleLayer = cc.instantiate(prefab);
			this._root.addChild(this._battleLayer);
		}
		this.initUI()
	}

	protected initUI(){
		this.skipBtn = this._resBase.getComponent("skipBtn", GameButton);
		this.speedBtn = this._resBase.getComponent("speedBtn", GameButton);
		this.battle_main = this._resBase.getComponent("main", BattleMain);
		// this.img_round = this._resBase.getNode("img_round");
		this.fightName = this._resBase.getComponent("fightName", cc.Label);

		let config = BattleModule.Ins.getConfig(this._battleType);
		if (config && !config.isModal) {
			// this.btn_exit.node.active = false;
		} else {
			// this.btn_exit.node.active = true;
		}
		if (this.fightName) {
			this.fightName.string = config.name;
		}

		this.addEvents();
	}

	public start(uuid: string) {
		if(this._uuid != uuid){
			this._uuid = uuid;
			this.battle_main.setBattleUUID(this._uuid);

			if(this._battleType != EBattleType_Battle_Enum.EBattleTypeHangUpSystem
				&&this._battleType != EBattleType_Battle_Enum.EBattleTypeHangUpCompetition){
				this._speed = BattleModule.Ins.cacheVo.speed;
				this.battle_main.setTimeScale(this._speed);
			}
			console.log("BattleFrame start", uuid);
		}
	}
	

	private _delaySetHandle = undefined
	public focus(value: boolean): void {
		if (this.battle_main) this.battle_main.focusUpdate(value);
		
		if(this._delaySetHandle){
			clearTimeout(this._delaySetHandle)
			this._delaySetHandle = undefined
		}
		if(value){
			this._setRenderAble(true)
		}else{
			this._delaySetHandle = setTimeout(() =>{
				this._setRenderAble(false)
				this._delaySetHandle = undefined;
			}, 100);
		}
	}

	private _setRenderAble(value: boolean){
		if(this._battleLayer && this._battleLayer.isValid){
			UIUtils.setNodeRenderAble(this._battleLayer, value);
		}
	}

	public reset(){
		if(this.battle_main){
			this.battle_main.reset();
			this._uuid = ""
		}
	}

	public replay() {
		if(this._uuid != ""){
			this.battle_main &&	this.battle_main.setBattleUUID(this._uuid);
		}
	}

	public get isBattling(): boolean{
		if(this.battle_main && this.battle_main.isBattleEnd()){
			return true;
		}else{
			return false
		}
	}

	public get viewPrefab(): string{
		return this._viewPrefab
	}

	public get isInitUI(): boolean{
		return this._battleLayer ? true : false;
	}

	protected updateWidget() {
		let widget = this._root.getComponent(cc.Widget);
		if (widget != null) {
			widget.updateAlignment();
			let widgetS=this._root.getComponentsInChildren(cc.Widget);
			widgetS.forEach((w)=>{
				w.updateAlignment();
			})
		}
	}

	public setParent(layer: cc.Node, algin: boolean = false) {
		this._root.parent = layer;
		this._root.getComponent(cc.Widget).enabled = algin;
		if (algin) {
			this.updateWidget();
		}
	}


    onButtonSpeed() {
        this.log("点击信息按钮")
        this._speed = this._speed % BATTLE_MAX_SPEED_RATE + 1;
        this.battle_main.setTimeScale(this._speed)
		BattleModule.Ins.cacheVo.speed = this._speed;
		BattleModule.Ins.saveCacheData();
    }


	onSkip(){
		if(this.battle_main){
			this.battle_main.skip();
		}
	}
	

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	public addEvents() {
		if (this.skipBtn) {
			this.skipBtn.addListener(BtnEventType.OnTouchTap, this.onSkip, this);
		}
		if (this.speedBtn) {
			this.speedBtn.addListener(BtnEventType.OnTouchTap, this.onButtonSpeed, this);
		}
		// this.btn_exit.addListener(BtnEventType.OnTouchTap, this.battle_main.onExit, this.battle_main);

		// this.img_round.on(cc.Node.EventType.TOUCH_END, this.debugLog, this);
	}
	//移除监听 界面隐藏时就会调用
	public removeEvents() {
		if (this.skipBtn && this.battle_main) {
			this.skipBtn.removeListener(BtnEventType.OnTouchTap, this.onSkip, this);
		}
		if (this.speedBtn  && this.battle_main) {
			this.speedBtn.removeListener(BtnEventType.OnTouchTap, this.onButtonSpeed, this);
		}
		// this.btn_exit.removeListener(BtnEventType.OnTouchTap, this.battle_main.onExit, this.battle_main);
		// this.img_round.off(cc.Node.EventType.TOUCH_END, this.debugLog, this);
	}

	public destory() {
		this.removeEvents();
		
		if(this._delaySetHandle){
			clearTimeout(this._delaySetHandle)
			this._delaySetHandle = undefined
		}

		if(this.battle_main){
			this.battle_main.clear();
		}
		this.battle_main = undefined;

		if (this._battleLayer) {
			this._battleLayer.destroy();
			this.log("battle frame destory")
		}
		this._battleLayer = undefined;
		this._uuid = "";
	}

}
