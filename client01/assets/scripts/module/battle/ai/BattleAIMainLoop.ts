import { RefClass } from "../../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum, EBattleSide_Battle_Enum, EConditionType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleEntityType, BattleWinWay } from "../define/BattleClientDef";
import { BattleUtils } from "../utils/BattleUtils";
import { BattleUserCmdResVo } from "../vos/res/BattleUserCmdResVo";
import { BattleAIEntityProcess } from "./BattleAIEntityProcess";
import { BattleAIReportHelper } from "./BattleAIReportHelper";
import { BattleAIUtils } from "./BattleAIUtils";
import { BattleAIWorldData } from "./data/BattleAIWorldData";
import { BattleAITargetFilterMgr } from "./skills/search/BattleAITargetFilterMgr";
import { BattleAITriggerMgr } from "./skills/trigger/BattleAITriggerMgr";

/*
* 
*
*
*/
@RefClass
export class BattleAIMainLoop {
    //AI主线程
    public static procress(world: BattleAIWorldData, dt: number) {

        if (!world.isEnd) {
            //处理阶段
            world.time += dt;
            
            //处理输入指令
            BattleAIMainLoop.procressPreCmd(world);

            if(!world.isSleep){
                //非休眠模式
                
                if (world.doList.length <= 0 && world.willInNextRound) {
                    world.willInNextRound = false;
                    //执行阶段，生成执行序列
                    //回合开始
                    BattleAIMainLoop.startOneRound(world);
                    //【被动触发】
                    if (world.round == 1) {
                        BattleAITriggerMgr.Ins.triggerEvent(EConditionType_Battle_Enum.BeginBattle, world);    
                    }
                    if(world.round > 0){
                        BattleAITriggerMgr.Ins.triggerEvent(EConditionType_Battle_Enum.RoundNumEach, world);
                    }
                    //生成出手队列
                    BattleAIMainLoop.procressRound(world);
                    //回合开始前结算
                    BattleAIEntityProcess.procressOnRoundStart(world, dt);
                }

                if(world.triggerSkillRes.length > 0){
                    for (let i = 0; i < world.triggerSkillRes.length; i++) {
                        let res = world.triggerSkillRes[i];  
                        let key = BattleAIUtils.getSkillDoingKey(res.sourceId, res.skillId);
                        let info = world.waitSkills.getValue(key)
                        if(info && info.removeRes(res.idxID) > 0) {
                            // console.log("触发了RES", res.sourceId, res.skillId, res.idxID,  res.battleUUID, world.uuid)
                            BattleAIEntityProcess.tiggerSkillEffect(world, res);
                        }
                        if(info && info.resIDs.length <= 0 && info.quick){
                            info.timeout = 0;
                        }
                    }
                    world.triggerSkillRes.length = 0
                }

                let skip =false;
                //设置完成
                if(world.skillDone.length > 0){
                    for (let i = 0; i < world.skillDone.length; i++) {
                        let res = world.skillDone[i];
                        let key = BattleAIUtils.getSkillDoingKey(res.sourceID, res.skillID);
                        let info = world.waitSkills.getValue(key)
                        if(info){
                            info.timeout = 0;
                            // console.log("播放完成实操",res.sourceID, res.skillID, JSON.stringify(info.resIDs));
                            world.waitSkills.remove(key);
                            world.lasSkillid = info.skillID;
                            world.lasSoureid = info.sourceID;
                        }
                    }
                    world.skillDone.length = 0
                }
                
                //自动计时清理
                for (let i = world.waitSkills.length - 1;  i >= 0 ; i--) {
                    let info = world.waitSkills.getValueByIndex(i);
                    if(info){
                        info.timeout -= dt;
                        if(info.timeout < 0){
                            // console.log("看看的", JSON.stringify(info.resIDs));
                            // if(info.resIDs.length > 0){
                            //     let key = world.waitSkills.getKeyByIndex(i);
                            //     console.log("数据异常，请留意", key);
                            // }
                            world.waitSkills.removeAt(i);
                            // console.log("播放结束", info.sourceID, info.skillID);
                            world.lasSkillid = info.skillID;
                            world.lasSoureid = info.sourceID;
                        }
                    }
                }

                //进入技能表现概念算了
                if(world.waitSkills.length <= 0){
                    if(world.lasSkillid && world.lasSoureid){
                        BattleAIEntityProcess.onSkillDoneEvent(world.lasSoureid, world.lasSkillid, world);
                        world.lasSkillid = 0;
                        world.lasSoureid = 0;
                    }
                    
                    //执行英雄
                    BattleAIEntityProcess.procress(world, dt);
                }
        
                if (world.doList.length <= 0 && world.waitSkills.length <= 0) {
                    //回合结束
                    BattleAIMainLoop.endOneRound(world);
                    world.willInNextRound = true;
                    //回合后结算
                    BattleAIEntityProcess.procressOnRoundEnd(world, dt);
                    //检查胜利条件
                    BattleAIMainLoop.checkBattleEnd(world);
                }
            }

            if (world.checkResult) {
                //检查胜利条件
                // console.log("检查胜利条件",world.doList[0]);
                BattleAIMainLoop.checkBattleEnd(world);
                world.checkResult = false;
            }

            if (world.isEnd) {
                //处理结束
                world.willInNextRound = false;
                world.agency.battleEnd(world.result);
                world.triggerSkillRes.length = 0;
            }
        }
    }

