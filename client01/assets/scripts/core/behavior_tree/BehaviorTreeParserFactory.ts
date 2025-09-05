/**
 * @description:
 * @author: Zeros
 */
import { IBtNodeParser } from "./parsers/base/IBtNodeParser";
import { RoundStartBtNodeVo } from "../../module/battle/behavior_extends/data/action/RoundStartBtNodeVo";
import { RoundStartNodeParser } from "../../module/battle/behavior_extends/parsers/action/RoundStartNodeParser";
import { BulletAimTargetBtNodeVo } from "./data/action/bullets/BulletAimTargetBtNodeVo";
import { BulletImmediatelyBtNodeVo } from "./data/action/bullets/BulletImmediatelyBtNodeVo";
import { BulletLinearBtNodeVo } from "./data/action/bullets/BulletLinearBtNodeVo";
import { CameraAnimationVo } from "./data/action/CameraAnimationVo";
import { CameraShakeBtNodeVo } from "./data/action/CameraShakeBtNodeVo";
import { MoveBackBtNodeVo } from "./data/action/MoveBackBtNodeVo";
import { MoveToBtNodeVo } from "./data/action/MoveToBtNodeVo";
import { PlayActionBtNodeVo } from "./data/action/PlayActionBtNodeVo";
import { PlayEffectBtNodeVo } from "./data/action/PlayEffectBtNodeVo";
import { PlaySoundBtNodeVo } from "./data/action/PlaySoundBtNodeVo";
import { PlayYellSkillBtNodeVo } from "./data/action/PlayYellSkillBtNodeVo";
import { SetTimeScaleBtNodeVo } from "./data/action/SetTimeScaleBtNodeVo";
import { SetVisibleBtNodeVo } from "./data/action/SetVisibleBtNodeVo";
import { WaitBtNodeVo } from "./data/action/WaitBtNodeVo";
import { HitBtNodeVo } from "./data/composite/HitBtNodeVo";
import { ParallelBtNodeVo } from "./data/composite/ParallelBtNodeVo";
import { RandomBtNodeVo } from "./data/composite/RandomBtNodeVo";
import { SequenceBtNodeVo } from "./data/composite/SequenceBtNodeVo";
import { DelayBtNodeVo } from "./data/decorator/DelayBtNodeVo";
import { TrueBtNodeVo } from "./data/decorator/TrueBtNodeVo";
import { BulletAimTargetBtNodeParser } from "./parsers/actions/BulletAimTargetBtNodeParser";
import { BulletImmediatelyBtNodeParser } from "./parsers/actions/BulletImmediatelyBtNodeParser";
import { BulletLinearBtNodeParser } from "./parsers/actions/BulletLinearBtNodeParser";
import { CameraAnimationBtNodeParser } from "./parsers/actions/CameraAnimationBtNodeParser";
import { CameraShakeNodeParser } from "./parsers/actions/CameraShakeNodeParser";
import { MoveBackBtNodeParser } from "./parsers/actions/MoveBackBtNodeParser";
import { MoveToBtNodeParser } from "./parsers/actions/MoveToBtNodeParser";
import { PlayActionBtNodeParser } from "./parsers/actions/PlayActionBtNodeParser";
import { PlayEffectBtNodeParser } from "./parsers/actions/PlayEffectBtNodeParser";
import { PlaySoundBtNodeParser } from "./parsers/actions/PlaySoundBtNodeParser";
import { PlayYellSkillBtNodeParser } from "./parsers/actions/PlayYellSkillBtNodeParser";
import { SetTimeScaleBtNodeParser } from "./parsers/actions/SetTimeScaleBtNodeParser";
import { SetVisibleBtNodeParser } from "./parsers/actions/SetVisibleBtNodeParser";
import { WaitBtNodeParser } from "./parsers/actions/WaitBtNodeParser";
import { ParallelBtNodeParser } from "./parsers/composite/ParallelBtNodeParser";
import { RandomBtNodeParser } from "./parsers/composite/RandomBtNodeParser";
import { SequenceBtNodeParser } from "./parsers/composite/SequenceBtNodeParser";
import { DelayBtNodeParser } from "./parsers/decorator/DelayBtNodeParser";
import { HitBtNodeParser } from "./parsers/decorator/HitBtNodeParser";
import { TrueBtNodeParser } from "./parsers/decorator/TrueBtNodeParser";
import { RoundFinishNodeParser } from "../../module/battle/behavior_extends/parsers/action/RoundFinishNodeParser";
import { RoundFinishBtNodeVo } from "../../module/battle/behavior_extends/data/action/RoundFinishBtNodeVo";
import { EntityStartBtNodeVo } from "../../module/battle/behavior_extends/data/action/EntityStartBtNodeVo";
import { EntityStartNodeParser } from "../../module/battle/behavior_extends/parsers/action/EntityStartNodeParser";
import { EntityEndNodeParser } from "../../module/battle/behavior_extends/parsers/action/EntityEndNodeParser";
import { EntityEndBtNodeVo } from "../../module/battle/behavior_extends/data/action/EntityEndBtNodeVo";
import { SyncRunBtNodeVo } from "./data/decorator/SyncRunBtNodeVo";
import { SyncRunBtNodeParser } from "./parsers/decorator/SyncRunBtNodeParser";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { SkillVo } from "./BehaviorGloableDef";
import { BaseBtNodeVo } from "./data/base/BaseBtNodeVo";
import { SCreateRoleBtNodeParser } from "../../module/story/behavior_extends/parsers/action/SCreateRoleBtNodeParser";
import { SCreateRoleBtNodeVo } from "../../module/story/behavior_extends/data/action/SCreateRoleBtNodeVo";
import { SDialogueBtNodeVo } from "../../module/story/behavior_extends/data/action/SDialogueBtNodeVo";
import { SDialogueBtNodeParser } from "../../module/story/behavior_extends/parsers/action/SDialogueBtNodeParser";
import { SCameraForceBtNodeParser } from "../../module/story/behavior_extends/parsers/action/camera/SCameraForceBtNodeParser";
import { SCameraScaleBtNodeParser } from "../../module/story/behavior_extends/parsers/action/camera/SCameraScaleBtNodeParser";
import { SCameraShakeBtNodeParser } from "../../module/story/behavior_extends/parsers/action/camera/SCameraShakeBtNodeParser";
import { SCameraStartFollowBtNodeParser } from "../../module/story/behavior_extends/parsers/action/camera/SCameraStartFollowBtNodeParser";
import { SCameraStopFollowBtNodeParser } from "../../module/story/behavior_extends/parsers/action/camera/SCameraStopFollowBtNodeParser";
import { SMoveBtNodeParser } from "../../module/story/behavior_extends/parsers/action/SMoveBtNodeParser";
import { SOptBtNodeParser } from "../../module/story/behavior_extends/parsers/action/SOptBtNodeParser";
import { SPlayActionBtNodeParser } from "../../module/story/behavior_extends/parsers/action/SPlayActionBtNodeParser";
import { SSetVisibleBtNodeParser } from "../../module/story/behavior_extends/parsers/action/SSetVisibleBtNodeParser";
import { STalkBtNodeParser } from "../../module/story/behavior_extends/parsers/action/STalkBtNodeParser";
import { STurnAroundBtNodeParser } from "../../module/story/behavior_extends/parsers/action/STurnAroundBtNodeParser";
import { SCameraForceBtNodeVo } from "../../module/story/behavior_extends/data/action/camera/SCameraForceBtNodeVo";
import { SCameraScaleBtNodeVo } from "../../module/story/behavior_extends/data/action/camera/SCameraScaleBtNodeVo";
import { SCameraShakeBtNodeVo } from "../../module/story/behavior_extends/data/action/camera/SCameraShakeBtNodeVo";
import { SCameraStartFollowBtNodeVo } from "../../module/story/behavior_extends/data/action/camera/SCameraStartFollowBtNodeVo";
import { SCameraStopFollowBtNodeVo } from "../../module/story/behavior_extends/data/action/camera/SCameraStopFollowBtNodeVo";
import { SMoveBtNodeVo } from "../../module/story/behavior_extends/data/action/SMoveBtNodeVo";
import { SOptBtNodeVo } from "../../module/story/behavior_extends/data/action/SOptBtNodeVo";
import { SPlayActionBtNodeVo } from "../../module/story/behavior_extends/data/action/SPlayActionBtNodeVo";
import { SSetVisibleBtNodeVo } from "../../module/story/behavior_extends/data/action/SSetVisibleBtNodeVo";
import { STalkBtNodeVo } from "../../module/story/behavior_extends/data/action/STalkBtNodeVo";
import { STurnAroundBtNodeVo } from "../../module/story/behavior_extends/data/action/STurnAroundBtNodeVo";
import { SStoryStartBtNodeParser } from "../../module/story/behavior_extends/parsers/action/SStoryStartBtNodeParser";
import { SStoryEndBtNodeParser } from "../../module/story/behavior_extends/parsers/action/SStoryEndBtNodeParser";
import { SStoryEndBtNodeVo } from "../../module/story/behavior_extends/data/action/SStoryEndBtNodeVo";
import { SStoryStartBtNodeVo } from "../../module/story/behavior_extends/data/action/SStoryStartBtNodeVo";
import { PlayNextSkillBtNodeVo } from "./data/action/PlayNextSkillBtNodeVo";
import { PlayNextSkillParser } from "./parsers/actions/PlayNextSkillParser";
import { CheckBlackBoardStringDataBtNodeVo } from "./data/condition/CheckBlackBoardStringDataBtNodeVo";
import { CheckBlackBoardStringDataBtNodeParser } from "./parsers/condition/CheckBlackBoardStringDataBtNodeParser";
import { ReplaceUntilSuccessBtNodeVo } from "./data/decorator/ReplaceUntilSuccessBtNodeVo";
import { ReplaceUntilSuccessBtNodeParser } from "./parsers/decorator/ReplaceUntilSuccessBtNodeParser";
import { SRemoveRoleBtNodeParser } from "../../module/story/behavior_extends/parsers/action/SRemoveRoleBtNodeParser";
import { SRemoveRoleBtNodeVo } from "../../module/story/behavior_extends/data/action/SRemoveRoleBtNodeVo";
import { BattleStoryBtNodeVo } from "../../module/battle/behavior_extends/data/action/BattleStoryBtNodeVo";
import { BattleStoryNodeParser } from "../../module/battle/behavior_extends/parsers/action/BattleStoryNodeParser";
import { STeleportBtNodeParser } from "../../module/story/behavior_extends/parsers/action/STeleportBtNodeParser";
import { STeleportBtNodeVo } from "../../module/story/behavior_extends/data/action/STeleportBtNodeVo";
import { SelectorBtNodeParser } from "./parsers/composite/SelectorBtNodeParser";
import { SelectBtNodeVo } from "./data/composite/SelectorBtNodeVo";
import { BattleBossDescBtNodeVo } from "../../module/battle/behavior_extends/data/action/BattleBossDescBtNodeVo";
import { BattleBossDescNodeParser } from "../../module/battle/behavior_extends/parsers/action/BattleBossDescNodeParser";
import { CallEntityBtNodeVo } from "./data/action/CallEntityBtNodeVo";
import { CallEntityBtNodeParser } from "./parsers/actions/CallEntityBtNodeParser";
import { FocusEntityVo } from "./data/action/FocusEntityVo";
import { FocusEntityBtNodeParser } from "./parsers/actions/FocusEntityBtNodeParser";
import { BattleEnterActionBtNodeVo } from "../../module/battle/behavior_extends/data/action/BattleEnterActionBtNodeVo";
import { BattleEnterActionNodeParser } from "../../module/battle/behavior_extends/parsers/action/BattleEnterActionNodeParser";
import { BattleBossTipBtNodeVo } from "../../module/battle/behavior_extends/data/action/BattleBossTipBtNodeVo";
import { BattleBossTipNodeParser } from "../../module/battle/behavior_extends/parsers/action/BattleBossTipNodeParser";
import { BattleReadyBtNodeVo } from "../../module/battle/behavior_extends/data/action/BattleReadyBtNodeVo";
import { BattleReadyNodeParser } from "../../module/battle/behavior_extends/parsers/action/BattleReadyNodeParser";
import { BattleSkillPlayDoneBtNodeVo } from "../../module/battle/behavior_extends/data/action/BattleSkillPlayDoneBtNodeVo";
import { BattleSkillPlayDoneNodeParser } from "../../module/battle/behavior_extends/parsers/action/BattleSkillPlayDoneNodeParser";
import { ResetEntityBtNodeVo } from "./data/action/ResetEntityBtNodeVo";
import { ResetEntityBtNodeParser } from "./parsers/actions/ResetEntityBtNodeParser";
import { SetOpacityBtNodeVo } from "./data/action/SetOpacityBtNodeVo";
import { SetOpacityBtNodeParser } from "./parsers/actions/SetOpacityBtNodeParser";
import { HasSkillEffectVo } from "./data/condition/HasSkillEffectVo";
import { HasSkillEffectBtNodeParser } from "./parsers/condition/HasSkillEffectBtNodeParser";
import { LookAtDirectionVo } from "./data/action/LookAtDirectionVo";
import { LookAtDirectionBtNodeParser } from "./parsers/actions/LookAtDirectionBtNodeParser";
import { RecordHitBtNodeVo } from "./data/action/RecordHitBtNodeVo";
import { RecordHitBtNodeParser } from "./parsers/actions/RecordHitBtNodeParser";

