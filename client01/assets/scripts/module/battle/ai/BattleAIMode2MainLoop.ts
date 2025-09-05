import { SkillVo } from "../../../core/behavior_tree/BehaviorGloableDef";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleAIDamageType, BattleEntityType } from "../define/BattleClientDef";
import { BattleResVo } from "../vos/res/BattleResVo";
import { BattleUserCmdResVo } from "../vos/res/BattleUserCmdResVo";
import { BattleAIEntityProcess } from "./BattleAIEntityProcess";
import { BattleAIReportHelper } from "./BattleAIReportHelper";
import { BattleAIUtils } from "./BattleAIUtils";
import { BattleAIWorldData } from "./data/BattleAIWorldData";
import { BattleAITargetFilterMgr } from "./skills/search/BattleAITargetFilterMgr";

@RefClass
export class BattleAIMode2MainLoop {
    //AI主线程
    public static procress(world: BattleAIWorldData, dt: number) {

        if (!world.isEnd) {
            //处理阶段
            world.time += dt;
            // world.customDt += dt;
            // //讲
            // if (world.customDt < 0.1) {
            //     return;
            // }
            //处理输入指令
            BattleAIMode2MainLoop.procressCmd(world);
        }
    }

    // public static procressRes(skillVo: SkillVo, world: BattleAIWorldData) {

    //     if (!skillVo.baseResVo) return;

    //     //只处理血量变化
    //     let entityID = skillVo.baseResVo.entityId;
    //     if (entityID <= 0) return

    //     let entity = world.entites[entityID];
    //     if (entity) {
    //         let cLife = entity.getAttr(EAttrType_Battle_Enum.Life);
    //         BattleAIEntityProcess.changeEntityLife(entity, skillVo.baseResVo.life - cLife);
    //     }
    // }

    private static procressCmd(world: BattleAIWorldData) {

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
                                let enemy = entites.get(l);

                                let res = BattleAIReportHelper.newRes(enemy, torch, effect);
                                let value = torch.getAttr(EAttrType_Battle_Enum.Atk);
                                // 每次最多扣一半血
                                // let life = enemy.getAttr(EAttrType_Battle_Enum.Life);
                                // let realV = Math.min(Math.floor(life/2), value);
                                res.value = -value
                                res.status = 0;
                                //处理血量
                                // enemy.attrChanged(EAttrType_Battle_Enum.Life, -realV, 0);
                                res.life = enemy.life  
                                let cmdVo = undefined
                                if (pos) {
                                    cmdVo = new BattleUserCmdResVo(pos);
                                }
                                world.lastTorchCmd =  BattleAIReportHelper.postCmdRes(res, world, cmdVo, true, false);
                            }
                        } else {
                            BattleAIUtils.torchFakeAttack(world, pos);
                        }

                    }
                }
            }
            world.cmd.length = 0;
        }
    }
}