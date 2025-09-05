
import { BehaviorGloableDef } from "../../../../core/behavior_tree/BehaviorGloableDef";
import { BehaviorTreeParserFactory } from "../../../../core/behavior_tree/BehaviorTreeParserFactory";
import { BulletImmediatelyBtNodeVo } from "../../../../core/behavior_tree/data/action/bullets/BulletImmediatelyBtNodeVo";
import { MoveBackBtNodeVo } from "../../../../core/behavior_tree/data/action/MoveBackBtNodeVo";
import { SequenceBtNodeVo } from "../../../../core/behavior_tree/data/composite/SequenceBtNodeVo";
import { IBtNodeParser } from "../../../../core/behavior_tree/parsers/base/IBtNodeParser";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { SBattleRes_BattleDef_S2C } from "../../../../proxy/proto/BattleDefProto";
import { BattleEnterSceneType } from "../../define/BattleClientDef";
import { BattleResTypes } from "../../types/BattleResTypes";
import { BattleLog } from "../../utils/BattleLog";
import { BattleRoundVo } from "../../vos/BattleRoundVo";
import { BattleResVo } from "../../vos/res/BattleResVo";
import { BattleBossDescBtNodeVo } from "../data/action/BattleBossDescBtNodeVo";
import { BattleBossTipBtNodeVo } from "../data/action/BattleBossTipBtNodeVo";
import { BattleEnterActionBtNodeVo } from "../data/action/BattleEnterActionBtNodeVo";
import { BattleReadyBtNodeVo } from "../data/action/BattleReadyBtNodeVo";
import { BattleSkillPlayDoneBtNodeVo } from "../data/action/BattleSkillPlayDoneBtNodeVo";
import { BattleStoryBtNodeVo } from "../data/action/BattleStoryBtNodeVo";
import { EntityEndBtNodeVo } from "../data/action/EntityEndBtNodeVo";
import { RoundFinishBtNodeVo } from "../data/action/RoundFinishBtNodeVo";
import { RoundStartBtNodeVo } from "../data/action/RoundStartBtNodeVo";
import { BattleAISkillResBuilder } from "./BattleAISkillResBuilder";
import { BattleBuffResBuilder } from "./BattleBuffResBuilder";
import { BattleBuilderContext } from "./BattleBuilderContext";
import { BattleCmdResBuilder } from "./BattleCmdResBuilder";
import { BattleResTestBuilder } from "./BattleResTestBuilder";
import { BattleSkillResBuilder } from "./BattleSkillResBuilder";
import { BattleUnknownResBuilder } from "./BattleUnknownResBuilder";
import { IBattleBuilder } from "./IBattleBuilder";

/**
 * 行为树构建
 *
 * @export
 * @class BattleBuilderMgr
 */
export class BattleBuilderMgr {
    private static _instance: BattleBuilderMgr;
    public static get getInstance(): BattleBuilderMgr {
        if (this._instance == null) {
            this._instance = new BattleBuilderMgr();
        }
        return this._instance;
    }

    private _builders: Dictionary<BattleResTypes, IBattleBuilder> = new Dictionary<BattleResTypes, IBattleBuilder>();

    private constructor() {
        if (BehaviorGloableDef.TEST_MODEL) {
            this._builders.add(BattleResTypes.Skill, new BattleResTestBuilder());
        } else {
            this._builders.add(BattleResTypes.Skill, new BattleSkillResBuilder());
            this._builders.add(BattleResTypes.SkillAI, new BattleAISkillResBuilder());
            this._builders.add(BattleResTypes.Cmd, new BattleCmdResBuilder());
            this._builders.add(BattleResTypes.Buff, new BattleBuffResBuilder());
            this._builders.add(BattleResTypes.Unknown, new BattleUnknownResBuilder());
        }
    }

    /**
     *
     *根据指令队列构建行为树
    * @param {BattleRoundVo} round
    * @return {*} 
    * @memberof BattleBuilderMgr
    */
    public buildWithCommand(round: BattleRoundVo, context: BattleBuilderContext) {

        let root = BehaviorTreeParserFactory.instance.createParser(new SequenceBtNodeVo());
        context.reset();
        //处理战斗前res
        if (round.beforeBattleRes) {
            for (let i = 0; i < round.beforeBattleRes.length; i++) {
                let cmd = round.beforeBattleRes.get(i);
                let builder = this.getBuilder(cmd.resType);
                builder.build(root, cmd, context);
            }
        }
        context.reset();

        // root.addChild()
        // //处理战斗res
        if (round.roundRes) {
            for (let i = 0; i < round.roundRes.length; i++) {
                let cmd = round.roundRes.get(i);
                let builder = this.getBuilder(cmd.resType);
                builder.build(root, cmd, context);
            }
        }

        context.reset();

        //处理战斗后res
        if (round.afterBattleRes) {
            for (let i = 0; i < round.afterBattleRes.length; i++) {
                let cmd = round.afterBattleRes.get(i);
                let builder = this.getBuilder(cmd.resType);
                builder.build(root, cmd, context);
            }
        }

        let curSourceID = context.curSourceID();

        if (curSourceID > 0) {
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
            root.addChild(p);

            //创建一个出手结束的行为节点
            let entityEndVo = new EntityEndBtNodeVo();
            entityEndVo.entityID = curSourceID;

            let entityEndParser = BehaviorTreeParserFactory.instance.createParser(entityEndVo);
            root.addChild(entityEndParser);

        }

        context.reset();
        return root;
    }

    /////////////////////////////////////////客户端战斗///////////////////////////////////////////////

