/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-04-07 15:52:00
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-14 16:06:43
 */

import { EBattleSide_Battle_Enum, PositionType_Battle_Enum } from "../../../proxy/proto/BattleProto"

let FlagOfset = 0;
const POSITION = 1 << FlagOfset++;
const UI_INFO = 1 << FlagOfset++;
const MODLE = 1 << FlagOfset++;
const BUFF = 1 << FlagOfset++;
const VISIBLE = 1 << FlagOfset++;
const LAYER = 1 << FlagOfset++;
const COLOR = 1 << FlagOfset++;

export const BattleUpdateFlowFlag = {
    ALL: POSITION | UI_INFO | MODLE | BUFF | VISIBLE | LAYER | COLOR,
    POSITION: POSITION,
    UI_INFO: UI_INFO,
    MODLE: MODLE,
    BUFF: BUFF,
    VISIBLE: VISIBLE,
    LAYER: LAYER,
    COLOR: COLOR,
}

export const BATTLE_MAX_SPEED_RATE = 2;
export const BATTLE_DEFAULT_TIME_SCALE = 1.2;
export const BATTLE_BOSS_SCALE = 1.5;
export const BATTLE_NORMAL_SCALE = 1;

export enum BattlePosConfigType {
    Normal,
    Hangup,
    HangupBoss,
    Canyon,
}

export const BATTLE_ENTITY_POS = {
    ['0']: [0, 0],
    ['10']: [0, 0],
    ['11']: [-128, 16],
    ['12']: [-135, -145],
    ['13']: [-234, 99],
    ['14']: [-278, -62],
    ['15']: [-234, -224],
    ['20']: [0, 0],
    ['21']: [113, 16],
    ['22']: [120, -146],
    ['23']: [218, 99],
    ['24']: [262, -61],
    ['25']: [214, -225],
}

export const BATTLE_ENTITY_POS_HANGUP = {
    ['0']: [0, 0],
    ['10']: [0, 0],
    ['11']: [-128, 50],
    ['12']: [-135, -150],
    ['13']: [-278, 20],
    ['14']: [-278, -110],
    ['15']: [-234, -240],
    ['20']: [0, 0],
    ['21']: [113, 16],
    ['22']: [120, -146],
    ['23']: [218, 99],
    ['24']: [262, -61],
    ['25']: [214, -225],
}


export const BATTLE_ENTITY_POS_HANGUP_BOSS = {
    ['0']: [0, 0],
    ['10']: [0, 0],
    ['11']: [-128, 50],
    ['12']: [-135, -150],
    ['13']: [-278, 20],
    ['14']: [-278, -110],
    ['15']: [-234, -240],
    ['20']: [0, 0],
    ['21']: [113, 16],
    ['22']: [120, -146],
    ['23']: [218, 99],
    ['24']: [262, -61],
    ['25']: [214, -225],
}


export const BATTLE_ENTITY_POS_CANYON = {
    ['0']: [0, 0],
    ['10']: [0, 0],
    ['11']: [-105, 50],
    ['12']: [-105, -150],
    ['13']: [-280, 140],
    ['14']: [-200, -50],
    ['15']: [-280, -260],
    ['198']: [-360, -50],
    ['20']: [0, 0],
    ['21']: [140, 170],
    ['22']: [120, 50],
    ['23']: [100, -50],
    ['24']: [120, -150],
    ['25']: [140, -270],
    ['26']: [290, 220],
    ['27']: [265, 70],
    ['28']: [290, -50],
    ['29']: [265, -170],
    ['210']: [290, -320],
    ['298']: [345, -50],
}


export const BATTLE_MAGICAL_ENTITY_POS = {
    ['0']: [0, 0],
    ['10']: [0, 0],
    ['11']: [-310, -450],
    ['12']: [-240, -450],
    ['13']: [-170, -450],
    ['14']: [-100, -450],
    ['20']: [0, 0],
    ['21']: [100, 450],
    ['22']: [0, 0],
    ['23']: [0, 0],
    ['24']: [0, 0],
}

export const BATTLE_TORCH_ENTITY_POS = {
    ['0']: [0, 0],
    ['197']: [-234, 170],
    ['199']: [-234, 170],
    ['297']: [296, 250],
    ['299']: [296, 250],
}

export const BATTLE_TORCH_GUIDE_POS = [-170, -62]

export const BATTLE_EFFECT_POS = {
    ['11']: [-128, -62],
    ['12']: [-211, -62],
    ['13']: [-250, -62],
    ['21']: [113, -62],
    ['22']: [211, -62],
    ['23']: [250, -62],
}


// export const BATTLE_ _ENTITY_POS


export const FIGHT_POS = {
    //  普通 2 前 3 后
    [PositionType_Battle_Enum.Normal]: {
        [0]: [0, 0, 100],           //全屏中点(x,y,z,scale)（z已经无效）
        // 武器、模型1~6、宠物
        [EBattleSide_Battle_Enum.EBattleSideAttack]: [0, 11, 12, 13, 14, 15],
        [EBattleSide_Battle_Enum.EBattleSideDefence]: [0, 21, 22, 23, 24, 25],
    },
}


export enum BattleEntityType {
    HERO,
    MAGICAL,
    TORCH,
    SUMMONER,
}

export enum BattleAITriggerEntityType {
    SKILL,
    BUFF,
}

export enum BattleEntityRenderStatus {
    Normal,
    Die,
    Dead,
}

export enum BattleWinWay {
    Normal,
    Guide,
}

export enum BattleEnterSceneType {
    Normal,//正常
    LeftStand_RightMove,
    LeftMove_RightDown,
    LeftMove_RightStand,
    LeftMove_RightMove,
}

export const BATTLE_ENTITY_EVENT = "BATTLE_ENTITY_EVENT"

export enum BattleUserCmdType {
    TORCH_ATTACK,
    TORCH_ATTACK_CHANGED
}

//AI相关

//AI模式
export enum BattleAIMode {
    NONE,
    NORMAL,
    GUIDE,
    ONLY_TORCH,
}

export const AI_TORCH_ENTITY_ID = 1197;
export const AI_CANYON_ENTITY_ID = 1198;
export const AI_TORCH_ENTITY_SKILL_ID = 1000;

//行为状态抽象
let AIStatusFlagOfset = 0;
const DIZZINESS = 1 << AIStatusFlagOfset++;
const SILENCE = 1 << AIStatusFlagOfset++;
const FROZEN = 1 << AIStatusFlagOfset++;
const CONFINE = 1 << AIStatusFlagOfset++;
const IMPRISONED = 1 << AIStatusFlagOfset++;

export const BattleAIEntityStatusFlag = {
    DIZZINESS: DIZZINESS,
    SILENCE: SILENCE,
    FROZEN: FROZEN,
    IMPRISONED: IMPRISONED, // 禁锢
}

export const BattleAIEntityStatus = {
    NORMAL: 0,
    NO_ATTACK: DIZZINESS | FROZEN | CONFINE, // 不可攻击
    NO_SKILL: DIZZINESS | FROZEN | SILENCE, // 不可释放技能
    NO_NORMAL: IMPRISONED, // 不可普攻
}

//伤害类型
export enum BattleAIDamageType {
    NONE,
    SKILL_ATTACK, //技能
    FORCH_ATTACK, //火炬
    ITEM_ATTACK,
    BUFF, //Buff
    CURE, //治疗
    PASSIVE_ATTACK, //被动
}

export enum BattleCampPosType {
    None,
    Left,
    Right,
}