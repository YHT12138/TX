import { SkillBaseLO } from "../../../../config/SkillBaseLO";
import { SkillVo } from "../../../../core/behavior_tree/BehaviorGloableDef";
import { BehaviorTreeParserFactory } from "../../../../core/behavior_tree/BehaviorTreeParserFactory";
import { BaseBtNodeVo } from "../../../../core/behavior_tree/data/base/BaseBtNodeVo";
import { HitBtNodeVo } from "../../../../core/behavior_tree/data/composite/HitBtNodeVo";
import { IBtNodeParser } from "../../../../core/behavior_tree/parsers/base/IBtNodeParser";
import { HitBtNodeParser } from "../../../../core/behavior_tree/parsers/decorator/HitBtNodeParser";
import { SkillBTDataLoader } from "../../../../core/behavior_tree/SkillBTDataLoader";
import { List } from "../../../../extension/basecore/List";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { BattleResVo } from "../../vos/res/BattleResVo";
import { BattleBuilderContext } from "./BattleBuilderContext";
import { IBattleBuilder } from "./IBattleBuilder";
import { ESkillActionType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleUtils } from "../../utils/BattleUtils";
import { BattleLog } from "../../utils/BattleLog";
import { BehaviorTreeUtils } from "../../utils/BehaviorTreeUtils";

export class BattleResBuilder implements IBattleBuilder {

    build(parentRoot: IBtNodeParser, command: BattleResVo, context: BattleBuilderContext) {
        //创建一个单独的跟节点
        let parent = parentRoot;
        // BattleLog.log(this, "开始构建", command.sourceId, command.skillId, command.entityId)
        let skillData = null;
        if (command.skillId && command.skillId > 0) {
            let config = SkillBaseLO.get(command.skillId);
            if (config) {
                skillData = SkillBTDataLoader.Ins.getSkillVo(command.skillId.toString());
                if (!skillData) {
                    let cid = BehaviorTreeUtils.getConduct(context.getHeroDermaCode(command.sourceId), config);
                    skillData = SkillBTDataLoader.Ins.getSkillVo(cid);
                }
                if (!skillData) {
                    //通用技能表现
                    if (config && config.action == ESkillActionType_Battle_Enum.Passive) {
                        skillData = SkillBTDataLoader.Ins.getSkillVo("9001003")
                    } else {
                        skillData = SkillBTDataLoader.Ins.getSkillVo("9001001")
                    }
                }
            } else {
                skillData = SkillBTDataLoader.Ins.getSkillVo("9001001")
            }
        } else {
            //通用结算表现
            skillData = SkillBTDataLoader.Ins.getSkillVo("9001003")
        }

        if (skillData) {
            let node = undefined
            let contentParent = undefined
            let syncPlayEntityID = undefined;
            //先获取当前栈id
            let syncPlayRootNode = undefined;
            let curSourceID = context.curSourceID();
            syncPlayEntityID = context.curSyncEntityID();
            //判断技能加速表现节点
            if (syncPlayEntityID && BattleUtils.GetCampByID(syncPlayEntityID) == BattleUtils.GetCampByID(command.sourceId)) {
                syncPlayRootNode = context.curSyncPlayRootNode();
            }

            //技能上下文判定
            let resContext = context.searchContext(command.sourceId, command.skillId, command.entityId);
            if (resContext) {
                // BattleLog.log(this, "找到上下文", resContext)
                contentParent = resContext.getContextNode();
                if (contentParent) {
                    parent = contentParent
                    if (resContext.skillID == command.skillId) {
                        //同一个技能
                        let p = skillData.Node.find(ClassUtils.getClassName(HitBtNodeVo)) as HitBtNodeVo;
                        if (p) {
                            //配置了结算节点, 仅创建子树
                            node = BehaviorTreeParserFactory.instance.createParser(p.Child, command);
                        } else {
                            //如果没有配置结算节点，则自动合并结算数据到子节点
                            parent.mergeSkillVo(new List<SkillVo>(command))
                            context.addContext(command.sourceId, command.skillId, command.entityId, contentParent, syncPlayEntityID, syncPlayRootNode)
                            return
                        }
                    } else {
                        //不同技能，push技能周期
                        node = BehaviorTreeParserFactory.instance.createParser(skillData.Node as BaseBtNodeVo, command);
                        contentParent = node.find(ClassUtils.getClassName(HitBtNodeParser));
                    }
                } else {
                    BattleLog.log(this, i18n("逻辑上不存在进入这个分支"))
                }
            } else {
                // BattleLog.log(this, "不是上下文, 另起", curSourceID);
                node = BehaviorTreeParserFactory.instance.createParser(skillData.Node as BaseBtNodeVo, command);
                contentParent = node.find(ClassUtils.getClassName(HitBtNodeParser));
            }

            if (node) {
                parent.addChild(node)
                if (!contentParent) {
                    contentParent = node //没有配置结算节点，则以跟技能跟节点为结算节点
                }
                context.addContext(command.sourceId, command.skillId, command.entityId, contentParent, undefined, undefined)
            }
        }
    };
}