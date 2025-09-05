
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleEnterSceneType } from "../define/BattleClientDef";


export class BattleCustomParamsVo {
    public battleType: EBattleType_Battle_Enum;
    public storyID: number;
    
    //boss血量信息
    public bossHpInfo ?: {icon:string, name:string};

    //boss详情
    public bossDescCode: number;
    //
    public bossTips: string;

    //进场表现类型
    public enterType: BattleEnterSceneType = BattleEnterSceneType.Normal;
    
    public args: any;
}