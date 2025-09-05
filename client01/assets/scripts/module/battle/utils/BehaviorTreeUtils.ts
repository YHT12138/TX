import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { Blackboard } from "../../../core/behavior_tree/base/Blackboard";
import { SkillVo } from "../../../core/behavior_tree/BehaviorGloableDef";
import { DirectionType } from "../../../core/behavior_tree/types/DirectionType";
import { EffectPositionBtType } from "../../../core/behavior_tree/types/EffectPositionBtType";
import { MoveToBtType } from "../../../core/behavior_tree/types/MoveToBtType";
import { PosUtils } from "../../../core/utils/PosUtils";
import { List } from "../../../extension/basecore/List";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { EBattleSide_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleCampPosType, BATTLE_EFFECT_POS } from "../define/BattleClientDef";
import { BattleUtils } from "./BattleUtils";


const center_pos_y = -35;

export class BehaviorTreeUtils
{

    static testFun : boolean = true;

    public static getSourceId(skillVoList: List<SkillVo>) : number{
        if(skillVoList.length > 0){
            return skillVoList.get(0).sourceId || 0;
        }else{
            return 0;
        }
    }
    
    public static effectPositionSelecter(blackboard: Blackboard | undefined, skillVoList: List<SkillVo>, posType: EffectPositionBtType, out ?: cc.Vec3) : cc.Vec3 | undefined{

        let position : cc.Vec3 | undefined = undefined;
        let dir = DirectionType.Back;
        let campPos = BattleCampPosType.None;
        let camp = 0
        if(skillVoList.length > 0 && skillVoList.get(0).sourceId > 0){
            let sourcdID = skillVoList.get(0).sourceId;
            campPos = blackboard.getEntityCampPosType(sourcdID) 
            camp = BattleUtils.GetCampByID(sourcdID)
            dir = (campPos == BattleCampPosType.Left) ? DirectionType.Back : DirectionType.Front;
        }

        switch (posType)
        {
            case EffectPositionBtType.Self:
                //自身
                if(skillVoList.length > 0 && blackboard){
                    let skillVo = skillVoList.get(0);
                    // if(skillVo.cmdVo){
                        // position = skillVo.cmdVo.touchPos.clone();
                    // }else 
                    if(skillVo.sourceId > 0){
                        position = blackboard.getEntityPos(skillVo.sourceId, out);
                    }
                }
                break;
            case EffectPositionBtType.Center:
                //战场中心
                position = PosUtils.Ins.implXYZ(0, center_pos_y, 0, out);
                break;

            case EffectPositionBtType.FriendForceCenter:
                //友方中心
                
                if(dir == DirectionType.Back){
                    position = PosUtils.Ins.implXYZ(-211, center_pos_y, 0, out);
                }else{
                    position = PosUtils.Ins.implXYZ(211, center_pos_y, 0, out);
                }

                break;

            case EffectPositionBtType.EnemyForceCenter:
                //敌方中心
                if(dir == DirectionType.Back){
                    position = PosUtils.Ins.implXYZ(211, center_pos_y, 0, out);
                }else{
                    position = PosUtils.Ins.implXYZ(-211, center_pos_y, 0, out);
                }
                break;

            case EffectPositionBtType.TargetCenter:
                //目标中心
                let xMin = 9999;
                let xMax = -9999;
                let pos = PosUtils.Ins.impl();
                for (let i = 0; i < skillVoList.length; i++) {
                    let skillVo = skillVoList.get(i);
                    let campB = BattleUtils.GetCampByID(skillVo.entityId);
                    if(campB != camp){
                        blackboard.getEntityInitPos(skillVo.entityId, pos);
                        xMin = Math.min(xMin,pos.x);
                        xMax = Math.max(xMax,pos.x);
                    }
                }
                PosUtils.Ins.recover(pos);
                position = PosUtils.Ins.implXYZ((xMax + xMin) * 0.5, center_pos_y, 0, out);
                break;
        }
        if(!position){
            position = PosUtils.Ins.implXYZ(0, 0, 0, out);
        }
        return position;
    }


