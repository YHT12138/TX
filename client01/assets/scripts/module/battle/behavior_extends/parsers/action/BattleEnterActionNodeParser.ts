import { BaseMotion } from "../../../../../core/behavior_tree/componets/motion/base/BaseMotion";
import { TweenMotion } from "../../../../../core/behavior_tree/componets/motion/motions/TweenMotion";
import { UniformlinearMotion } from "../../../../../core/behavior_tree/componets/motion/motions/UniformlinearMotion";
import { MotionEventTypes } from "../../../../../core/behavior_tree/componets/motion/types/MotionEventTypes";
import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { BtParserStatusType } from "../../../../../core/behavior_tree/types/BtParserStatusType";
import { PosUtils } from "../../../../../core/utils/PosUtils";
import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EaseType } from "../../../../../extension/view/types/EaseType";
import { EBattleSide_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleCampPosType, BattleEnterSceneType } from "../../../define/BattleClientDef";
import { BattleUtils } from "../../../utils/BattleUtils";
import { BattleEnterActionBtNodeVo } from "../../data/action/BattleEnterActionBtNodeVo";

/**
 * 进场表现
 * chenxia
 * @export
 * @class BattleEnterActionNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class BattleEnterActionNodeParser extends ActionBtNodeParser<BattleEnterActionBtNodeVo> {
	
    //运动数据
	private _sceneMotionData: BaseMotion = undefined;

    private _motionData:List<BaseMotion> = new List<BaseMotion>();
	public doActionOnce() {
		let enterType = this._data.data.enterType
		if(enterType == BattleEnterSceneType.Normal){
			this.doType0();
		}else if(enterType == BattleEnterSceneType.LeftStand_RightMove){
			this.doType1Stage1();
		}else if(enterType == BattleEnterSceneType.LeftMove_RightDown){
			this.doType2Stage1();
		}else if(enterType == BattleEnterSceneType.LeftMove_RightStand){
			this.doType3Stage1();
		}else if(enterType == BattleEnterSceneType.LeftMove_RightMove){
			this.doType4Stage1();
		}
	}

	private doType0(){
		for (let i = 0; i < this._data.data.allEntity.length; i++) {
			const entityID = this._data.data.allEntity[i];
			let pos = this.blackboard.getEntityInitPos(entityID);
			this.blackboard.setEntityPos(entityID, pos);
			this.blackboard.setEntityMoveSpeed(entityID, 0);
			PosUtils.Ins.recover(pos);
		}
	}

	private doType1Stage1(){
		//LeftStand_RightMove
		for (let i = 0; i < this._data.data.allEntity.length; i++) {
			const entityID = this._data.data.allEntity[i];
			let pos = this.blackboard.getEntityInitPos(entityID);
			let campPos = this.blackboard.getEntityCampPosType(entityID);
			if(campPos == BattleCampPosType.Left){
				//直接设置位置
				this.blackboard.setEntityPos(entityID, pos);
				this.blackboard.setEntityMoveSpeed(entityID, 0);
			}else{
				this.blackboard.setEntityMoveSpeed(entityID, 1);
				let startPos = PosUtils.Ins.implXYZ(pos.x + 300, pos.y, pos.z);
				let  motion = new UniformlinearMotion();
				motion.init(entityID, startPos, pos, 1000);
				motion.addListener(MotionEventTypes.Complete, this.moveCompleteHandler, this)
				motion.addListener(MotionEventTypes.Update, this.moveUpdateHandler, this)
				this._motionData.add(motion);
				this.blackboard.setEntityPos(entityID, startPos);
				PosUtils.Ins.recover(startPos);
			}
			PosUtils.Ins.recover(pos);
		}
	}
	
	private doType1Stage3(){
		//LeftStand_RightMove
		for (let i = 0; i < this._data.data.allEntity.length; i++) {
			const entityID = this._data.data.allEntity[i];
			let campPos = this.blackboard.getEntityCampPosType(entityID);
			if(campPos == BattleCampPosType.Left){
				//直接设置位置
	
			}else{
				this.blackboard.setEntityMoveSpeed(entityID, 0);
			}
		}
	}
	
	private doType2Stage1(){
		// LeftMove_RightDown
		for (let i = 0; i < this._data.data.allEntity.length; i++) {
			const entityID = this._data.data.allEntity[i];
			let pos = this.blackboard.getEntityInitPos(entityID);
			let campPos = this.blackboard.getEntityCampPosType(entityID);
			if(campPos == BattleCampPosType.Left){
				//直接设置位置
				this.blackboard.setEntityPos(entityID, pos);
				this.blackboard.setEntityMoveSpeed(entityID, 1);
			}else{
				let startPos = PosUtils.Ins.implXYZ(pos.x, pos.y + 1000, pos.z);
				// let  motion = new TweenMotion();
				// motion.init(entityID, startPos, pos, 0.3, EaseType.OutSine);
				// motion.addListener(MotionEventTypes.Complete, this.moveCompleteHandler, this)
				// motion.addListener(MotionEventTypes.Update, this.moveUpdateHandler, this)

				let  motion = new UniformlinearMotion();
				motion.init(entityID, startPos, pos, 1800);
				motion.addListener(MotionEventTypes.Complete, this.moveCompleteHandler, this)
				motion.addListener(MotionEventTypes.Update, this.moveUpdateHandler, this)
				
				this._motionData.add(motion);
				this.blackboard.setEntityPos(entityID, startPos);
				this.blackboard.setEntityMoveSpeed(entityID, 0);
				PosUtils.Ins.recover(startPos);
			}
			PosUtils.Ins.recover(pos);

			//场景移动
			let scenePos = this.blackboard.getSceneBgPos();
			let sceneTargetPos = PosUtils.Ins.implXYZ(scenePos.x -851, scenePos.y, pos.z);

			let  sceneMotion = new UniformlinearMotion();
			sceneMotion.init(entityID, scenePos, sceneTargetPos, 1000,true);//处理 死亡动作 渐隐消失后 在移动
			sceneMotion.addListener(MotionEventTypes.Complete, this.moveSceneCompleteHandler, this)
			sceneMotion.addListener(MotionEventTypes.Update, this.moveSceneUpdateHandler, this)
			this._sceneMotionData = sceneMotion;
			PosUtils.Ins.recover(sceneTargetPos);
		}
	}

	private doType2Stage2(){
		// LeftMove_RightDown
		for (let i = 0; i < this._data.data.allEntity.length; i++) {
			const entityID = this._data.data.allEntity[i];
			let campPos = this.blackboard.getEntityCampPosType(entityID);
			if(campPos == BattleCampPosType.Left){
				//直接设置位置
				this.blackboard.setEntityMoveSpeed(entityID, 0);
			}else{
		
			}
		}
	}

	private doType2Stage3(){
		// LeftMove_RightDown
		for (let i = 0; i < this._data.data.allEntity.length; i++) {
			const entityID = this._data.data.allEntity[i];
			let campPos = this.blackboard.getEntityCampPosType(entityID);
			if(campPos == BattleCampPosType.Left){
				
			}else{
				this.blackboard.setEntityMoveSpeed(entityID, 0);
			}
		}
	}

	
	private doType3Stage1(){
		//LeftMove_RightStand
		for (let i = 0; i < this._data.data.allEntity.length; i++) {
			const entityID = this._data.data.allEntity[i];
			let pos = this.blackboard.getEntityInitPos(entityID);
			let campPos = this.blackboard.getEntityCampPosType(entityID);
			if(campPos == BattleCampPosType.Left){
				//直接设置位置
				this.blackboard.setEntityPos(entityID, pos);
				this.blackboard.setEntityMoveSpeed(entityID, 1);
			}else{
				let startPos = PosUtils.Ins.implXYZ(pos.x + 400, pos.y, pos.z);
				let  motion = new UniformlinearMotion();
				motion.init(entityID, startPos, pos, 1000);
				motion.addListener(MotionEventTypes.Complete, this.moveCompleteHandler, this)
				motion.addListener(MotionEventTypes.Update, this.moveUpdateHandler, this)
				this._motionData.add(motion);
				this.blackboard.setEntityPos(entityID, startPos);
				this.blackboard.setEntityMoveSpeed(entityID, 0);
				PosUtils.Ins.recover(startPos);
			}
			PosUtils.Ins.recover(pos);

			//场景移动
			let scenePos = this.blackboard.getSceneBgPos();
			let sceneTargetPos = PosUtils.Ins.implXYZ(scenePos.x -851, scenePos.y, pos.z);

			let  sceneMotion = new UniformlinearMotion();
			sceneMotion.init(entityID, scenePos, sceneTargetPos, 1000,true);////处理 死亡动作 渐隐消失后 在移动
			sceneMotion.addListener(MotionEventTypes.Complete, this.moveSceneCompleteHandler, this)
			sceneMotion.addListener(MotionEventTypes.Update, this.moveSceneUpdateHandler, this)
			this._sceneMotionData = sceneMotion;
			PosUtils.Ins.recover(sceneTargetPos);
		}
	}

	
	private doType3Stage2(){
		// LeftMove_RightStand
		for (let i = 0; i < this._data.data.allEntity.length; i++) {
			const entityID = this._data.data.allEntity[i];
			let campPos = this.blackboard.getEntityCampPosType(entityID);
			if(campPos == BattleCampPosType.Left){
				//直接设置位置
				this.blackboard.setEntityMoveSpeed(entityID, 0);
			}else{
		
			}
		}
	}


	private doType4Stage1(){
		//LeftMove_RightMove
		for (let i = 0; i < this._data.data.allEntity.length; i++) {
			const entityID = this._data.data.allEntity[i];
			let pos = this.blackboard.getEntityInitPos(entityID);
			let campPos = this.blackboard.getEntityCampPosType(entityID);
			if(campPos == BattleCampPosType.Left){
				//直接设置位置
				this.blackboard.setEntityMoveSpeed(entityID, 1);
				let startPos = PosUtils.Ins.implXYZ(pos.x - 400, pos.y, pos.z);
				this.blackboard.setEntityPos(entityID, startPos);
				let  motion = new UniformlinearMotion();
				motion.init(entityID, startPos, pos, 1000);
				motion.addListener(MotionEventTypes.Complete, this.moveCompleteHandler, this)
				motion.addListener(MotionEventTypes.Update, this.moveUpdateHandler, this)
				this._motionData.add(motion);
				PosUtils.Ins.recover(startPos);
			}else{
				let startPos = PosUtils.Ins.implXYZ(pos.x + 400, pos.y, pos.z);
				this.blackboard.setEntityMoveSpeed(entityID, 1);
				this.blackboard.setEntityPos(entityID, startPos);
				let  motion = new UniformlinearMotion();
				motion.init(entityID, startPos, pos, 1000);
				motion.addListener(MotionEventTypes.Complete, this.moveCompleteHandler, this)
				motion.addListener(MotionEventTypes.Update, this.moveUpdateHandler, this)
				this._motionData.add(motion);
				PosUtils.Ins.recover(startPos);
			}
			PosUtils.Ins.recover(pos);
		}
	}

	private doType4Stage3(){
		// LeftMove_RightStand
		for (let i = 0; i < this._data.data.allEntity.length; i++) {
			const entityID = this._data.data.allEntity[i];
			let campPos = this.blackboard.getEntityCampPosType(entityID);
			if(campPos == BattleCampPosType.Left){
				//直接设置位置
				this.blackboard.setEntityMoveSpeed(entityID, 0);
			}else{
				this.blackboard.setEntityMoveSpeed(entityID, 0);
			}
		}
	}


	/**
	 * @description: 移动过程
	 * @param args
	 * @return: 
	 */
	private moveUpdateHandler(motion:BaseMotion, args:any[])
	{
		let effectID = args[0]
		let pos = args[1]
		this.blackboard.setEntityPos(effectID, pos)
	}

    /**
     * @description: 子弹飞行播放完毕
     * @param args
     * @return: 
     */
	private moveCompleteHandler(motion:BaseMotion, args:any[])
	{
		let entityID = args[0]
		let pos = args[1]
		this.blackboard.setEntityPos(entityID, pos)
		motion.removeListener(MotionEventTypes.Complete, this.moveCompleteHandler, this);
		motion.removeListener(MotionEventTypes.Update, this.moveUpdateHandler, this);

	}

	private moveSceneUpdateHandler(motion:BaseMotion, args:any[])
	{
		let pos = args[1]
		this.blackboard.setScenePos(pos);
	}

	private moveSceneCompleteHandler(motion:BaseMotion, args:any[])
	{
		let scenePos = PosUtils.Ins.implXYZ(0,0,0);
		this.blackboard.setScenePos(scenePos);
		motion.removeListener(MotionEventTypes.Complete, this.moveSceneCompleteHandler, this);
		motion.removeListener(MotionEventTypes.Update, this.moveSceneUpdateHandler, this);
		this._sceneMotionData = undefined;
		let enterType = this._data.data.enterType
		if(enterType == BattleEnterSceneType.Normal){
			//
		}else if(enterType == BattleEnterSceneType.LeftStand_RightMove){
			//
		}else if(enterType == BattleEnterSceneType.LeftMove_RightDown){
			this.doType2Stage2();
		}else if(enterType == BattleEnterSceneType.LeftMove_RightStand){
			// 
			this.doType3Stage2();
		}
		PosUtils.Ins.recover(scenePos);
	}


	private resetSpeed(){
		let enterType = this._data.data.enterType
		if(enterType == BattleEnterSceneType.Normal){
			//
		}else if(enterType == BattleEnterSceneType.LeftStand_RightMove){
			this.doType1Stage3()
		}else if(enterType == BattleEnterSceneType.LeftMove_RightDown){
			this.doType2Stage3();
		}else if(enterType == BattleEnterSceneType.LeftMove_RightStand){
			// 
		}else if(enterType == BattleEnterSceneType.LeftMove_RightMove){
			this.doType4Stage3();
		}
	}

    public onUpdate(deltaTime:number){
        if(this._status == BtParserStatusType.Active){
			if(this._sceneMotionData){
				this._sceneMotionData.onUpdate(deltaTime);
			}else{
				let isAllCmp = true;
				for (let i = 0; i < this._motionData.length; i++) {
					let motion = this._motionData[i];
					motion?.onUpdate(deltaTime);
					if(!motion.isComplete){
						isAllCmp = false
					}
				}
				if(isAllCmp){
					this._status = BtParserStatusType.Complete;
					this.resetSpeed();
					this.onDestory();
				}
			}

        }
    }

	public onDestory(){
        for (let i = 0; i < this._motionData.length; i++) {
            let m = this._motionData[i];
            m?.onDestory();
        }
        this._motionData.clear()
        super.onDestory();
     }
}