    private static checkBattleEnd(world: BattleAIWorldData) {

        if (world.winWay == BattleWinWay.Normal) {

            if (world.round > world.maxRound) {
                world.isEnd = true;
                world.result = 2;
            } else {
                let campFlag = [true, true, true];
                for (let i = 0; i < world.entites.length; i++) {
                    let entity = world.entites.getValueByIndex(i);
                    let camp = BattleUtils.GetCampByID(entity.id)
                    if (entity.entityType == BattleEntityType.HERO && !entity.isDead) {
                        campFlag[camp] = false;
                    }
                }

                if (!campFlag[2] && !campFlag[1]) {
                    //
                } else {
                    world.result = (campFlag[2] && !campFlag[1]) ? 1 : 2;
                }

                if (world.result != 0) {
                    world.isEnd = true;
                }
            }
        } else {
            let campFlag = [true, true, true];
            for (let i = 0; i < world.entites.length; i++) {
                let entity = world.entites.getValueByIndex(i);
                let camp = BattleUtils.GetCampByID(entity.id)
                if (entity.entityType == BattleEntityType.HERO && !entity.isDead) {
                    campFlag[camp] = false;
                }
            }
            world.result = campFlag[2] ? 1 : world.result;
            if (world.result != 0) {
                world.isEnd = true;
            }
        }
    }

    private static procressRound(world: BattleAIWorldData) {
        //处理出手速度  
        world.doList.length = 0;
        let entites = BattleAIUtils.getAlivedEntitesByType(world, BattleEntityType.HERO);
        let targets = BattleAIUtils.sortEntitesByAttrType(entites, EAttrType_Battle_Enum.Speed);
        //生成执行队列

        let teamFlag = {}
        for (let i = 0; i < targets.length; i++) {
            const element = targets[i];
            let camp = BattleUtils.GetCampByID(element.id);
            teamFlag[camp] = true;
            world.doList.push(element.id);
        }

        if (!teamFlag[EBattleSide_Battle_Enum.EBattleSideAttack]) {
            //我方无单位，进入回合休眠状态
            world.isSleep = true;
        }
    }

    private static startOneRound(world: BattleAIWorldData) {
        world.agency.startOneRound(world.round)
    }


    private static endOneRound(world: BattleAIWorldData) {

        world.agency.endEndRound(world.round)
        world.round = world.round + 1;
    }

    private static procressPreCmd(world: BattleAIWorldData) {

        // console.log("进来触发",world.time);
        let torchs = BattleAIUtils.getAlivedEntitesByType(world, BattleEntityType.TORCH);
        if (world.cmd.length > 0 && torchs.length > 0) {
            let torch = torchs[0];
            for (let i = 0; i < world.cmd.length; i++) {
                let c = world.cmd[i];
                let pos = c.pos;

                let skillIndex = 0;
                if (!pos) {
                    //自动技能
                    skillIndex = 1;
                }
            
                if (skillIndex < torch.skillLst.length) {
                    for (let k = 0; k < torch.skillLst[skillIndex].effectLst.length; k++) {
                        let effect = torch.skillLst[skillIndex].effectLst[k];
                        let allAlivedTarget = BattleAIUtils.getAlivedEntitesByType(world, BattleEntityType.HERO);
                        let entites1 = BattleAITargetFilterMgr.getEntitesByTargetType(torch, allAlivedTarget, effect.targetType);
                        let filter = BattleAITargetFilterMgr.Ins.getFilter(effect.hurtTarget);
                        let entites = filter.filter(entites1, effect.hurtTargetNum);
                        if (entites && entites.length > 0) {
                            
                            for (let l = 0; l < entites.length; l++) {
                                let enemy = entites[l];
                                let res = BattleAIReportHelper.newRes(enemy, torch, effect);
                                let cmdVo = undefined
                                if (pos) {
                                    cmdVo = new BattleUserCmdResVo(pos);
                                }
                                world.lastTorchCmd = BattleAIReportHelper.postCmdRes(res, world, cmdVo)
                            }
                        } else {
                            BattleAIUtils.torchFakeAttack(world, pos);
                        }
                    }
                }
            }
            world.cmd.length = 0;
        }

        if(world.triggerCmdRes.length > 0){
            for (let i = 0; i < world.triggerCmdRes.length; i++) {
                let res = world.triggerCmdRes[i];
                //火炬结算
                BattleAIEntityProcess.tiggerCmdSkillEffect(world ,res);
            }
            world.triggerCmdRes.length = 0
        }
    }
}