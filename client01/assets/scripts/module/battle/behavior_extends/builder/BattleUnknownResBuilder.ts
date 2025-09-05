
import { SkillVo, BehaviorGloableDef } from "../../../../core/behavior_tree/BehaviorGloableDef";
import { BehaviorTreeParserFactory } from "../../../../core/behavior_tree/BehaviorTreeParserFactory";
import { MoveBackBtNodeVo } from "../../../../core/behavior_tree/data/action/MoveBackBtNodeVo";
import { BaseBtNodeVo } from "../../../../core/behavior_tree/data/base/BaseBtNodeVo";
import { HitBtNodeVo } from "../../../../core/behavior_tree/data/composite/HitBtNodeVo";
import { IBtNodeParser } from "../../../../core/behavior_tree/parsers/base/IBtNodeParser";
import { HitBtNodeParser } from "../../../../core/behavior_tree/parsers/decorator/HitBtNodeParser";
import { SkillBTDataLoader } from "../../../../core/behavior_tree/SkillBTDataLoader";
import { List } from "../../../../extension/basecore/List";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { SBattleRes_BattleDef_S2C } from "../../../../proxy/proto/BattleDefProto";
import { BattleLog } from "../../utils/BattleLog";
import { BattleResVo } from "../../vos/res/BattleResVo";
import { EntityEndBtNodeVo } from "../data/action/EntityEndBtNodeVo";
import { EntityStartBtNodeVo } from "../data/action/EntityStartBtNodeVo";
import { BattleBuilderContext } from "./BattleBuilderContext";
import { IBattleBuilder } from "./IBattleBuilder";

/**
 * 测试模式下
 *
 * @export
 * @class BattleUnknownResBuilder
 * @implements {IBattleBuilder}
 */
export class  BattleUnknownResBuilder implements IBattleBuilder
{

    build(parentRoot : IBtNodeParser, command:BattleResVo, context: BattleBuilderContext){
        //创建一个单独的跟节点
        let parent = parentRoot;
        
        //通用结算表现
        let skillData = SkillBTDataLoader.Ins.getSkillVo("9001003")
        if(skillData){
            let node = undefined
            let hitNode = undefined
            //技能上下文判定
            
            //先获取当前栈id
            let curSourceID = context.curSourceID();

            let resContext = context.searchContextByBuffAccout(command.sourceId);
            if(resContext){
                // this.log("找到上下文", resContext)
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
                // this.log("不是上下文, 另起")
                //新技能周期
                if(curSourceID>0){
                    //手动创建一个回退的节点，理论上可以放回行为树配置 TODO
                    let res = new SBattleRes_BattleDef_S2C();
                    res.entityId = curSourceID;
                    res.sourceId = curSourceID;
                    res.value = 0
                    res.life = 0;
                    res.anger = 0;
                    res.skillId = 1;
                    res.effectId = 0;

                    let moveBackVo = new MoveBackBtNodeVo();
                    moveBackVo.Speed = BehaviorGloableDef.MOVE_BACK_SPEED;
                    
                    let p = BehaviorTreeParserFactory.instance.createParser(moveBackVo, new BattleResVo(res));
                    parent.addChild(p);
                    
                    //创建一个出手结束的行为节点
                    let entityEndVo = new EntityEndBtNodeVo();
                    entityEndVo.entityID = curSourceID;

                    let entityEndParser = BehaviorTreeParserFactory.instance.createParser(entityEndVo);
                    parent.addChild(entityEndParser);
                }

                //创建一个新的出手
                let newSourceID = context.curSourceID();
                if(newSourceID > 0){
                    let entityStartVo = new EntityStartBtNodeVo();
                    entityStartVo.entityID = newSourceID;
                    parent.addChild(BehaviorTreeParserFactory.instance.createParser(entityStartVo));
                }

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