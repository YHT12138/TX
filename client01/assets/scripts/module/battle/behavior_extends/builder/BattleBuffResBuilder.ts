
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
import { BattleSkillResVo } from "../../vos/res/BattleSkillResVo";
import { BattleBuilderContext } from "./BattleBuilderContext";
import { IBattleBuilder } from "./IBattleBuilder";

/**
 * buff结算的Res，服务器让我默认关联到上一个技能的结算里合并进去
 *
 * @export
 * @class BattleBuffResBuilder
 * @implements {IBattleBuilder}
 */
export class  BattleBuffResBuilder implements IBattleBuilder
{

    build(parentRoot : IBtNodeParser, command:BattleResVo, context: BattleBuilderContext){
        //创建一个单独的跟节点
        let parent = parentRoot;
        
        //通用结算表现
        let skillData = SkillBTDataLoader.Ins.getSkillVo("9001003")

        if(skillData){
            let node = undefined
            let contentParent = undefined
            //先获取当前栈id
            let curSourceID = context.curSourceID();
            //技能上下文判定
            let resContext = context.searchContextByBuffAccout(command.entityId);
            if(resContext){
                // BattleLog.log(this, "找到上下文", resContext)
                let contentParent = resContext.getContextNode();
                if(contentParent){
                    parent  = contentParent
                    
                    //为了防止报错，补全信息
                    command.skillResVo = new BattleSkillResVo();
                    command.skillResVo.skillId = resContext.skillID;
                    command.skillResVo.sourceId = curSourceID;

                    //同一个技能
                    let p = skillData.Node.find(ClassUtils.getClassName(HitBtNodeVo)) as HitBtNodeVo;
                    if(p){
                        //配置了结算节点, 仅创建子树
                        node = BehaviorTreeParserFactory.instance.createParser(p.Child, command);
                    }else{
                        //如果没有配置结算节点，则自动合并结算数据到子节点
                        parent.mergeSkillVo(new List<SkillVo>(command))
                        context.addContext(command.sourceId, command.skillId, command.entityId, contentParent, undefined, undefined)
                        return 
                    }

                }else{
                    BattleLog.log(this, i18n("逻辑上不存在进入这个分支"))
                }
            }else{
                //新技能周期
                node = BehaviorTreeParserFactory.instance.createParser(skillData.Node as BaseBtNodeVo, command);
                contentParent = node.find(ClassUtils.getClassName(HitBtNodeParser));
            }

            if(node){
                parent.addChild(node)
                if(!contentParent){
                    contentParent = node //没有配置结算节点，则以跟技能跟节点为结算节点
                }
                context.addContext(command.sourceId, command.skillId, command.entityId, contentParent, undefined, undefined)
            }
        }
    };
}