    public static movePositionSelecter(blackboard: Blackboard | undefined, skillVoList: List<SkillVo>, posType: MoveToBtType, out ?: cc.Vec3) : cc.Vec3 | undefined{

        let position : cc.Vec3 | undefined;
        
        let curCamp = BattleCampPosType.None
        if(skillVoList.length > 0 && skillVoList.get(0).sourceId > 0){
            curCamp = blackboard.getEntityCampPosType(skillVoList.get(0).sourceId)
        }

        if(curCamp == BattleCampPosType.None){
            //返回战场中心
            return BehaviorTreeUtils.getForceCenter(blackboard, curCamp, out);
        }

        switch (posType)
        {
            case MoveToBtType.Self:
                let sourceID = BehaviorTreeUtils.getSourceId(skillVoList);
                if(sourceID>0){
                    position = blackboard.getEntityPos(sourceID, out);
                }
                break;
            case MoveToBtType.Target:
                position = BehaviorTreeUtils.getTargetsPosition(blackboard, skillVoList, out);
                break;
            case MoveToBtType.FriendField_Front:{
                let posFlag = `${curCamp}${1}`
                let posOffset = BATTLE_EFFECT_POS[posFlag.toString()];
                position = PosUtils.Ins.implXYZ(posOffset[0], posOffset[1], 0, out);
                break;
            }
            case MoveToBtType.FriendField:{
                let posFlag = `${curCamp}${2}`
                let posOffset = BATTLE_EFFECT_POS[posFlag.toString()];
                position = PosUtils.Ins.implXYZ(posOffset[0], posOffset[1], 0, out);
                break;
            }        
            case MoveToBtType.FriendField_Behind:{
                let posFlag = `${curCamp}${3}`
                let posOffset = BATTLE_EFFECT_POS[posFlag.toString()];
                position = PosUtils.Ins.implXYZ(posOffset[0], posOffset[1], 0, out);
                break;
            }
            case MoveToBtType.EnemyField_Front:{
                let posFlag = `${curCamp % 2 + 1}${1}`
                let posOffset = BATTLE_EFFECT_POS[posFlag.toString()];
                position = PosUtils.Ins.implXYZ(posOffset[0], posOffset[1], 0, out);
                break;
            }
            case MoveToBtType.EnemyField:{
                let posFlag = `${curCamp % 2 + 1}${2}`
                let posOffset = BATTLE_EFFECT_POS[posFlag.toString()];
                position = PosUtils.Ins.implXYZ(posOffset[0], posOffset[1], 0, out);
                break;
            }   
            case MoveToBtType.EnemyField_Behind:{
                let posFlag = `${curCamp % 2 + 1}${3}`
                let posOffset = BATTLE_EFFECT_POS[posFlag.toString()];
                position = PosUtils.Ins.implXYZ(posOffset[0], posOffset[1], 0, out);
                break;
            }   
            case MoveToBtType.Center:
                position = BehaviorTreeUtils.getForceCenter(blackboard, BattleCampPosType.None, out);
                break;
        }
    
        return position;
    }


    public static getTargetsPosition(blackboard: Blackboard | undefined, skillVoList:List<SkillVo>, out ?: cc.Vec3) : cc.Vec3 | undefined
    {
        if (skillVoList == undefined || skillVoList.length <= 0 || !blackboard)
            return undefined;

        let sourceID = BehaviorTreeUtils.getSourceId(skillVoList);
        let camp = BattleUtils.GetCampByID(sourceID);
        let campPos = blackboard.getEntityCampPosType(sourceID);

        let xMin = 9999;
        let yMin = 9999;
        let xMax = -9999;
        let yMax = -9999;

        let exit = false;
        let p = PosUtils.Ins.impl();
        for (let i = 0; i < skillVoList.length; i++)
        {
            let skillVo = skillVoList.get(i);
            if(skillVo.entityId){
                let target_camp = BattleUtils.GetCampByID(skillVo.entityId)
                if(target_camp != camp){
                    p = blackboard.getEntityPos(skillVo.entityId, p);
                    xMin = Math.min(xMin, p.x);
                    yMin = Math.min(yMin, p.y);
                    xMax = Math.max(xMax, p.x);
                    yMax = Math.max(yMax, p.y);
                    exit = true;
                }
            }
        }
        PosUtils.Ins.recover(p);

        if(!exit){
            return undefined;
        }

        if(campPos == BattleCampPosType.Left){
            return PosUtils.Ins.implXYZ(xMin, yMin + (yMax - yMin) / 2, 0, out);
        }else if(campPos == BattleCampPosType.Right){
            return PosUtils.Ins.implXYZ(xMax, yMin + (yMax - yMin) / 2, 0, out);
        }else{
            return PosUtils.Ins.implXYZ(0, 0, 0, out);
        }
    }

