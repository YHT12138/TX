import { SkillBaseLO } from "../../../../config/SkillBaseLO";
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
import { EBattleSide_Battle_Enum, ESkillActionType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { SBattleRes_BattleDef_S2C } from "../../../../proxy/proto/BattleDefProto";
import { BattleResVo } from "../../vos/res/BattleResVo";
import { EntityEndBtNodeVo } from "../data/action/EntityEndBtNodeVo";
import { EntityStartBtNodeVo } from "../data/action/EntityStartBtNodeVo";
import { BattleBuilderContext } from "./BattleBuilderContext";
import { IBattleBuilder } from "./IBattleBuilder";
import { PlayNextSkillBtNodeVo } from "../../../../core/behavior_tree/data/action/PlayNextSkillBtNodeVo";
import { ParallelBtNodeVo } from "../../../../core/behavior_tree/data/composite/ParallelBtNodeVo";
import { SequenceBtNodeVo } from "../../../../core/behavior_tree/data/composite/SequenceBtNodeVo";
import { ReplaceUntilSuccessBtNodeVo } from "../../../../core/behavior_tree/data/decorator/ReplaceUntilSuccessBtNodeVo";
import { CheckBlackBoardStringDataBtNodeVo } from "../../../../core/behavior_tree/data/condition/CheckBlackBoardStringDataBtNodeVo";
import { BattleUtils } from "../../utils/BattleUtils";
import { BattleLog } from "../../utils/BattleLog";
import { BehaviorTreeUtils } from "../../utils/BehaviorTreeUtils";

const QUICK_SKILL_PLAY_ENABLE = true

export class BattleSkillResBuilder implements IBattleBuilder {
    build(parentRoot: IBtNodeParser, command: BattleResVo, context: BattleBuilderContext) {
        //创建一个单独的跟节点
        let parent = parentRoot;
        // BattleLog.log(this, "开始构建", command.sourceId, command.skillId, command.entityId)
        let skillData = null;
        let isNormalAttack = false
        if (command.skillId && command.skillId > 0 && command.effectId > 0) {
            let config = SkillBaseLO.get(command.skillId);
            if (config) {
                isNormalAttack = (config.action == ESkillActionType_Battle_Enum.Normal);
                skillData = SkillBTDataLoader.Ins.getSkillVo(command.skillId.toString());
                if (!skillData) {
                    //皮肤
                    let cid = BehaviorTreeUtils.getConduct(context.getHeroDermaCode(command.sourceId), config);
                    skillData = SkillBTDataLoader.Ins.getSkillVo(cid);
                } else {
                    // BattleLog.log(this, "加载技能行为树",command.skillId, command.skillId)
                }
                if (!skillData) {
                    //通用技能表现
                    if (config && config.action == ESkillActionType_Battle_Enum.Passive) {
                        // BattleLog.log(this, "加载技能行为树",command.skillId, "9001003")
                        skillData = SkillBTDataLoader.Ins.getSkillVo("9001003")
                    } else {
                        //     skillData = SkillBTDataLoader.Ins.getSkillVo("9001001")
                        throw new Error(i18n`技能行为树未配置，请确认技能id ${command.skillId}`)
                    }
                } else {
                    // BattleLog.log(this, "加载技能行为树",command.skillId,config.conduct)
                }
            } else {
                throw new Error(i18n`技能id${command.skillId}不存在于配置表`)
                // skillData = SkillBTDataLoader.Ins.getSkillVo("9001001")
            }
        } else {
            //通用结算表现
            skillData = SkillBTDataLoader.Ins.getSkillVo("9001003")
            // BattleLog.log(this, "加载技能行为树",command.skillId, "9001003")
        }

        if (skillData) {
            let node = undefined
            let contextRootNode = undefined;
            let syncPlayRootNode = undefined; //普攻提前节点
            let syncPlayEntityID = undefined; //普攻提前单位
            //先获取当前栈id
            let curSourceID = context.curSourceID();
            syncPlayEntityID = context.curSyncEntityID();
            syncPlayRootNode = context.curSyncPlayRootNode();

            //技能上下文判定
            let resContext = context.searchContext(command.sourceId, command.skillId, command.entityId);

            if (resContext) {
                // BattleLog.log(this, "找到上下文", resContext)
                contextRootNode = resContext.getContextNode();
                if (contextRootNode) {
                    parent = contextRootNode
                    if (resContext.skillID == command.skillId) {
                        //同一个技能
                        let p = skillData.Node.find(ClassUtils.getClassName(HitBtNodeVo)) as HitBtNodeVo;
                        if (p) {
                            //配置了结算节点, 仅创建子树
                            // BattleLog.log(this, "子树1", command.sourceId, command.skillId, command.entityId, contextRootNode.id);
                            node = BehaviorTreeParserFactory.instance.createParser(p.Child, command);
                        } else {
                            //如果没有配置结算节点，则自动合并结算数据到子节点
                            // BattleLog.log(this, "合并技能数据", parent, command.toString());
                            // BattleLog.log(this, "合并1", command.sourceId, command.skillId, command.entityId)
                            parent.mergeSkillVo(new List<SkillVo>(command))
                            context.addContext(command.sourceId, command.skillId, command.entityId, contextRootNode, syncPlayEntityID, syncPlayRootNode);
                            return
                        }
                    } else {
                        // BattleLog.log("处理分支", resContext);
                        //不同技能，push技能周期
                        node = BehaviorTreeParserFactory.instance.createParser(skillData.Node as BaseBtNodeVo, command);
                        // BattleLog.log(this, "分支1", command.sourceId, command.skillId, command.entityId)
                        // contextRootNode = node.find(ClassUtils.getClassName(HitBtNodeParser));

                        // if(syncPlayEntityID && syncPlayEntityID != command.sourceId){
                        //     syncPlayEntityID = undefined
                        //     syncPlayRootNode = undefined
                        // }
                        // context.addContext(command.sourceId, command.skillId, command.entityId, contextRootNode, syncPlayEntityID, syncPlayRootNode);
                    }
                } else {
                    BattleLog.log(this, i18n("逻辑上不存在进入这个分支"))
                }
            } else {

                //判断技能加速表现节点
                if (syncPlayEntityID && isNormalAttack && BattleUtils.GetCampByID(syncPlayEntityID) == BattleUtils.GetCampByID(command.sourceId)) {
                    syncPlayRootNode = context.curSyncPlayRootNode();
                } else {
                    syncPlayRootNode = undefined;
                }

                // BattleLog.log(this, "不是上下文, 另起", curSourceID);
                //新技能周期
                let replaceNode = undefined

                if (syncPlayRootNode) {
                    //条件检测节点
                    replaceNode = BehaviorTreeParserFactory.instance.createParser(new ReplaceUntilSuccessBtNodeVo());
                    //加条件
                    let condata = new CheckBlackBoardStringDataBtNodeVo();
                    condata.key = "current_playing_sourceID";
                    condata.value = `${syncPlayEntityID}`;
                    // BattleLog.log(this, "SY: 创建条件了节点", command.sourceId, syncPlayEntityID);
                    let conditionNodeVo = BehaviorTreeParserFactory.instance.createParser(condata);
                    replaceNode.addChild(conditionNodeVo);
                }

                //是否包含提前结算的节点
                if (QUICK_SKILL_PLAY_ENABLE) {

                    let camp = BattleUtils.GetCampByID(command.sourceId);
                    if (camp == EBattleSide_Battle_Enum.EBattleSideAttack && isNormalAttack) {
                        //我方才加速
                        let pns = skillData.Node.find(ClassUtils.getClassName(PlayNextSkillBtNodeVo)) as PlayNextSkillBtNodeVo;
                        if (pns) {
                            if (syncPlayRootNode) {
                                //复用就行好了。
                                // BattleLog.log(this, "SY:同时播放节点， 复用", command.sourceId);
                                syncPlayEntityID = command.sourceId;
                            } else {
                                //包含的话创建一个并行节点的根，用于同时播放
                                syncPlayRootNode = BehaviorTreeParserFactory.instance.createParser(new ParallelBtNodeVo());
                                parent.addChild(syncPlayRootNode);
                                // BattleLog.log(this, "SY:同时播放节点，新建", command.sourceId);
                                syncPlayEntityID = command.sourceId;
                            }
                        } else {

                        }
                    }
                }

                //创建一个新的出手
                let skillRoot = this.buildEntityAction(syncPlayRootNode || parent, command, replaceNode);
                parent = skillRoot;
                // BattleLog.log(this, "新周1", command.sourceId, command.skillId, command.entityId)
                //新技能周期
                node = BehaviorTreeParserFactory.instance.createParser(skillData.Node as BaseBtNodeVo, command);
                contextRootNode = node.find(ClassUtils.getClassName(HitBtNodeParser));
            }

            if (node) {
                parent.addChild(node)
                if (!contextRootNode) {
                    // BattleLog.log(this, "重试1", command.sourceId, command.skillId, command.entityId)
                    contextRootNode = node //没有配置结算节点，则以跟技能跟节点为结算节点
                }
                context.addContext(command.sourceId, command.skillId, command.entityId, contextRootNode, syncPlayEntityID, syncPlayRootNode);
            }
        }
    };

    buildEntityAction(parent: IBtNodeParser, command: BattleResVo, conditionNode?: IBtNodeParser): IBtNodeParser {
        //创建一个单位出手完整表现周期
        let root = BehaviorTreeParserFactory.instance.createParser(new SequenceBtNodeVo());
        if (command.sourceId > 0) {
            //单位出手

            if (conditionNode) {
                root.addChild(conditionNode);
            }

            //单位开始节点
            let entityStartVo = new EntityStartBtNodeVo();
            entityStartVo.entityID = command.sourceId;
            root.addChild(BehaviorTreeParserFactory.instance.createParser(entityStartVo));

            //单位技能根节点
            let skillRoot = BehaviorTreeParserFactory.instance.createParser(new SequenceBtNodeVo());
            root.addChild(skillRoot);

            ////手动创建一个回退的节点，理论上可以放回行为树配置 TODO
            let res = new SBattleRes_BattleDef_S2C();
            res.entityId = command.sourceId;
            res.sourceId = command.sourceId;
            res.value = 0
            res.life = 0;
            res.anger = 0;
            res.skillId = 1;
            res.effectId = 0;
            let moveBackVo = new MoveBackBtNodeVo();
            moveBackVo.Speed = BehaviorGloableDef.MOVE_BACK_SPEED;
            let p = BehaviorTreeParserFactory.instance.createParser(moveBackVo, new BattleResVo(res));
            root.addChild(p);

            //单位结束节点
            let entityEndVo = new EntityEndBtNodeVo();
            entityEndVo.entityID = command.sourceId;
            let entityEndParser = BehaviorTreeParserFactory.instance.createParser(entityEndVo);
            root.addChild(entityEndParser);
            parent.addChild(root);
            return skillRoot;
        } else {
            parent.addChild(root);
            return root;
        }
    };
}