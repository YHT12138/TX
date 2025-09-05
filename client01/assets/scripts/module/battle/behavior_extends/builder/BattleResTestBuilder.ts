/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-04-20 13:45:13
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-20 14:18:35
 */
import { SkillVo } from "../../../../core/behavior_tree/BehaviorGloableDef";
import { BehaviorTreeParserFactory } from "../../../../core/behavior_tree/BehaviorTreeParserFactory";
import { BaseBtNodeVo } from "../../../../core/behavior_tree/data/base/BaseBtNodeVo";
import { HitBtNodeVo } from "../../../../core/behavior_tree/data/composite/HitBtNodeVo";
import { IBtNodeParser } from "../../../../core/behavior_tree/parsers/base/IBtNodeParser";
import { HitBtNodeParser } from "../../../../core/behavior_tree/parsers/decorator/HitBtNodeParser";
import { SkillBTDataLoader } from "../../../../core/behavior_tree/SkillBTDataLoader";
import { List } from "../../../../extension/basecore/List";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { BattleLog } from "../../utils/BattleLog";
import { BattleResVo } from "../../vos/res/BattleResVo";
import { BattleBuilderContext } from "./BattleBuilderContext";
import { IBattleBuilder } from "./IBattleBuilder";

/**
 * 测试模式下
 *
 * @export
 * @class BattleResTestBuilder
 * @implements {IBattleBuilder}
 */
export class  BattleResTestBuilder implements IBattleBuilder
{

    build(parentRoot : IBtNodeParser, command:BattleResVo, context: BattleBuilderContext){
        //创建一个单独的跟节点
        let parent = parentRoot;
        // BattleLog.log(this, "开始构建", command.sourceId, command.skillId, command.entityId)
        let skillData = null;
        if(command.skillId  && command.skillId > 0){
            skillData = SkillBTDataLoader.Ins.getSkillVo(command.skillId.toString());
            if(!skillData){
                skillData = SkillBTDataLoader.Ins.getSkillVo("9001001")
            }
        }else{
            //通用结算表现
            skillData = SkillBTDataLoader.Ins.getSkillVo("9001003")
        }
        if(skillData){
            let node = undefined
            let hitNode = undefined
            //技能上下文判定
            let resContext = context.searchContext(command.sourceId, command.skillId, command.entityId);
            if(resContext){
                // BattleLog.log(this, "找到上下文", resContext)
                let parentHitNode = resContext.getContextNode();
                if(parentHitNode){
                    parent  = parentHitNode
                    if(resContext.skillID == command.skillId){
                        //同一个技能
                        let p = skillData.Node.find(ClassUtils.getClassName(HitBtNodeVo)) as HitBtNodeVo;
                        if(p){
                            //配置了结算节点, 仅创建子树
                            node = BehaviorTreeParserFactory.instance.createParser(p.Child, command);
                            hitNode = parent
                        }else{
                            //如果没有配置结算节点，则自动合并结算数据到子节点
                            hitNode = parent
                            parent.mergeSkillVo(new List<SkillVo>(command))
                            context.addContext(command.sourceId, command.skillId, command.entityId, hitNode, undefined, undefined)
                            return 
                        }
                    }else{
                        //不同技能，push技能周期
                        node = BehaviorTreeParserFactory.instance.createParser(skillData.Node as BaseBtNodeVo, command);
                        hitNode = node.find(ClassUtils.getClassName(HitBtNodeParser));
                    }
                }else{
                    BattleLog.log(this, i18n("逻辑上不存在进入这个分支"))
                }
            }else{
                // BattleLog.log(this, "不是上下文, 另起")
                //新技能周期
                node = BehaviorTreeParserFactory.instance.createParser(skillData.Node as BaseBtNodeVo, command);
                hitNode = node.find(ClassUtils.getClassName(HitBtNodeParser));
            }

            if(node){
                parent.addChild(node)
                if(!hitNode){
                    hitNode = node //没有配置结算节点，则以跟技能跟节点为结算节点
                }
                context.addContext(command.sourceId, command.skillId, command.entityId, hitNode, undefined, undefined)
            }
        }
    };
}