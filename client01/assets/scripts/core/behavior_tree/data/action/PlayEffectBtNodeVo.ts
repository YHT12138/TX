import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";
import { EffectPositionBtType } from "../../types/EffectPositionBtType";
import { EffectLayerBtType } from "../../types/EffectLayerBtType";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { List } from "../../../../extension/basecore/List";
import { BattlePathUtils } from "../../../../module/battle/utils/BattlePathUtils";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class PlayEffectBtNodeVo extends BaseActionBtNodeVo
{
    //特效路径
    public EffectPath:string;
    //特效名称
    public EffectName:string;
    //特效所在层级
    public EffectLayerType:EffectLayerBtType;
    //特效偏移位置
    public EffectOffset:cc.Vec3;
    //位置类型
    public PositionType:EffectPositionBtType;
    //旋转
    public Rotate:number;
    //缩放
    public Scale:number;
    //特效翻转
    public FlipX : boolean;
    //
    public FlipY : boolean;
    //播放速率
    public SpeedRate:number;
    //音效
    public Sound:string;

    public collectRes(outlist : List<string>){
        if(this.EffectPath && this.EffectPath != ""){
            outlist.push(BattlePathUtils.getSkillEffectPath(this.EffectPath));
        }
    };

}