/**
 * @description:
 * @author: Zeros
 */
export class BehaviorTreeParserFactory {
	private static _instance: BehaviorTreeParserFactory;
	public static get instance(): BehaviorTreeParserFactory {
		if (this._instance == null) {
			this._instance = new BehaviorTreeParserFactory();
			this._instance.init();
		}

		return this._instance;
	}

	private constructor() {}

	//支持管理器
	private _parserStore: Dictionary<string, any> = new Dictionary<string, any>();

	public init() {
		if (this._parserStore.length <= 0) {
			this._parserStore.add(ClassUtils.getClassName(ParallelBtNodeVo), ParallelBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(RandomBtNodeVo), RandomBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SequenceBtNodeVo), SequenceBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SelectBtNodeVo), SelectorBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(HitBtNodeVo), HitBtNodeParser);

			this._parserStore.add(ClassUtils.getClassName(DelayBtNodeVo), DelayBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(TrueBtNodeVo), TrueBtNodeParser);

			this._parserStore.add(ClassUtils.getClassName(WaitBtNodeVo), WaitBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SetVisibleBtNodeVo), SetVisibleBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(PlayActionBtNodeVo), PlayActionBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(PlayEffectBtNodeVo), PlayEffectBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(BulletImmediatelyBtNodeVo), BulletImmediatelyBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(BulletLinearBtNodeVo), BulletLinearBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(BulletAimTargetBtNodeVo), BulletAimTargetBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SetTimeScaleBtNodeVo), SetTimeScaleBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SyncRunBtNodeVo), SyncRunBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(HasSkillEffectVo), HasSkillEffectBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(LookAtDirectionVo), LookAtDirectionBtNodeParser);

			this._parserStore.add(ClassUtils.getClassName(MoveToBtNodeVo), MoveToBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(MoveBackBtNodeVo), MoveBackBtNodeParser);

			this._parserStore.add(ClassUtils.getClassName(CameraShakeBtNodeVo), CameraShakeNodeParser);
			this._parserStore.add(ClassUtils.getClassName(CameraAnimationVo), CameraAnimationBtNodeParser);

			this._parserStore.add(ClassUtils.getClassName(PlayYellSkillBtNodeVo), PlayYellSkillBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(PlaySoundBtNodeVo), PlaySoundBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(PlayNextSkillBtNodeVo), PlayNextSkillParser);
			this._parserStore.add(ClassUtils.getClassName(CallEntityBtNodeVo),CallEntityBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(FocusEntityVo), FocusEntityBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(ResetEntityBtNodeVo), ResetEntityBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SetOpacityBtNodeVo), SetOpacityBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(RecordHitBtNodeVo), RecordHitBtNodeParser);

			this._parserStore.add(ClassUtils.getClassName(CheckBlackBoardStringDataBtNodeVo), CheckBlackBoardStringDataBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(ReplaceUntilSuccessBtNodeVo), ReplaceUntilSuccessBtNodeParser);

			//剧情
			this._parserStore.add(ClassUtils.getClassName(SCreateRoleBtNodeVo), SCreateRoleBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SDialogueBtNodeVo), SDialogueBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SMoveBtNodeVo), SMoveBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SOptBtNodeVo), SOptBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SPlayActionBtNodeVo), SPlayActionBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SSetVisibleBtNodeVo), SSetVisibleBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(STalkBtNodeVo), STalkBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(STurnAroundBtNodeVo), STurnAroundBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SRemoveRoleBtNodeVo), SRemoveRoleBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(STeleportBtNodeVo), STeleportBtNodeParser);

			//剧情镜头
			this._parserStore.add(ClassUtils.getClassName(SCameraForceBtNodeVo), SCameraForceBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SCameraScaleBtNodeVo), SCameraScaleBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SCameraShakeBtNodeVo), SCameraShakeBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SCameraStartFollowBtNodeVo), SCameraStartFollowBtNodeParser);
			this._parserStore.add(ClassUtils.getClassName(SCameraStopFollowBtNodeVo), SCameraStopFollowBtNodeParser);

			this.addCustomParser();
		}
	}

	public addCustomParser() {
		this._parserStore.add(ClassUtils.getClassName(BattleStoryBtNodeVo), BattleStoryNodeParser);
		this._parserStore.add(ClassUtils.getClassName(BattleBossDescBtNodeVo), BattleBossDescNodeParser);
		this._parserStore.add(ClassUtils.getClassName(BattleBossTipBtNodeVo), BattleBossTipNodeParser);
		this._parserStore.add(ClassUtils.getClassName(BattleEnterActionBtNodeVo), BattleEnterActionNodeParser);
		this._parserStore.add(ClassUtils.getClassName(RoundStartBtNodeVo), RoundStartNodeParser);
		this._parserStore.add(ClassUtils.getClassName(RoundFinishBtNodeVo), RoundFinishNodeParser);
		this._parserStore.add(ClassUtils.getClassName(BattleReadyBtNodeVo), BattleReadyNodeParser);
		this._parserStore.add(ClassUtils.getClassName(EntityStartBtNodeVo), EntityStartNodeParser);
		this._parserStore.add(ClassUtils.getClassName(EntityEndBtNodeVo), EntityEndNodeParser);
		this._parserStore.add(ClassUtils.getClassName(BattleSkillPlayDoneBtNodeVo), BattleSkillPlayDoneNodeParser);

		//剧情
		this._parserStore.add(ClassUtils.getClassName(SStoryStartBtNodeVo), SStoryStartBtNodeParser);
		this._parserStore.add(ClassUtils.getClassName(SStoryEndBtNodeVo), SStoryEndBtNodeParser);
	}

	public addRef(voClass: { new (): BaseBtNodeVo } | string, parserClass: { new (): IBtNodeParser } | string) {
		this._parserStore.add(ClassUtils.getClassName(voClass), parserClass);
	}

	public createParser<T extends BaseBtNodeVo>(node: T, skillVo?: SkillVo): IBtNodeParser {
		let nodeName = ClassUtils.getClassName(node);
		let parserName = this._parserStore.getValue(nodeName);
		if (parserName != undefined) {
			let parser = PoolMgr.Ins.impl(parserName) as IBtNodeParser;
			parser.init(node, skillVo);
			return parser;
		} else {
			throw new Error("parser class undefined" + parserName);
		}
	}
}
