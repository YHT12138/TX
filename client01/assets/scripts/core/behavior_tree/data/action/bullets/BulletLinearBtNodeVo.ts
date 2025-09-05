/**
 * @description: 
 * @author: Zeros
 */
import { BulletFaceTargetBtType } from "../../../types/BulletFaceTargetBtType";
import { EffectLayerBtType } from "../../../types/EffectLayerBtType";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseBulletBtNodeVo } from "./BaseBulletBtNodeVo";
import { List } from "../../../../../extension/basecore/List";
import { BattlePathUtils } from "../../../../../module/battle/utils/BattlePathUtils";
// import { EaseType } from "../../../../Framework/view/types/EaseType";

/**
 * @description: 
 * @author: Zeros
 */
 @RefClass
export class BulletLinearBtNodeVo extends BaseBulletBtNodeVo
{
    //子弹效果路径
    public BulletEffectPath:string;
    //
    public BulletEffectName:string;
    //特效所在层级
    public BulletEffectLayerType:EffectLayerBtType;
    //子弹速度
    public Speed:number;
    //子弹特效起始偏移位置
    public BulletStartOffset:cc.Vec3;
    //子弹起始偏移位置相对的目标
    public BulletStartFaceTargetType:BulletFaceTargetBtType;
    //子弹特效结束偏移位置
    public BulletEndOffset:cc.Vec3;
    //子弹结束偏移位置相对的目标
    public BulletEndFaceTargetType:BulletFaceTargetBtType;
    //子弹特效缩放比例
    public BulletEffectScale:number;
    //子弹特效长度
    public BulletEffectLenth:number;
    //子弹播放速率
    public BulletSpeedRate:number;
    //是否抛物线
    public IsParabola : boolean;
    //抛物线高度
    public ParabolaHeight : number;
    //缓动类型
    // public Ease:EaseType;
    public Ease:number;
    //贝塞尔曲线
    public IsBezier:boolean;
    //贝塞尔曲线的第三个偏移点
    public BezierOffset:cc.Vec3;
    //随机范围的贝塞尔曲线  
    public IsRandomBezier:boolean;
    //贝塞尔曲线的随机偏移范围
    public BezierRandomOffset:cc.Vec3;
    //子弹音效
    public BulletSound:string;

    public collectRes(outlist : List<string>){
        super.collectRes(outlist);
        if(this.BulletEffectPath && this.BulletEffectPath != ""){
            outlist.push(BattlePathUtils.getSkillEffectPath(this.BulletEffectPath));
        }
    };
}