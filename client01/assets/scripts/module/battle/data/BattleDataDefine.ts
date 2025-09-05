import { BuffResLO } from "../../../config/BuffResLO";
import { DirectionType } from "../../../core/behavior_tree/types/DirectionType";
import { List } from "../../../extension/basecore/List";
import { Buff_BattleDef_S2C } from "../../../proxy/proto/BattleDefProto";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { PlayerInfo_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { BattleCampPosType, BattleEntityType, BattlePosConfigType } from "../define/BattleClientDef";
import { BattleExpressionDyingType } from "../expression/dying/BattleExpressionDyingType";
import { BattleLog } from "../utils/BattleLog";

//临时数据，看后面业务怎么调
export class BattleData {
	round : number = 0;
	battleType: EBattleType_Battle_Enum;
	posConfigType: BattlePosConfigType;
	maxRound : number = 0;
	uuid: string = "";
	boosName: string = "";
	bossIcon: string = "";
	bossTips: string = "";

	public set(statusData:BattleData){
		this.round = statusData.round;
		this.battleType = statusData.battleType;
		this.posConfigType=statusData.posConfigType;
		this.maxRound = statusData.maxRound;
		this.uuid = statusData.uuid;
		this.boosName = statusData.boosName;
		this.bossIcon = statusData.bossIcon;
		this.bossTips = statusData.bossTips;
	}

	public reset(){
		this.round = 0;
		this.maxRound = 0;
		this.battleType = undefined;
		this.posConfigType=undefined;
		this.uuid = "";
		this.boosName = "";
		this.bossIcon = "";
		this.bossTips = "";
	}
}

export class BattleTeamData {
	public playerId:number = 0;
	public name:string = "";
	public avatar: string = "";
	public camp: number =  0;
	public posType: BattleCampPosType;
	public level: number = 0;
	public fightCap: number = 0;

	//动态数据
	public sumHp: number = 0;
	public sumMaxHp: number = 0;
	public sumAnger: number = 0;
	public sumMaxAnger: number = 0;

	constructor() {}

	public initWidthPlayerInfo(info : PlayerInfo_PlayerInfo_S2C){
		this.playerId = info.playerId;
		this.name = info.name;
		this.avatar = info.avatar;
		this.level = info.level;
	}	
}


export class BattleEntityData {
	public entityType: BattleEntityType;
	public playerId: number = 0;
	public anger: number = 0
	public angerMax : number = 0
	public attr : string = "";
	public code : number = 0
	public entityId: number = 0
	public ext: any = {}
	public level:number = 0
	public life:number = 0
	public lifeMax: number = 0
	public sectionLevel: number = 0
	public dermaCode: number = 0;
	public shield: number = 0;
	public type: number = 0
	public buffs: List<BuffData> = new List<BuffData>();

	//新增参数
	public skillLst: List<number> = new List<number>();

	public scale: number = 1
	public pos: cc.Vec3 = new cc.Vec3(0,0,0)
	public initPos: cc.Vec3 = new cc.Vec3(0,0,0);
	public camp: number = 0
	public visible : boolean = true; //是否可见 控制显隐
	public active : boolean = true; //是否激活 用于英雄召唤
	public enable : boolean = true; //是否可用 用于传承卡
	public isFake : boolean = false; //是否假的单位
	public campPosType: BattleCampPosType; // 阵容位置
	public direction: DirectionType = DirectionType.Front; //朝向
	public isDead : boolean = false;
	public heroRace: number = 0; //英雄种族
	public model: string = ''; //英雄模型
	public modelScale: number = 1; //模型缩放比
	public isModelMulTex: boolean = true; //模型贴图类型
	public focus: boolean = true; //是否聚焦
	public endTime: number = 0;//火炬结束时间
	public skinType: number = 0; //皮肤对应人物类型
	public exitWay: BattleExpressionDyingType = BattleExpressionDyingType.Normal;// 退场方式
	public _resIndex: number = 0;
	public updateFlag: number;
	public battleType: EBattleType_Battle_Enum = undefined; //战斗类型
	
	constructor() {}
}

export class BuffData {
	public xId : number = 0
	public value : number = 0
	public type: number = 0;
	public config: BuffResLO = undefined
	constructor(buff : Buff_BattleDef_S2C){
		this.xId = buff.xId || 0;
		this.value = buff.value || 0;
		this.type = buff.type || 0;
		this.config = BuffResLO.get(buff.type);
		if(!this.config){
			BattleLog.logError( this, i18n("buff.type没有配置"), buff.type);
		}
	}
}

export class BattelFormationData{
	public list : {code: number, pos: number, level: number}[] = [];
	public decorateItemFunc?: Function;
	constructor() {
		this.list = [];
	}
}