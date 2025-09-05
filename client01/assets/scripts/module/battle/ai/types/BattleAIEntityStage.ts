export enum BattleAIEntityStage
{
    Normal = 0,
    SkillPreparation = 1, //前摇
    Skill = 2, //触发
    SkillRecover = 3, //后摇
    End = 5,
}