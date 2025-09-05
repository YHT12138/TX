import { Dictionary } from "../../../extension/basecore/Dictionary";
import { EEliminationArenaStage_Common_Enum } from "../../../proxy/proto/CommonProto";


const { ccclass, property } = cc._decorator;

/**
 * 
 * 赛程二叉树
 */

@ccclass
export class HighPVPTree {

    /**根节点玩家id */
    public playerId: number = null



    /**根节点玩家坐标 */
    public myPos: { x: number, y: number, numpos: number } = null


    /**子节点玩家数组 （对应的id）*/
    public childPosArr: number[] = [];

    /**子节点坐标 */
    public childPosDic: Dictionary<number, { x: number, y: number }> = new Dictionary<number, { x: number, y: number }>()

    // GroupStage = 1,		//小组赛阶段
    // Elimination64 = 2,		//淘汰赛64进32阶段
    // Elimination32 = 3,		//淘汰赛32进16阶段
    // Elimination16 = 4,		//淘汰赛16进8阶段
    // Elimination8 = 5,		//淘汰赛8进4阶段
    // SemifinalStage = 6,		//淘汰赛半决赛阶段
    // FinalStage = 7,		//淘汰赛决赛阶段
    public getCurTreeStage() {
        let myPosNum = this.myPos?.numpos;

        //阶段越大，数字越小
        let c = {
            2: EEliminationArenaStage_Common_Enum.FinalStage,
            4: EEliminationArenaStage_Common_Enum.SemifinalStage,
            8: EEliminationArenaStage_Common_Enum.Elimination8,
            16: EEliminationArenaStage_Common_Enum.Elimination16,
            32: EEliminationArenaStage_Common_Enum.Elimination32,
            64: EEliminationArenaStage_Common_Enum.Elimination64,


        }

        return (c[myPosNum]) - 1

     
    }


    public constructor() {
        this.reset()
    }

    private reset() {
        this.myPos = null;
        this.childPosArr = []
        this.playerId = null
        this.childPosDic.clear()
    }



}