    /**
     * @description: 获取指定阵营的中心位置
     * @param camp
     * @return: 
     */
    public static getForceCenter(blackboard: Blackboard | undefined, camp:BattleCampPosType, out ?: cc.Vec3): cc.Vec3
    {
        switch (camp)
        {
            case BattleCampPosType.Left:
                return PosUtils.Ins.implXYZ(-265, center_pos_y, 0, out);
            case BattleCampPosType.Right:
                return PosUtils.Ins.implXYZ(265, center_pos_y, 0, out);
            default:
                return PosUtils.Ins.implXYZ(0, center_pos_y, 0, out);
        }
    }


    public static isEffectIDEnabled(blackboard: Blackboard | undefined, skillVo:SkillVo, effectIdIndex: string| undefined) : boolean{
        // if(!blackboard) return false;
        if(!effectIdIndex || effectIdIndex == "") return true;
        if(skillVo){
            if(skillVo.effectId <= 0){
                return true;
            }

            let cfg = SkillBaseLO.get(skillVo.skillId);
            if(!cfg){
                return true;
            }
            let skillEffectIDs = cfg.skillEffect || [];
            let eIdx = Number(effectIdIndex);
            if(eIdx > skillEffectIDs.length){
                return false //超过所以
            }
            let effectID = skillEffectIDs[eIdx-1];
            if(skillVo.effectId?.toString() == effectID.toString()){
                return true;
            }
            return false;
        }else{
            return false;
        }
    }


    public static setHpLineAnimation(node: cc.Node, nodeBg: cc.Node, value: number, tween: cc.Tween){

        if(Math.floor(nodeBg.width * 100) == Math.floor(value* 100) && Math.floor(node.width * 100) == Math.floor(value* 100)) return ;

        if(tween){
            tween.stop();
        }
        let curWidth = node.width;
        if(value <= curWidth){
            //血量小于的情况下

            //版本A
            // let preWidth = node.width;
            // node.width = value;
            // nodeBg.width = preWidth;

            //版本B
            node.width = value;
            tween = cc.tween(nodeBg)
                .to(0.3, {width: value}, { easing:  EaseUtils.GetEaseFun(EaseType.InSine) })
                .start();
        }else{
            //变大的情况
            nodeBg.width = curWidth;
            tween = cc.tween(node)
                .to(0.2, {width: value}, { easing:  EaseUtils.GetEaseFun(EaseType.InSine) })
                .start();
        }
        return tween;
    }


    // public static inSameBattle(blackboard: Blackboard| undefined, skillVoList:List<SkillVo>): boolean{

    //     if(!blackboard || skillVoList.length <= 0){
    //         return false;
    //     }
    //     let skillVo = skillVoList.get(0);
    //     if(blackboard.battleUUID == skillVo.battleUUID){
    //         return true;
    //     }else{
    //         return false;
    //     }
    // }

    public static inSameBattle(blackboard: Blackboard| undefined, skillVo:SkillVo): boolean{

        if(!blackboard){
            return false;
        }
        if(blackboard.battleUUID == skillVo.battleUUID){
            return true;
        }else{
            return false;
        }
    }

    public static canBeHit(blackboard: Blackboard | undefined, skillVo: SkillVo): boolean{

        if(!BehaviorTreeUtils.inSameBattle(blackboard, skillVo)){
            return false;
        }

        if(skillVo.baseResVo.life <= 0){
            return false;
        }

        if(blackboard){
            let skipType = blackboard.getEntitySkinType(skillVo.entityId);
            if(skipType == 1 || skipType == 2){
                return false;
            }
        }
        return true;
    }


    //皮肤
    public static getConduct(dermaCode: number, sConfig: SkillBaseLO){
        if(dermaCode && dermaCode > 0 &&  sConfig.derma){
            for (let i = 0; i < sConfig.derma.length; i++) {
                let t = sConfig.derma[i];
                if(t[0] == dermaCode){
                    return t[1].toString();
                }
            }
        }
        return sConfig.conduct.toString();
    }
}