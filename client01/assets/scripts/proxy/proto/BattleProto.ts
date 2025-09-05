// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SBattleInfo_BattleDef_S2C, SBattleTeam_BattleDef_S2C, SEntityResult_BattleDef_S2C } from "./BattleDefProto";
import { SClientReward_GameDef_S2C, SReward_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum EBattleType_Battle_Enum 
{
	EBattleTypeTest = 1,		//战斗测试、假战报播放（挂机里的）
	EBattleTypeGuide = 2,		//新手战斗（创号后挂机前）
	EBattleTypePvP = 3,		//切磋pvp
	EBattleTypeBattleBack = 4,		//战斗回放
	EBattleTypeRisk = 5,		//冒险战斗
	EBattleTypeExtremeBattle = 7,		//极限挑战
	EBattleTypeDailyFortress = 8,		//日常副本
	EBattleTypeAbyssLair = 9,		//深渊巢穴
	EBattleTypeChampion = 10,		//冠军之路
	EBattleTypeArena = 11,		//竞技场
	EBattleTypeGuildTranscript = 12,		//公会副本
	EBattleTypeEliteArena = 13,		//精英赛
	EBattleTypeHeroChallenge2 = 15,		//英雄挑战2
	EBattleTypeFairyland = 16,		//新幻境
	EBattleTypeMimesis = 22,		//拟态幻境（新的组队副本）
	EBattleTypeHangUpSystem = 23,		//挂机系统
	EBattleTypeSeasonArena = 24,		//赛季竞技场
	EBattleTypeTrialBoss = 25,		//试炼boss
	EBattleTypeFriend = 26,		//好友征服
	EBattleTypeFriendCan = 27,		//好友占物资
	EBattleTypeCanyon = 28,		//英雄守卫战
	EBattleTypeGuildWar = 29,		//冠军联赛(公会战)
	EBattleTypeServerBoss = 30,		//跨服boss
	EBattleTypeServerArena = 31,		//跨服竞技场
	EBattleTypeAbyssMaze = 32,		//深渊迷宫boss
	EBattleTypeQualifying = 33,		//跨服排位赛
	EBattleTypeTeamExpedition = 34,		//组队挑战
	EBattleTypeGuldFortress = 35,		//蝶屋堡垒战
	EBattleTypeProfessionBoss = 36,		//职业boss
	EBattleTypeProfPagoda = 37,		//职业塔
	EBattleTypeEliminationArena = 38,		//武神大会PVP
	EBattleTypeAbattoir = 39,		//角斗场
	EBattleTypeVoidDungeon = 40,		//虚空副本
	EBattleTypeHangUpCompetition = 41,		//挂机竞速
	EBattleTypeEndlessTower = 42,		//无尽之路
}



export enum BattleEntityType_Battle_Enum 
{
	Hero = 1,		//英雄
	Creep = 2,		//小怪
	Boss = 3,		//boss
	Equip = 4,		//武器
	Pet = 5,		//宠物
	CallEntity = 6,		//召唤物
	Destiny = 7,		//天命
	Vehicle = 8,		//宠物
}



export enum EBattleResult_Battle_Enum 
{
	EBattleResultWin = 1,		//胜利
	EBattleResultLose = 2,		//失败
	EBattleResultDraw = 3,		//平局
}



export enum EAttrType_Battle_Enum 
{
	Atk = 1,		//物理攻击
	Life = 2,		//血量
	Defence = 3,		//防御
	Speed = 4,		//速度
	Anger = 5,		//怒气
	Crit = 11,		//暴击
	CritHurt = 12,		//暴伤
	Toughness = 13,		//抗暴
	Hit = 14,		//命中
	Miss = 15,		//闪避
	HurtRate = 16,		//增伤率
	FreeHurtRate = 17,		//免伤率
	Precise = 18,		//精准率
	Parry = 19,		//格挡
	ParryCoff = 20,		//格挡强度
	FreeControl = 21,		//免控
	ArmorBreak = 22,		//破甲
	SockBlood = 23,		//吸血
	AntiInjury = 24,		//反伤
	Crue = 25,		//治疗效果
	BeCrue = 26,		//被治疗效果
	SkillHurt = 27,		//技能系数
	BeSkillHurt = 28,		//受伤技能系数
	SkillHurtAdd = 29,		//技能增伤 类似增伤
	SkillHurtFree = 30,		//技能免伤 类似免伤
	BossHurtAdd = 31,		//战区boss伤害加成
	FreeHurtRate2 = 32,		//新外围免伤
	BuffControl = 33,		//buff控制率
	Tenacity = 34,		//韧性 对破甲对应，10%韧性和10%破甲抵消, 每1%韧性还相当于0.3%（暂定）防御加成，即英雄防御=防御固定值*（1+防御加成+韧性*0.3-防御减少）
	HurtRate2 = 35,		//新外围增伤
	FinalHurtAdd = 36,		//最终增伤，不参与战斗公式计算，直接最后数值加成
	FinalFreeHurt = 37,		//最终免伤，不参与战斗公式计算，直接最后数值减免
	AngerSkillHurt = 38,		//怒气技能伤害，对真实伤害，百分比伤害有效
	CritHurtFree = 39,		//暴伤抵抗
	SockBloodFree = 40,		//流血抵抗
	FiringFree = 41,		//灼烧抵抗
	FrozenFree = 42,		//冰冻抵抗
	BenumbFree = 43,		//眩晕抵抗
	PosionedFree = 44,		//中毒抵抗
	SkillHurtFreeWarrior = 45,		//对战士免伤
	SkillHurtFreeEnchanter = 46,		//对坦克免伤
	SkillHurtFreeAssassinator = 47,		//对刺客免伤
	SkillHurtFreePastor = 48,		//对法师免伤
	SkillHurtFreeAssistor = 49,		//对辅助免伤
	SkillHurtFreeShooter = 50,		//对射手免伤
	NormalHurtAdd = 51,		//普攻增伤
	NormalHurtFree = 52,		//普攻免伤
	FrozenAdd = 53,		//冰冻提升
	BenumbAdd = 54,		//眩晕提升
	HurtRatePVP = 67,		//pvp增伤率
	FreeHurtRatePVP = 68,		//pvp免伤率
}



export enum ESAttrType_Battle_Enum 
{
	Control = 1,		//指定控制状态
	Profession = 2,		//指定职业
	Race = 3,		//指定种族
}



export enum EBuffType_Battle_Enum 
{
	Invalid = 0,		//无效果的buff，显示辅助用
	Benumb = 1,		//眩晕
	BloodResume = 2,		//回复
	Silence = 3,		//沉默
	Disperse = 4,		//增益驱散
	DebuffsDisperse = 5,		//减益驱散
	Firing = 6,		//灼烧
	SockBlood = 7,		//流血
	Posioned = 8,		//中毒
	AppointedDisperse = 9,		//指定驱散 effectEx [buffType,buffType]
	Frozen = 10,		//冰冻
	Petrified = 11,		//石化
	Taunt = 12,		//嘲讽
	Sign = 13,		//标记类buff(印记)
	SkillChange = 14,		//普攻替换
	Shield = 15,		//护盾 用施法者攻击
	ConvertedLife = 16,		//伤害转化为血量
	RoundAdd = 17,		//增加指定buff类型回合数
	Immune = 18,		//免疫特定类型buff
	ActionChange = 25,		//主动技能替换 effectEx: [[原技能id,技能id]]
	Absorb = 26,		//属性偷取(吸收) effectEx: [[attrType, 自身基准上限(千分比)]]
	SockBlood2 = 27,		//出血 [目标类型, 数值来源, 出血上限（施法者攻击力千分比）]
	FreeDead = 29,		//死亡免疫effectEx [免死类型，触发被动技能SkillId，[立即给自己上buffId], 触发条件]
	FreeHurt = 30,		//概率免疫伤害低于生命上限或高于生命上限百分比的伤害 effect: 生命百分比, effectEx: [EConditionType(11/17), 概率]
	StaticEle = 31,		//静电(印记) effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
	WineMist = 32,		//酒雾(印记) effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
	Transform = 33,		//变身 (龙), effectEx [获得的被动技能(没有则配0), 单次伤害上限（生命千分比, 不配置则没限制）]
	DeathSign = 34,		//死亡标记
	MAttack = 35,		//多重施法，主动跟普攻可对同一目标概率多次施法 effectEx [初始概率，次数，递减概率]
	FreeCure = 36,		//免疫治疗 boss 专用
	NormalFree = 37,		//普攻失效
	Link = 38,		//链接 effect: 千分比
	BreakAway = 39,		//脱离战场（直接从战场消失，回来有血量回复）effectEx 配置回来触发的技能， effect 配置回血系数
	Egg = 40,		//变蛋 effectEx 触发的技能
	TriEle = 41,		//触发元素 (弃用)
	RandomEle = 42,		//随机元素 [[id, buffType], [id, buffType], [id, buffType]]
	FireEle = 43,		//火元素(印记)  effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
	IceEle = 44,		//冰元素(印记)  effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
	ThunderEle = 45,		//雷元素(印记)  effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
	SockBlood4 = 46,		//吸取当前生命百分比， 回复己方血量最少单位
	Soul = 47,		//灵魂(蜥蜴护盾,纯表现用了)(印记) effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
	ConditionAttrAdd = 48,		//条件属性增加 effectEx [attrType, [EConditionType, ...]]
	ConditionAttrReduce = 49,		//条件属性减少
	Farewell = 50,		//诀别，临死释放一个技能  effectEx [技能Id]
	Shield2 = 51,		//护盾2 用施法者攻击
	Shelter = 52,		//庇护
	TauntReverse = 53,		//嘲讽反转 (被上buff的人，反过来嘲讽地方所有人)
	Stealth = 54,		//隐身buff (随机目标优先级最低)
	Spurting = 55,		//溅射 effect 配系数
	Shield3 = 56,		//护盾3 （是用目标攻击算护盾值）
	Show = 57,		//显示buff
	Doppelganger = 58,		//分身
	Revenge = 59,		//复仇幻象
	DeadWord = 60,		//死亡触发被动 effectEx:[skillId]
	Detonate = 61,		//引爆， 提前结算制定buff(中毒，灼烧等) effectEx [[buff类型], 结算系数]
	Shield4 = 62,		//护盾4 （是用施法者生命上限）
	NoCumulativeAttrAdd = 63,		//不可累加的属性加成  effectEx [attrType] (只给固定属性用)
	NoCumulativeAttrReduce = 64,		//不可累加的属性降低
	Shield5 = 65,		//护盾5 （是用施法者攻击）
	LifeMaxAdd = 66,		//增加生命上限
	DecreaseAttrAdd = 67,		//递减属性加成 effectEx [attrType] (只给百分比属性用)
	DecreaseAttrReduce = 68,		//递减属性降低
	SkillChange2 = 69,		//普攻替换2, 可以替换制定普攻
	DirectDeath = 70,		//致死
	BuffRoundAdd = 71,		//指定buff延长回合数 effectEx [[buffType, buffType], round, 概率]
	Swear = 72,		//诅咒 每回合造成160%攻击伤害并附加目标生命上限15%的伤害 effectEx [攻击百分比, 生命上限百分比, 伤害上限值]
	ConvertedBuff = 73,		//伤害转化为buff， effectEx [buffType(带伤害的buff类型), 每回合收到的伤害（千分比原始伤害）, 回合数, 能否驱散] 只限来源于effect的伤害
	TransferDamage = 74,		//转移伤害
	BearDamage = 75,		//承担伤害 effectEx [次数，削减千分比], 受到致命伤害才会找有方承担伤害
	Dule = 76,		//决斗 effectEx [免伤千分比]
	BeDule = 77,		//被决斗  effectEx [免伤千分比]
	Immune2 = 78,		//免控 ， 针对诅咒特殊处理
	SingleAttackIngore = 81,		//单体普攻无视指定属性 [[属性类型, 千分比], [属性类型，千分比]]
	SkillPercentHurtAdd = 82,		//技能百分比伤害提升 effectEx [千分比]
	TurnBack = 85,		//转身buff，自带伤害吸收，吸收满XX伤害时，释放一个被动， [吸收伤害千分比, 满攻击千分比，技能id, 次数上限], 转身状态默认不能释放主动技能
	Reflect = 88,		//折光（印记） 抵挡一次伤害
	Concealment = 89,		//隐匿, 概率使敌人攻击丢失 [概率千分比]
	IgnoreAttr = 90,		//无视指定属性  [[属性类型, 千分比], [属性类型，千分比]]
	FirstAttack = 91,		//先攻 effectEx [概率]
	ActionSkill = 92,		//释放主动技能 effectEx [消耗能量，被动技能id(放一次主动技能)]
	AngerRecoverReduce = 93,		//怒气恢复降低, 直接配effect字段，千分比
	ImmuneDeathDamage = 94,		//免疫致命伤害 effectEx [概率， 次数上限, [第二次概率，第三次概率, n]], 第二次概率，第三次概率可以不填，没填默认用上一次的概率
	Charm = 95,		//魅惑buff, 魅惑状态会攻击自身同伴，只能使用普攻，攻击目标排除自己
	SpeedExchange = 96,		//跟速度自身高的英雄单位交换出手顺序
	SpeedExchangeSign = 97,		//速度交换标记，显示用
	Benumb2 = 98,		//眩晕2， 表现不一定，定住不动
	SkillPercentHurtReduce = 99,		//技能百分比伤害减免 effectEx [千分比]
	Invincible = 100,		//无敌， 不可以被上减益buff， 不掉血
	ImmuneProp = 101,		//概率免疫特定buff类型 effectEx [prop, [buffType, buffType]]
	EnterDelay = 103,		//延迟入场buff， effectEx  [延迟进场回合数]
	BearDamage2 = 104,		//承担伤害 effectEx [生命值千分比, 分担伤害千分比, 削减千分比]
	FrostArmor = 105,		//冰霜护甲 effectEx [抵挡伤害次数上限]
	FreeDamageBuff = 106,		//伤害减免, 控制类buff状况下，系数不同 [减免千分比, 控制时减免千分比, [buffType, buffType]]
	RandomRmBuff = 107,		//随机移除指定类型buff [[buffType, num], [buffType, num]]
	Parclose = 108,		//屏障, 收到超过最大生命值千分比伤害时，抵消该伤害effectEx[千分比]
	CritIgnoreAttr = 109,		//暴击无视指定属性  [[属性类型, 千分比], [属性类型，千分比]]
	HuaJingLi = 114,		//花镜离 减免并吸收受到伤害,吸收满XX伤害时,释放一个被动 effectEx:[吸收伤害千分比, 满攻击千分比，技能id, 次数上限]
	MinusDeBuffValue = 115,		//属性减益效果降低 effectEx:[attrType, 千分比]
	Shield6 = 116,		//轮 用施法者生命上限 effect:护盾系数千分比  effectEx: [打破技能id, 正常消失技能id]
	Music = 117,		//音符 印记 effect:上限  effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
	Jie = 118,		//节 n层时爆发,释放技能  effectEx:[爆发层数,skillId]
	Swallow = 119,		//飞燕印记 移除一个放一次普攻
	SnakePosioned = 120,		//蛇毒(中毒+命中下降) effectEx:[命中下降千分比]
	HurtBuffAdd = 121,		//受到buff伤害提升 effect:千分比  effectEx:[buffType, buffType]
	HurtBuffCure = 122,		//受到buff伤害转治疗 effectEx:[buffType, buffType]
	ShaYi = 123,		//杀意印记  effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
	FiringPlus = 124,		//爆裂炎(灼烧+结束伤害)  effect:灼烧千分比  effectEx:[生命上限千分比, 不超过攻击上限千分比]
	FirstAid = 125,		//急救印记 受到致命伤害时保留1点生命并立即回复自身生命上限的生命  effect:回血千分比  times:次数
	Protect = 126,		//庇佑 生命值最低保留1点  times:次数
	SockBlood3 = 127,		//撕裂 (流血+减治疗) effectEx:[目标类型, 数值来源, 出血上限（施法者攻击力千分比）, 减治疗千分比]
	StarShield = 128,		//翠碧星盾 每回合可抵挡并储存n次主动技能的伤害,主动技能释放后储存的伤害将被清空  effect:每回合次数  effectEx:[自身生命千分比, [解除并免疫buff]]
	EnergyLineBang = 130,		//若目标身上没有能量丝则为目标施加1层【能量丝】，若目标身上已有【能量丝】则立即引爆能量丝  effectEx:[能量丝buffId]
	IceShield = 131,		//冰霜护甲 加免伤, 获得新被动  effect:免伤千分比  effectEx: [skillId]
	IceStone = 132,		//冰晶 减速, 正常状态结束时对目标造成其生命上限伤害并附加buff  effect:减速系数  effectEx:[伤害千分比, 攻击上限千分比, [buffId]]
	AttrSign = 134,		//属性印记 死了给对面加buff  effectEx:[buffId]
	RevengeSign = 135,		//复仇印记 回合结束时造成目标生命上限伤害, 死亡时对全体造成各自生命上限伤害  effect:回合伤害千分比  effectEx:[死亡伤害千分比,回合攻击上限千分比,死亡攻击上限千分比]
	EnergySign = 136,		//能量印记  effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
	Fear = 137,		//恐惧  无法回能量  effect:扣除能量(n*100000+千分比)
	PursueAttack = 138,		//追击印记  effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
	DeadAction = 139,		//死亡时释放一次主动技能, 若成功击杀目标则立即复活
	StringProtect = 140,		//琴音护体  生命最少保留1点无法被击杀  effect:结束恢复生命千分比  effectEx:[为友军承受致命伤次数]
	Thorny = 142,		//荆棘 减免并反射伤害  effect:千分比  effectEx:[是否转为生命恢复(0/1)]
	GoldLock = 143,		//黄金言锁 应该只是表现用的
	Taunt2 = 144,		//嘲讽, 强制普攻
	Shield7 = 145,		//护盾 每个敌方提供施法者生命上限的护盾 effect:系数千分比
	FirstAid2 = 146,		//概率免死并回血 effect:回血千分比  times:次数  effectEx:[概率千分比]
	RandomBuff = 147,		//随机上一个effectEx中的buff effectEx:[buffId, buffId]
	NormalTargetPlus = 149,		//普攻目标+n  effect:n   effectEx:[EConditionType] 触发条件
	LinkEffect = 150,		//致命伤害链接传递伤害比例 effect: 千分比
	RealHurtCrit = 151,		//主动被动真实伤害可以暴击
	Shield8 = 152,		//护盾 每个伤害目标提供施法者攻击的护盾 effect:系数千分比
	Blessing = 153,		//庇佑 死亡后会在回合最开始复活  effectEx:[复活skillId, 消失触发skillId]
	FreeHurt2 = 154,		//减免低于生命上限或高于生命上限百分比的伤害 effect: 生命千分比, effectEx: [EConditionType(11/17), 概率(千分比), 系数(千分比)]
	FlowerSign = 155,		//花印 effect:爆炸数量  effectEx:[伤害千分比, 回血千分比]
	DarkSign = 156,		//暗印 effect:爆炸数量  effectEx:[buffId]
	HuShenFu = 157,		//护身符 抵挡一次伤害,然后触发skillId effectEx: [skillId, 未被打破触发skillId]
	Shield9 = 158,		//护盾 用目标生命上限 effect:系数千分比
	HurtSign = 159,		//增伤印记
	BreakShield = 160,		//破盾 对带有护盾的单位造成伤害时优先对其生命造成伤害，同时对其护盾造成本次伤害系数值  effect:对护盾伤害系数(千分比)
	HuShenFu2 = 161,		//护身符2 效果跟157一样 抵挡一次伤害,然后触发skillId effectEx: [skillId, 未被打破触发skillId]
	AngerFreeControl = 162,		//受到控制效果时，若自身怒气大于等于n，则有m%概率消耗n点怒气抵挡一次控制效果  effectEx:[怒气值n,概率,[控制buffTypes]]
	FreeHurt3 = 163,		//减免低于生命上限或高于生命上限百分比的伤害, 若触发过skillId则用系数2 effect: 生命千分比, effectEx: [EConditionType(11/17), 概率(千分比), 系数(千分比), skillId, 系数2(千分比)]
	PSkillChange = 164,		//被动替换 effectEx:[[oldId,newId]]
	OverLifeShield = 165,		//溢出生命转护盾 effectEx:[系数(千分比), 护盾buffId, 生命千分比上限]
	Shining = 166,		//表现闪光..
	AttrValueMt = 167,		//最终属性相乘 effectEx:[[EAttrType, 千分比]]
	CopyEffectGuarantee = 168,		//随机复制effect类型(17)保底, 如果上次随机次数<=n, 下次范围替换为[min,max]  effectEx:[n,min, max]
	SkillHurtAddAdd2 = 169,		//技能伤害加成修改, 效果同SkillHurtAdd，因前端表现不同，需要新增类型
	Taunt3 = 170,		//嘲讽, 强制目标使用原始普攻，因为英雄普攻有可能被替换，所以不能用Taunt2
	DreamBubble = 171,		//梦境泡泡, 该印记受到x次普攻或技能伤害时移除，该印记移除时，造成释放者xx%真实伤害，并释放【技能id】
	FlyingFeathers = 172,		//飞羽印记
	ImmuneNormalAtk = 173,		//免疫普攻
	MagicalCircle = 174,		//魔法圆环 吸收敌方主动或普攻伤害千分比  effect: 吸收千分比
	PasActionCoef = 175,		//本回合前n次释放主动技能前，替换由被动替换的伤害比例 effectEx:[[被动skillId],[第1次放主动伤害比例]]
	FlowerSignSpurting = 176,		//花印爆炸溅射 effect: 溅射千分比  effectEx: [[EHurtTargetType]]
	Protect2 = 179,		//守护, 目标所受的普攻与技能伤害分摊给施法者 effect:千分比
	SockBlood5 = 180,		//创伤, 梓豪强烈要求加的, 跟流血SockBlood=7 完全一样
	ConvtHurt = 181,		//转换持续伤害
	AttackAdd = 1001,		//攻击加成修改
	LifeAdd = 1002,		//生命加成修改
	DefenceAdd = 1003,		//防御加成修改
	SpeedAdd = 1004,		//速度加成修改
	AngerAdd = 1005,		//怒气加成修改
	CritAdd = 1011,		//暴击率加成修改
	CritHurtAdd = 1012,		//暴伤加成修改
	ToughAdd = 1013,		//抗暴加成修改
	HitAdd = 1014,		//命中率加成
	MissAdd = 1015,		//闪避率加成
	HurtAdd = 1016,		//伤害加成修改
	FreeHurtAdd = 1017,		//免伤加成修改
	PreciseAdd = 1018,		//精准率加成修改
	ParryAdd = 1019,		//格挡加成修改
	ParryCoffAdd = 1020,		//格挡强度加成修改
	FreeControlAdd = 1021,		//免控加成修改
	ArmorBreakAdd = 1022,		//破甲加成修改
	SockBloodAdd = 1023,		//吸血加成
	AntiInjuryAdd = 1024,		//反伤加成修改
	CrueAdd = 1025,		//治疗加成修改
	BeCrueAdd = 1026,		//被治疗加成修改
	SkillHurtAdd = 1027,		//技能伤害加成修改
	BeSkillHurtAdd = 1028,		//受伤技能系数加成修改
	SkillHurtAddAdd = 1029,		//技能增伤 类似增伤 加成修改
	SkillHurtFreeAdd = 1030,		//技能免伤 类似免伤
	FreeHurtRate2Add = 1032,		//新外围免伤
	BuffControlAdd = 1033,		//buff控制率
	TenacityAdd = 1034,		//韧性加成
	HurtRate2Add = 1035,		//新外围增伤
	FinalHurtAddAdd = 1036,		//最终增伤，不参与战斗公式计算，直接最后数值加成
	FinalFreeHurtAdd = 1037,		//最终免伤，不参与战斗公式计算，直接最后数值减免
	AngerSkillHurtAdd = 1038,		//怒气技能增伤
	AttackReducce = 2001,		//攻击减少修改
	LifeReducce = 2002,		//生命减少修改
	DefenceReducce = 2003,		//防御减少修改
	SpeedReducce = 2004,		//速度减少修改
	AngerReducce = 2005,		//怒气减少修改
	CritReducce = 2011,		//暴击率减少修改
	CritHurtReducce = 2012,		//暴伤减少修改
	ToughReducce = 2013,		//抗暴减少修改
	HitReducce = 2014,		//命中率减少
	MissReducce = 2015,		//闪避率减少
	HurtReducce = 2016,		//伤害减少修改
	FreeHurtReducce = 2017,		//免伤减少修改
	PreciseReducce = 2018,		//精准率减少修改
	ParryReducce = 2019,		//格挡减少修改
	ParryCoffReducce = 2020,		//格挡强度减少修改
	FreeControlReducce = 2021,		//免控减少修改
	ArmorBreakReducce = 2022,		//破甲减少修改
	SockBloodReducce = 2023,		//吸血减少
	AntiInjuryReducce = 2024,		//反伤减少修改
	CrueReduce = 2025,		//治疗减少修改
	BeCrueReduce = 2026,		//被治疗减少修改
	SkillHurtReduce = 2027,		//技能伤害系数减少修改
	BeSkillHurtReduce = 2028,		//受伤技能系数减少修改
	SkillHurtAddReduce = 2029,		//技能增伤 类似增伤 加成修改
	SkillHurtFreeReduce = 2030,		//技能免伤 类似免伤
	FreeHurtRate2Reduce = 2032,		//新外围免伤
	BuffControlReduce = 2033,		//buff控制率
	TenacityReduce = 2034,		//韧性减少修改
	HurtRate2Reduce = 2035,		//新外围增伤
	FinalHurtAddReduce = 2036,		//最终增伤，不参与战斗公式计算，直接最后数值加成
	FinalFreeHurtReduce = 2037,		//最终免伤，不参与战斗公式计算，直接最后数值减免
	AngerSkillHurtReduce = 2038,		//怒气技能增伤
}



export enum PropAttr_Battle_Enum 
{
	Miss = 1,		//闪避
	BeCrit = 2,		//被暴击
	Parry = 3,		//格挡
	BeMiss = 4,		//被闪避
	Crit = 5,		//暴击
	BeParry = 6,		//被格挡
}



export enum EConditionType_Battle_Enum 
{
	Control = 1,		//处于某种状态 [1, ETargetType, [EBuffType]]
	PropEffect = 2,		//概率属性触发 [2, ETargetType, [PropAttr]]
	RoundNumEach = 3,		//[3, 2], 每两个回合触发一次
	RoundNumUpper = 4,		//回合数大于N时 [4, roundNum]
	BeginBattle = 5,		//开始战斗时 [5]
	Forever = 6,		//永久生效 [6] 弃用了
	Damage = 7,		//受伤时 [7, ETargetType, [ESkillActionType]]
	Death = 8,		//死亡 [8, ETargetType(, [ESkillActionType])]  被某种技能击杀
	NormalSkill = 9,		//普攻 [9, ETargetType]
	AngerSkill = 10,		//怒气技能 [10, ETargetType]
	HurtResultLowerTotalLife = 11,		//受到伤害结果低于最大生命数值/比例时 [11, ETargetType]
	LifeLowerTotalLife = 12,		//生命值低于总生命值数值/比例时 [12, ETargetType]
	LifeUpperTotalLife = 13,		//生命值高于总生命值数值/比例时 [13, ETargetType]
	OpponentCareer = 14,		//[14, ETargetType, [type] 满足指定对战职业时
	OpponentRace = 15,		//[15, ETargetType, [type] 满足指定对战种族时
	Cure = 16,		//[16, ETargetType] 受到治疗时
	HurtResultUpperTotalLife = 17,		//受到伤害结果高于最大生命数值/比例时 [17, ETargetType]
	RoundClosing = 18,		//回合结束时 [18]
	BuffTrigger = 19,		//触发指定buff [19, ETargetType, [EBuffType]]
	Prop = 20,		//纯概率触发（技能effect用） [20, prop]
	SignNum = 21,		//身上存在印记 [21, ETargetType, 印记buffType, 印记层数, effect]
	LiveNum = 22,		//在场人数印记（条件属性buff使用） [22, ETargetType, effect]
	ControlNum = 23,		//在场处于某种状态人数加成（条件属性buff使用）[23, ETargetType, EBuffType, effect]
	LifeNum = 24,		//回合结算判断血量条件人数  [24, ETargetType, effect, num]
	BeginBattleLimit = 25,		//开始战斗时 [25, 人数限制]
	LifeCost = 26,		//生命损失百分比加成 (条件属性用)[26, effect, num(, ETargetType默认1, 上限)]
	RevengeNum = 27,		//在场复仇数量 (条件属性用)[27, ETargetType, effect]
	ProfessionNum = 28,		//在场指定职业人数(条件属性用)[28, ETargetType, effect, profession]
	OnAttack = 29,		//自身攻击（一个effect结算后）后触发，立即生效 [29, [排除ESkillActionType]]
	SpeedLowSelf = 30,		//速度低于自身时 [30]
	SpeedHighSelf = 31,		//速度高于自身时 [31]
	EmptyPosNum = 32,		//空余阵位数量（条件属性buff使用） [32, ETargetType, effect]
	BeDuleAttack = 33,		//受到决斗目标攻击时 [33]
	NoBeDuleAndExistNoBeDule = 34,		//自身不在决斗状态状态，存在不处于决斗状态的人 [34]
	OnCure = 35,		//使用技能治疗前触发, 立即生效, [35], 只会只来友军或者自己，不用判断
	AngerNum = 36,		//能量值 (条件属性用)[36, effect, num] 自身怒气值转化成其他属性
	BeginBattlePlus = 37,		//战斗开始触发，比 BeginBattle 早触发
	ImmuneDeathDamage = 38,		//免疫致命伤害时触发 [38, ETargetType]
	BeforeAction = 39,		//出手前，怒气条件 [39, 怒气值条件（大于等于）]
	AngerUpper = 40,		//能量大于等于N [40, ETargetType, N]
	AngerLower = 41,		//能量低于N [41, ETargetType, N]
	DiffRaceNum = 42,		//不同种族数量(条件属性buff使用) [42, ETargetType, effect]
	CumulativeLifeDamge = 43,		//累计受到生命上限百分比伤害时触发， 触发时清空当前累计伤害 [43, 生命上限百分比伤害(千分比)]
	CumulativeTotalDamage = 44,		//累计受到总伤害达到N时触发， 触发时清空当前累计伤害 [44, 累计总伤害值]
	RemoveBuff = 45,		//移除buff [45, ETargetType, [EBuffType]]
	OddRoundStart = 46,		//奇数回合开始 [46]
	SexType = 47,		//性别 条件属性用 [47, ETargetType, ESexType(hero_enum里)]
	BuffTrigger2 = 48,		//触发buff2 相同目标同一时间被施加多个相同效果时只计算一次  [48, ETargetType, [EBuffType]]
	BuffTrigger3 = 49,		//触发buff3 同一时间多个敌人被施加buff只会触发一次  [49, ETargetType, [EBuffType]]
	EachParry = 50,		//每格挡num次 [50, num]
	SkillDamage = 51,		//受到技能伤害, 每次技能只触发一次 [51, ETargetType, [ESkillActionType]]
	ActionType = 52,		//技能类型 [52, ETargetType, [ESkillActionType]]
	HasSkill = 53,		//携带技能 (条件属性用) [53, ETargetType, [skillId,skillId]]
	True = 54,		//服务端条件属性用, 为了不多加字段.. [54]
	SubTypeHero = 55,		//有subType英雄在场 [55, ETargetType, [subType]]
	NormalOrAction = 56,		//普攻或主动时 [56, ETargetType]
	EachAttr = 57,		//每n点AttrType属性增加effect点属性 (条件属性用) [57, ETargetType, AttrType, n, effect, limit]   ex.[512,[57,1,11,0.01,50]]  每1%暴击提升0.5%爆伤
	MixCondition = 58,		//混合条件 [58, 或0/且1, [EConditionType], [EConditionType], ...]
	LiveNumLower = 59,		//剩余单位少于n [59, ETargetType, n]
	RoundNumEach2 = 60,		//[60, n], 每n个回合触发一次, 顺序在3之后
	LiveNumUpper = 61,		//剩余单位大于n [61, ETargetType, n]
	DamageNum = 62,		//每受伤num次 [62, num]
	PassiveImmediate = 63,		//立即生效的被动技能效果
	NotPassiveAction = 64,		//非被动触发主动  [64]
	HurtByContiBuff = 65,		//受到持续伤害  [65, ETargetType] 汇总只触发一次
}



export enum EBuffOverlayType_Battle_Enum 
{
	BuffTypeNo = 0,		//同buffType不叠加
	Yes = 1,		//可叠加
	No = 2,		//同buffId不叠加
	SkillIdNum = 3,		//相同skillId最多叠n个 n*100+3
}



export enum EBuffActionType_Battle_Enum 
{
	None = 0,		//无
	DirectlyModify = 1,		//直接修改
	Add = 2,		//加
	Minus = 3,		//减
	Plus = 4,		//乘
	Divide = 5,		//除
}



export enum EEffectStatus_Battle_Enum 
{
	Miss = 0,		//闪避
	Crit = 1,		//暴击
	Parry = 2,		//格挡
	Restraint = 3,		//克制
	Lose = 4,		//丢失
}



export enum EBuffDispelType_Battle_Enum 
{
	EBuffDispelNone = 0,		//不可驱散
	EBuffDispelOk = 1,		//可以被驱散
}



export enum EBuffGainType_Battle_Enum 
{
	EBuffGainTypeNone = 0,		//都不是
	EBuffGainTypeBuff = 1,		//buff
	EBuffGainTypeDebuff = 2,		//debuff
}



export enum ETargetType_Battle_Enum 
{
	Self = 1,		//自己
	Friend = 2,		//友方
	Enemy = 3,		//敌方
	Target = 4,		//攻击目标
	All = 5,		//所有人
	SelfDir = 6,		//己方阵营 包含自己
}



export enum EHurtTargetType_Battle_Enum 
{
	Position = 0,		//按阵位顺序1, 2, 3...
	Random = 1,		//随机, num
	All = 2,		//全体
	Front = 3,		//前排, num
	Row = 4,		//第几排, [4,第几排,num]
	Back = 5,		//后排, num
	MinLife = 8,		//生命最少
	MaxLife = 9,		//生命最多
	MaxRatioLife = 10,		//生命比例最多
	MinRatioLife = 11,		//生命比例最少
	MaxAttack = 12,		//攻击最高
	MinAttack = 13,		//攻击最低
	MaxSpeed = 14,		//速度最高
	MinSpeed = 15,		//速度最低
	MaxAnger = 16,		//怒气最高
	MinAnger = 17,		//怒气最低
	Catapult = 18,		//弹射 [18, 其他攻击范围类型, 上限, [[属性类型, 初始值, 每次递减值]]]
	Multistage = 19,		//多段攻击， 对同一个目标伤害递减 [19, 次数，递减值, [buffId, buffId]], 给自己上buff
	FrontFix = 20,		//第一排， num
	BackFix = 21,		//第二排， num
	MultiAttack = 22,		//多次攻击同一个目标 [22, 其他攻击范围类型, 次数, 递增系数]
	AllNotSelf = 23,		//全体（排除自己）
	MaxMiss = 24,		//闪避最高
	MinMiss = 25,		//闪避最低'
	RandomFront = 26,		//攻击的优先顺序为  前排非隐身目标>后排非隐身目标>前排隐身目标>后排隐身目标 [26, num]
	RandomBack = 27,		//攻击的优先顺序为  后排非隐身目标>前排非隐身目标>后排隐身目标>前排隐身目标
	ControlNum = 28,		//寻找指定控制状态下的任意N个人 [28, 人数, [buffType, buffType]]
	RandomNoDule = 29,		//随机num个不在决斗状态中的的人 [29, 1]
	MaxAttackNotSelf = 30,		//攻击最高（排除自己）
	ChaseKill = 31,		//追杀，攻击同一个目标N次， 目标死亡则重置次数重来 [31, 其他攻击范围类型，次数，重置次数上限]
	LifeLess = 32,		//生命值低于指定千分比[32, num, 血量千分比]
	PSkillEffectorA = 33,		//导致被动触发者A (一般是攻击者) [33]
	PSkillEffectorB = 34,		//导致被动触发者B (一般是受击者) [34]
	NotInControl = 35,		//优先找不处于某状态 [35, num, [EBuffType, EBuffType]]
	Split = 36,		//分裂, 根据上一个effect打的目标选, 每打一个带buff的目标, 选随机另外num个目标 [36, num, [EBuffType, EBuffType]]
	Symmetry = 37,		//优先选择对称位置 [37, num]
	MoreSign = 38,		//优先印记多的 [38, num, 印记buffType]
	PursueAttack = 39,		//追击 每有1层印记对该目标进行1次同等伤害的追击, 随后清空目标印记  [39, 其他攻击范围类型, 印记buffType]
	InControl = 40,		//优先找处于某状态 [40, num, [EBuffType, EBuffType]]
	MoreRow = 41,		//人数多的一排 [41, num]
	NotSelf = 42,		//排除自己 [42, 其他攻击范围类型]
	LNotGotBuff = 43,		//上回合没得到过buff [43, 其他攻击范围类型, [EBuffType]]
}



export enum ESkillType_Battle_Enum 
{
	None = 0,		//无类型 纯buff
	Damage = 1,		//伤害  typeEx:[系数上限千分比]
	Cure = 2,		//治疗  typeEx:[溢出转换为护盾buffId]  护盾类型随便找个
	Action = 3,		//打一次主动技能  typeEx:[伤害为原来的千分比, 控制为原来的千分比, 扣除buff[buffType,num]]
	Normal = 4,		//打一次普攻  typeEx:[伤害为原来的千分比, 控制为原来的千分比]
	AttackBack = 5,		//反击
	LastEffectors = 6,		//上一次攻击目标(每个effect独立)
	LastTarget = 7,		//上一次攻击目标(只有一个)，不死不换（没有上一次的话，根据hurtTarget找一个）
	CopyEffect = 8,		//根据条件复制后续effect(基本支持条件属性一样的配法) coefficient:初始数量 typeEx:[EConditionType](e.g. [22,ETargetType,effect]:每存活effect个单位复制一次  [21,ETargetType,印记buffType,印记层数,effect]:每n层印记复制effect个)
	ConditionEffect = 9,		//当前effect能找到目标，则执行当前effect，忽略后续所有effect
	Penetrate = 10,		//穿透攻击，判断上一个effect的目标是否是前排，如果后排有人，则打出该effect
	CopyEffectRound = 11,		//根据回合数增加effect数量, typeEx [初始effect数量,每回合增加数量]
	ReplyMusic = 12,		//回音,打了几个目标就放下一条effect几次,消耗音符buff提升系数 typeEx:[buffType, 消耗数量, 消耗伤害系数, 下个effect系数]
	ControlEffect = 13,		//打的目标有几个已经带buff的, 就触发下一个effect几次 typeEx:[buffType,buffType]
	Spurting = 14,		//溅射, 如果目标带buff(没写就是无条件溅射), 默认溅射相邻一格的目标(可配溅射目标, 排除本身) typeEx:[伤害系数, [EBuffType, EBuffType](, [EHurtTargetType])]
	ReleaseBuff = 15,		//伤害, 释放自身buff, 每释放一个触发下一个effect一次  typeEx:[buffType]
	CallEntity = 16,		//召唤 typeEx:[英雄code,[[attrType,继承系数]],其他继承系数,[[有无普攻(,普攻id)],[有无主动(,主动id)],[有无被动(,id,..)]],[buffId]]
	RandCopyEffect = 17,		//随机复制下一条effect几次  typeEx:[min, max]  下一条effect释放次数=随机次数
	Revive = 18,		//复活
	ChenXia = 19,		//陈侠需求.. 截断技能
	KillEffect = 20,		//当前effect杀了人就执行后续effect, 否则忽略后续effect
	BuffCopyEffect = 21,		//根据【buff印记】个数，复制下一条effect几次, 移除buff, typeEx:[buffType,初始数量(默认1)]
	AddSkillExtraAttr = 22,		//为指定技能的指定效果增加额外属性，目前只支持暴击,暴伤 typeEx:[skillId,effectId,attrType,attrValue]
	Protect = 23,		//为目标分摊伤害 走正常索敌  coefficient: 系数千分比  typeEx:[持续回合数, series(系列,同系列的守护等级最高的生效)]  0表示无线回合
}



export enum ESkillActionType_Battle_Enum 
{
	Normal = 1,		//普攻
	Action = 2,		//主动
	Passive = 3,		//被动
}



export enum EBattleSide_Battle_Enum 
{
	EBattleSideAttack = 1,		//攻方
	EBattleSideDefence = 2,		//守方
}



export enum PositionType_Battle_Enum 
{
	Normal = 0,		//普通 2 前 4 后
	OneTwo = 1,		//1 前 2 后
	TwoOne = 2,		//2 前 1 后
	ZeroOne = 3,		//0 前 1 后
	ZeroOneBig = 4,		//0 前 1 后 大
	FourSix = 5,		//前4后6
	Seven = 6,		//七号位
	TwoOne2 = 7,		//2 前 1 后   pos1是后(不清楚这个，暂时不删除，有可能有别的用)
	TwoOne3 = 8,		//2 前 1 后  (右边阵容)
}



export enum BattleNumberSource_Battle_Enum 
{
	Atk = 0,		//自身攻击
	LastDamage = 1,		//自身最近一次受到的伤害值
	Life = 2,		//当前生命
	MaxLife = 3,		//血量上限
	AngerCost = 4,		//目标怒气扣除值
	Cure = 5,		//被治疗量
	Damage = 6,		//最近一次累计打出伤害值
	TLife = 7,		//目标当前生命
	TMaxLife = 8,		//目标生命上限
	AtkP = 9,		//自身攻击，不走伤害公式
	EffectorDiv = 10,		//自身攻击，不走伤害公式，所有目标均摊
	TMLife = 11,		//目标已损失生命值
	ValidValue = 12,		//触发被动的伤害值
	EffectorDiv2 = 13,		//自身攻击，走伤害公式，所有目标均摊
}



export enum EHurtUp_Battle_Enum 
{
	Num = 1,		//根据人数提升伤害系数 [1, 目标, 单位, 提升]
	Anger = 2,		//根据怒气值提升伤害系数 [2, targetType, 单位, 提升]
	Sign = 3,		//根据印记数提升伤害系数 [3, targetType, 单位, 提升, 印记buffType]
	AngerCost = 4,		//根据消耗怒气提升伤害系数 [4, targetType, 单位, 提升]
	LifeDown = 5,		//根据已损失生命千分比提升伤害系数 [5, targetType, 单位, 提升 ]
	RevengeNum = 6,		//复仇幻象数量提升伤害系数 [6, targetType, 单位, 提升]
	ProfessionNum = 7,		//根据职业人数提升系数 [7, targetType, 单位, 提升, profession]
	LifeLeft = 8,		//生命低于千分比, 提升系数倍数 [8, targetType, 千分比， 伤害倍数]
	RaceNumLess = 9,		//不同种族数量小于N, 提升系数 [9, targetType, 数量, 提升系数], effect的系数也会累加上
	Condition = 10,		//满足条件 [10, 1, 1, 提升, [EConditionType]]    [10,1,1,400,[1,1,[1]]](对眩晕目标伤害系数提升40%)
}



export enum EHurtAddition_Battle_Enum 
{
	Atk = 1,		//攻击上限百分比 [1, 千分比, 攻击上限千分比, 触发条件], 触发条件：[12, 4, 500] （目标生命低于50%）
	Life = 2,		//生命上限百分比
	TAtk = 3,		//目标攻击上限百分比
	TLife = 4,		//目标生命上限百分比
	TMLife = 5,		//目标已损失生命百分比
	Fix = 6,		//固定值 [6, 伤害值, 触发条件]
	TCLife = 7,		//目标当前生命百分比
	CLife = 8,		//当前生命百分比
	StarShieldNum = 9,		//翠绿星盾储存伤害 [9, 千分比, 攻击上限千分比, 触发条件]
}



export enum EFreeDeadType_Battle_Enum 
{
	Hurt = 1,		//直接免疫伤害
	Life = 2,		//保留血量并回生命上限
	KillOrDie = 3,		//反杀对方或者直接死亡
}



export enum EComboType_Battle_Enum 
{
	Prop = 1,		//概率触发
	Kill = 2,		//击杀触发
}



export enum EHaleAttrType_Battle_Enum 
{
	Atk = 1,		//物理攻击
	Life = 2,		//血量
	Defence = 3,		//防御
	Speed = 4,		//速度
	Anger = 5,		//怒气
	Crit = 11,		//暴击
	CritHurt = 12,		//暴伤
	Toughness = 13,		//抗暴
	Hit = 14,		//命中
	Miss = 15,		//闪避
	HurtRate = 16,		//增伤率
	FreeHurtRate = 17,		//免伤率
	Precise = 18,		//精准率
	Parry = 19,		//格挡
	ParryCoff = 20,		//格挡强度
	FreeControl = 21,		//免控
	ArmorBreak = 22,		//破甲
	SockBlood = 23,		//吸血
	AntiInjury = 24,		//反伤
	Crue = 25,		//治疗效果
	BeCrue = 26,		//被治疗效果
	SkillHurt = 27,		//技能系数
	BeSkillHurt = 28,		//受伤技能系数
	SkillHurtAdd = 29,		//技能增伤 类似增伤
	SkillHurtFree = 30,		//技能免伤 类似免伤
	InitAngerFront = 31,		//前排初始怒气(自走棋光环时置为100)
	InitAngerAll = 32,		//全体初始怒气(自走棋光环时置为100)
	BloodResume = 33,		//每回合生命回复
	BloodResumeMaxLifeRatio = 34,		//最大生命比率回复
}



export enum SkillEffectType_Battle_Enum 
{
	Team = 12,		//队伍被动技能
	Single = 11,		//队伍技能
	Normal = 0,		//任意
	Race = 1,		//种族
	Profession = 2,		//职业
}



export enum SkillStealType_Battle_Enum 
{
	Steal = 1,		//偷取技能
	BeSteal = 2,		//被偷取技能
}



export class SBattleInfoP_Battle_S2C implements IS2C {
	// 战报, 只有每回合的数据
	battleInfo?:SBattleInfo_BattleDef_S2C;
}

export class SBattleResultP_Battle_S2C implements IS2C {
	//enum.EBattleResult
	result?:number;

	//enum.EBattleType
	battleType?:number;

	//客户端奖励
	clientReward?:SClientReward_GameDef_S2C;

	// 战报
	battleInfo?:SBattleInfo_BattleDef_S2C;

	// 初始阵营信息
	teams:List<SBattleTeam_BattleDef_S2C>;

	//战斗总伤害
	hurt?:number;

	//星数
	star?:number;

	// 战斗数据汇总
	entityResults:List<SEntityResult_BattleDef_S2C>;

	// 以下两个字段都为空 时 使用原来的 clientReward 做显示		
	// 普通奖励
	normalRewards:List<SReward_GameDef_S2C>;

	// 以下两个字段都为空 时 使用原来的 clientReward 做显示		
	// 额外奖励
	extRewards:List<SReward_GameDef_S2C>;

	// 以下两个字段都为空 时 使用原来的 clientReward 做显示		 直接胜利，怪物逃跑		
	// 怪物逃跑
	escaped?:boolean;

	// 以下两个字段都为空 时 使用原来的 clientReward 做显示		 直接胜利，怪物逃跑		
	// 客户端传参
	clientKey?:number;

	// 以下两个字段都为空 时 使用原来的 clientReward 做显示		 直接胜利，怪物逃跑		
	// 战斗组id
	groupId?:string;
}

export class BattleEnd_Battle_C2S implements IC2S {
	//enum.EBattleType
	battleType?:number;
}

export class BattleEndR_Battle_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class ChallengePlayer_Battle_C2S implements IC2S {
	//optional uint64 playerId = 1;
	playerId?:number;
}

export class ChallengePlayerR_Battle_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class BattlePlayBack_Battle_C2S implements IC2S {
	// 战斗uuids
	uuids:List<string>;

	//optional int64 clientKey = 2;
	clientKey?:number;
}

export class BattlePlayBackR_Battle_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}