    /**
     *
     *根据指令队列构建行为树
    * @param {BattleRoundVo} round
    * @return {*} 
    * @memberof BattleBuilderMgr
    */

    public buildWithSingleCommand(resVo: BattleResVo, round: number, context: BattleBuilderContext) {
        // BattleLog.log(this, "处理指令", resVo);
        if (resVo.resType == BattleResTypes.Cmd) {
            let root = BehaviorTreeParserFactory.instance.createParser(new SequenceBtNodeVo());
            let builder = this.getBuilder(resVo.resType);
            builder.build(root, resVo, context);
            return root;
        } else {

            if (context.isBattleAIContextChanged(resVo.sourceId, resVo.skillId, round)) {
                // BattleLog.log(this, "不同周期", resVo.idxID, resVo.sourceId, resVo.skillId, resVo.effectId, resVo.isEventRes);
                let root = BehaviorTreeParserFactory.instance.createParser(new SequenceBtNodeVo());
                let root2 = BehaviorTreeParserFactory.instance.createParser(new SequenceBtNodeVo());
                let skillPlayDone = BehaviorTreeParserFactory.instance.createParser(new BattleSkillPlayDoneBtNodeVo(), resVo);
                root.addChild(root2)
                root.addChild(skillPlayDone);
                context.setBattleAISourceContext(resVo.sourceId, resVo.skillId, round, root2);
                let builder = this.getBuilder(resVo.resType);
                builder.build(root2, resVo, context);
                return root;
            } else {
                // BattleLog.log(this, "相同周期", resVo.idxID, resVo.sourceId, resVo.skillId, resVo.effectId, resVo.isEventRes);
                let root = context.battleAISourceNode;
                let builder = this.getBuilder(resVo.resType);
                builder.build(root, resVo, context);
            }
        }
    }

    /////////////////////////////////////////客户端战斗///////////////////////////////////////////////


    public buildStoryParser(storyID: number): IBtNodeParser {
        let rn = new BattleStoryBtNodeVo();
        rn.storyID = storyID;
        let node = BehaviorTreeParserFactory.instance.createParser(rn);
        return node;
    }


    public buildBossDescParser(duration: number, bossCode: number): IBtNodeParser {
        let rn = new BattleBossDescBtNodeVo();
        rn.bossCode = bossCode;
        rn.Duration = duration;
        let node = BehaviorTreeParserFactory.instance.createParser(rn);
        return node;
    }

    public buildBossTipParser(duration: number, bossTips: string): IBtNodeParser {
        let rn = new BattleBossTipBtNodeVo();
        rn.bossTips = bossTips;
        rn.Duration = duration;
        let node = BehaviorTreeParserFactory.instance.createParser(rn);
        return node;
    }

    public buildEnterAction(data: { allEntity: number[], enterType: BattleEnterSceneType }): IBtNodeParser {
        let rn = new BattleEnterActionBtNodeVo();
        rn.data = data;
        let node = BehaviorTreeParserFactory.instance.createParser(rn);
        return node;
    }

    public buildReadyNode(delay: number): IBtNodeParser {
        let rn = new BattleReadyBtNodeVo();
        rn.Duration = delay;
        let node = BehaviorTreeParserFactory.instance.createParser(rn);
        return node;
    }

    public buildStartParser(round: number, delay: number): IBtNodeParser {
        let rn = new RoundStartBtNodeVo();
        rn.Duration = delay;
        rn.round = round;
        let node = BehaviorTreeParserFactory.instance.createParser(rn);
        return node;
    }

    public buildEndParser(delay: number, ext?: any): IBtNodeParser {
        let rn = new RoundFinishBtNodeVo();
        rn.Duration = delay;
        rn.ext = ext
        let node = BehaviorTreeParserFactory.instance.createParser(rn);
        return node;
    }


    public buildMulBullet(resVo: BattleResVo, num: number, interval: number): IBtNodeParser {

        let skillVo = new BulletImmediatelyBtNodeVo();
        skillVo.IsTriggerAffect = true;
        skillVo.Duration = 0;
        skillVo.IsAoe = false;
        skillVo.IsTriggerMulti = true;
        skillVo.TiggerTimes = num;
        skillVo.TriggerInterval = interval;
        skillVo.AffectPercent = 1;
        skillVo.DelayTriggerTime = 0
        skillVo.EffectLayerType = 0
        skillVo.EffectPath = undefined
        skillVo.IsAoe = false;
        skillVo.IsHitback = true;
        skillVo.HitbackBackTime = 0.2;
        skillVo.HitbackDelayTime = 0.2
        skillVo.HitbackDistance = 100
        skillVo.HitbackTime = 0.2
        skillVo.HitflyBackTime = 0.2
        skillVo.HitflyDelayTime = 0
        skillVo.HitflyDistance = 80
        skillVo.HitflyTime = 0.2
        skillVo.IsTriggerShake = false;
        skillVo.Rotate = 0
        skillVo.Scale = 1
        skillVo.ShakeCount = 3
        skillVo.ShakeDecay = 1
        skillVo.ShakeDuration = 0.5
        skillVo.ShakeRange = 50
        skillVo.SpeedRate = 1
        skillVo.TriggerInterval = 0.4

        return BehaviorTreeParserFactory.instance.createParser(skillVo, resVo);
    }

    public getBuilder(resType: BattleResTypes): IBattleBuilder {
        let builder = this._builders.getValue(resType);
        if (builder == undefined) {
            throw Error("buider not found by cmd type :" + resType);
        }
        return builder;
    }
}