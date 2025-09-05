/**
 * @description: 喊技能
 * @author: Zeros
 */
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { BattleEntityData } from "../../../../module/battle/data/BattleDataDefine";
import { BattleCampPosType, BattleEntityType } from "../../../../module/battle/define/BattleClientDef";
import { BattlePathUtils } from "../../../../module/battle/utils/BattlePathUtils";
import { BattleUtils } from "../../../../module/battle/utils/BattleUtils";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { PosUtils } from "../../../utils/PosUtils";
import { ResPathUtils } from "../../../utils/ResPathUtils";
import { YellSkillEffect } from "../../componets/effect/effects/YellSkillEffect";
import { PlayYellSkillBtNodeVo } from "../../data/action/PlayYellSkillBtNodeVo";
import { CoordType } from "../../types/CoordType";
import { DirectionType } from "../../types/DirectionType";
import { EffectLayerBtType } from "../../types/EffectLayerBtType";
import { EffectActionBtNodeParser } from "./EffectActionBtNodeParser";

@RefClass
export class PlayYellSkillBtNodeParser extends EffectActionBtNodeParser<PlayYellSkillBtNodeVo>
{
    /**
     * @description: 开始播放
     */
    public doActionOnce(){


        let timeScale = this.blackboard.getTimeScale();
        this._duration = this._data.PlayTime + 0.5;
        let sourceId = undefined;
        if(this._skillVoList.length > 0){
            let skillVo = this._skillVoList.get(0)
            if(skillVo && skillVo.sourceId){
                sourceId = skillVo.sourceId;
                let heroData = this.blackboard.getEntityData(skillVo.sourceId) as BattleEntityData;
                // if(heroData.entityType == BattleEntityType.HERO){
                    // this.log("PlayActionBtNodeParser", skillVo, this._data);
                    // this.blackboard?.yellSkill(skillVo.sourceId, skillVo.skillId);
                    let campPos = this.blackboard.getEntityCampPosType(skillVo.sourceId);
                    let effect = PoolMgr.Ins.impl(YellSkillEffect);
                    let effectPath = "battleSkillRes/prefabs/yellSkillEffect";
                    effect.pathWillLoad = effectPath;
                    effect.model = heroData.model;
                    effect.timeScale = timeScale;
                    effect.animationName = effectPath;
                    let offset : cc.Vec3
                    if(campPos == BattleCampPosType.Left){
                        offset = PosUtils.Ins.implXYZ(-180, 180, 0);
                    }else{
                        offset = PosUtils.Ins.implXYZ(180, 180, 0);
                    }
                    
                    let pos2 = BehaviorTreeUtils.getForceCenter(this.blackboard, campPos);
                    effect.position = pos2.addSelf(offset);
                    let dir = campPos == BattleCampPosType.Left ? DirectionType.Front : DirectionType.Back;
                    effect.direction = dir;
                    effect.duration = this._data.PlayTime + 0.5;
                    effect.layer = EffectLayerBtType.MSG;
                    effect.skillID = skillVo.skillId;
                    this.addEffect(effect);

                    PosUtils.Ins.recover(offset);
                    PosUtils.Ins.recover(pos2);
                // }else{
                //     this.blackboard.yellSkill(skillVo.sourceId, skillVo.skillId);
                // }
            }
        }

        // let focusList = new List<number>();
        // focusList.push(sourceId);
        // let sCamp = BattleUtils.GetCampByID(sourceId);
        // for (let i = 0; i < this._skillVoList.length; i++) {
        //     let skillVo = this._skillVoList[i];
        //     if(skillVo.skillId > 0 && skillVo.effectId > 0){
        //         let eCamp = BattleUtils.GetCampByID(skillVo.entityId);
        //         let flag = true;
        //         switch(this._data.FocusType){
        //             case CoordType.Friend:{
        //                 flag = (sCamp == eCamp);
        //                 break;
        //             }case CoordType.Enemy:{
        //                 flag = (sCamp != eCamp);
        //                 break;
        //             }default:{
        //                 flag = true;
        //                 break;
        //             }
        //         }
        //         if(flag && focusList.indexOf(skillVo.entityId)<0){
        //             focusList.push(skillVo.entityId);
        //         }
        //     }
        // }
        // this._blackboard.focusEntites(focusList);
    };

    public getCostTime(){
        return this._data.PlayTime + 0.5;
    }
    
}