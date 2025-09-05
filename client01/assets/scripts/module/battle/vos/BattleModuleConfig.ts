import { EBattleSide_Battle_Enum } from "../../../proxy/proto/BattleProto";

export class BattleModuleConfig { 
    //战斗名称
    public name: string;
    //打开方式
    public openView: Function;
    //关闭方式
    public closeView: Function;
    //跳转函数
    public jumpFun: Function;
    //结算界面
    public openResultView: Function;
    //自动开启下一场
    public autoNext: number = 0;
    //仅保留一场，现有的会直接清除
    public keepOnlyOne: boolean = true;
    //仅保留一组，现有的会直接清除
    public keepOnlyOneGroup: boolean = true;
    //模态框
    public isModal: boolean = false;
    /**战斗异常处理 */
    public handleFightAbnormal?: (uuid: string) => any;
    /**战斗frame，需实现 IBattleFrame */
    public frameClass: string = "BattleFrame";
    /**战斗frame，路径 */
    public viewPrefab: string = "battle/prefabs/view/battle_view";
    /**获取阵营战力，目前仅pve的敌人需要 */
    public getCampFightCap?: (camp: EBattleSide_Battle_Enum) => number;
    /**战斗结果页面是否显示下一关按钮 */
    public isResultShowNextBattleBtn?: (uuid: string) => boolean;
    /**战斗结果页面点击下一关按钮的处理函数 */
    public resultClickNextBattleBtnHandle?: () => any;
    /**战斗失败时是否显示变强 */
    public showStrongWay = true;
}