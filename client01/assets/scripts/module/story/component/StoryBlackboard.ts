import { CameraController } from "../../../component/camera/CameraController";
import { Blackboard } from "../../../core/behavior_tree/base/Blackboard";
import { SkillVo } from "../../../core/behavior_tree/BehaviorGloableDef";
import { BehaviorTree } from "../../../core/behavior_tree/BehaviorTree";
import { EffectManager } from "../../../core/behavior_tree/componets/effect/EffectManager";
import { IBtNodeParser } from "../../../core/behavior_tree/parsers/base/IBtNodeParser";
import { DirectionType } from "../../../core/behavior_tree/types/DirectionType";
import { BattleEntityData } from "../../battle/data/BattleDataDefine";
import { BattleCampPosType } from "../../battle/define/BattleClientDef";
import { StoryMgr } from "../StoryMgr";
import { StoryHUD } from "./StoryHUD";

const { ccclass, property } = cc._decorator;

/**
 * 黑板信息
 * 为了省事、显示层与黑板写在一起
 * @export
 * @class StoryBlackboard
 * @extends {StoryBlackboard}
 */
@ccclass
export class StoryBlackboard extends Blackboard {

	public battleUUID: string;

	//hud管理组件
	@property(cc.Node)
	hudNode: cc.Node = undefined;

	@property(CameraController)
	camera: CameraController = undefined;

	@property(cc.Node)
	behaviorTreeNode: cc.Node = undefined;

	private hud!: StoryHUD;
	private _effectManager!: EffectManager;
	behaviorTree!: BehaviorTree;

	_timeScale: number = 1;

	onLoad() {
		this.hud = this.hudNode.getComponent(StoryHUD);
		this.effectMgr = this.hudNode.getComponent(EffectManager);
		this.behaviorTree = this.behaviorTreeNode.getComponent(BehaviorTree);
	}

	//这里是组件接口
	start() {
		// [3]
		// this.camera.setCameraEnable(false);
	}

	public setBattleRound(round: number) {}

	public getEnitiyScale(entityID: number): number {
		return 1;
	}

	public getBattleRound(): number {
		return 0;
	}

	public getEntityData(entityID: number): BattleEntityData {
		return null;
	}

	public getEntityPos(entityID: number, out ?: cc.Vec3): cc.Vec3 {
		return null;
	}

	public getEntityInitPos(entityID: number, out ?: cc.Vec3): cc.Vec3 | undefined {
		return undefined;
	}

	public setEntityPos(entityID: number, pos: cc.Vec3) {}

	public setEntityVisible(entityID: number, visible: boolean) {}

	public onEnitityBeiginAction(entityID: number) {}

	public onEnitityEndAction(entityID: number) {}

	public updateEntityLife(entityID: number, life: number) {}

	public getEntityLife(entityID: number): number{ return 0}

	public updateEntityAnger(entityID: number, anger: number) {}

	public executeRes(resVo: SkillVo) {}

	public yellSkill(entityID: number, skillID: number) {}

	public playAction(entityID: number, action: string, timeScale: number, timeScaleReset: boolean) {}

	public playBattleEnd() {}
	public playSound(path: string) {}

    public startRecordHit(entityID: number, skillID: number) {};

    public finishRecordHit() {};

    public doExpress(string:string, params:any): any{}

	public createRole(pid: number, name: string, modle: string, pos: cc.Vec2, dir: number, visible: boolean, block: boolean) {
		console.log("createRole", pid);
	}

	public showDialogue(contentId: number, isFist: boolean, isLast: boolean, callback: () => void) {
		this.hud.playDialogue(contentId, isFist, isLast, callback);
	}

	public setFullBlackOpacity(opacity: number, duration: number, callback: () => void) {
		this.hud.setFullBlackOpacity(opacity, duration, callback);
	}

	public setChapterNameOpacity(opacity: number, duration: number, callback: () => void) {
		this.hud.setChapterNameOpacity(opacity, duration, callback);
	}

	public setBlackOpacity(opacity: number, duration: number, callback: () => void) {
		this.hud.setBlackOpacity(opacity, duration, callback);
	}

	public removeRole(pid: number) {
	}

	public shakeCamera(time: number, range: number, count: number, decay: number) {
		// this.camera.shakeCamera(time, range, count, decay);
	}

	public playCameraAnimation(name: string) {
		// let animationCmp = this.camera.node.getComponent(cc.Animation);
		// animationCmp?.play(name);
	}

	public getCampPosType(camp: number): BattleCampPosType {
		return BattleCampPosType.None
	}

	public getEntityCampPosType(entityID: number): BattleCampPosType {
		return BattleCampPosType.None
	}

	public skip() {
		this.clear();
	}

	play() {
		this.hud.play();
		this._effectManager.play();
		// this.camera.setCameraEnable(true);
	}

	startPlay() {
		this.hud.playStage();
	}

	endPlay() {
		this.hud.endStage();
		setTimeout(() => {
			StoryMgr.Ins.stopStory();
		}, StoryHUD.BG_APPEAR_DURATION * 1000);
	}

	pause() {
		this.hud.pause();
		this._effectManager.pause();
	}

	setTimeScale(value: number) {
		this._timeScale = value;
		this.hud.setTimeScale(value);
		this._effectManager.setTimeScale(value);
	}

	getTimeScale(): number {
		return this._timeScale;
	}

	public addSyncRun(parser: IBtNodeParser) {
		this.behaviorTree.addSyncRun(parser);
	}

	//------特效相关接口

	set effectMgr(value: EffectManager) {
		this._effectManager = value;
	}

	get effectMgr(): EffectManager {
		return this._effectManager;
	}

	public getSceneBgPos(): cc.Vec3 {
		return cc.v3(0,0,0);
	}
	public setScenePos(pos: cc.Vec3) {
		// throw new Error("Method not implemented.");
	}
	public setEntityMoveSpeed(entityID: number, speed: number): void {
		// throw new Error("Method not implemented.");
	}
	public setEntityOpatity(entityID: number, opacity: number): void {
		// throw new Error("Method not implemented.");
	}
	public playBattleStart(): void {
		// throw new Error("Method not implemented.");
	}

	public setEntityDirection(entityID: number, direction: DirectionType): void {
		// throw new Error("Method not implemented.");
	}
	//--特效相关接口

	clear() {
		this.hud.clear();
		this.effectMgr.clear();
	}

	onDestroy() {
		this.clear();
	}
}
