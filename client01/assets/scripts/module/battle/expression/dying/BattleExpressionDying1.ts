/**
 * @description: 死亡表现
 * @author: chenxia
 */
import { EffectManager } from "../../../../core/behavior_tree/componets/effect/EffectManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { RandomUtils } from "../../../../extension/utils/RandomUtils";
import { EBuffType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleEntityModel } from "../../component/BattleEntityModel";
import { BuffData } from "../../data/BattleDataDefine";
import { BattleUpdateFlowFlag, BATTLE_DEFAULT_TIME_SCALE } from "../../define/BattleClientDef";
import { BaseBattleExpressionDying } from "./BaseBattleExpressionDying";
 
//击飞 
@RefClass 
export class BattleExpressionDying1  extends BaseBattleExpressionDying {

    private _playEffetCD : number = 0.5;
    private target: BattleEntityModel;
    private node: cc.Node;

    initAndPlay(target: BattleEntityModel , effectMgr: EffectManager): void {
        super.initAndPlay(target, effectMgr);

        this.target = target;
        this.node = undefined;

        //复活
        let buffs = target._data.buffs;
        let willBlessing = false;
        for (let index = 0; index < buffs.length; index++) {
            let buff = buffs[index];
            if(buff.type == EBuffType_Battle_Enum.Blessing){
                //复活
                willBlessing = true;
                break;
            }
            
        }

        if(willBlessing){
            target._fsm.tigger("die");
            this.play();
            this._playEffetCD = 0.5;
            if(this.target.getUIInfo()){
                this.target.getUIInfo().playDieAnimation();
            }

        }else{
            this.node = target.node;
            target.playArction("shouji");
            target._buffMgr.clear();
            target._data.updateFlag |= BattleUpdateFlowFlag.BUFF;
            target._data.buffs.clear();
            this._playEffetCD = -1;
            if(this.target.getUIInfo()){
                this.target.getUIInfo().node.opacity = 0;
            }
            this.playFunnyDie();
            this.play();
        }
    }

    //飞行速度
    private _flySpeed:number = 50;
    //旋转速度
    private _rotateSpeed:number = 20;
    //当前向量
    private _dir:cc.Vec3 = cc.v3();
    //右墙法线向量，用于反射计算
    private _rightWall:cc.Vec3 = cc.v3(1,0);
    //左墙法线向量，用于反射计算
    private _leftWall:cc.Vec3 = cc.v3(-1,0);
    //缩放范围
    private _dieScale:number = 0.4;
    //移动目标，用于计算距离
    private _toY:number = 0;
    //最大距离
    private _maxDistance:number = 0;
    //屏幕范围
    private _area:cc.Rect;

    private playFunnyDie() {
        
        if(this.node){
            this._area = cc.rect(-UIMgr.Ins.canvasSize.x * 0.5, -UIMgr.Ins.canvasSize.y * 0.5, UIMgr.Ins.canvasSize.x, UIMgr.Ins.canvasSize.y);
            //先暂时用个偏移的方式改变旋转中心点
            this.target.model.node.y = -70;
            //初始化飞行速度
            this._flySpeed = RandomUtils.getRandomInt(900,1300);
            //初始化旋转速度
            this._rotateSpeed = this._flySpeed * 1.3;
            //角度
            let angle = RandomUtils.getRandomInt(25, 60) * RandomUtils.getPlusOrMinus();
            this._toY = angle > 0 ? this._area.yMin : this._area.yMax;
            this._maxDistance = Math.abs(this._toY - this.target.node.position.y);
    
            let radians = angle * Math.PI / 180;
            //向量
            this._dir = cc.v3(Math.cos(radians), Math.sin(radians));
            this.target.hitColorFade();
        }
    }

    /**
     * @description: 
     * @param {cc} v 入射向量
     * @param {cc} n 法线向量
     */    
    private getReflectedDir(v:cc.Vec3, n:cc.Vec3):cc.Vec3 {
        let c2 = v.sub(n.mul(2 * cc.Vec3.dot(v, n)));
        return c2;
    }


    update(dt: number): void {
        if(this.playing && !this.isCompleted){
            if( this.node){
                this.onCoinUpdate(dt);
            }

            if(this._playEffetCD > 0){
                this._playEffetCD -= dt * this.timeScale;

                if(this._playEffetCD <= 0){
                    let data = this.target._data;
                    let buff = new BuffData({type: 10000, xId: 10000});
                    data.updateFlag |= BattleUpdateFlowFlag.BUFF;
                    data.buffs.push(buff);
                    this.target.onDataChanged();
                }
                
            }
        }
    }

    public onCoinUpdate(deltaTime:number) {
        if (this.node.y < this._area.yMin || this.node.y > this._area.yMax) {
            this.node.active = false;
            this.isCompleted = true;
            return;
        }

        if (this.node.x > this._area.xMax) {
            //超出右则，改变方向
            this._dir = this.getReflectedDir(this._dir, this._rightWall);
        } else if (this.node.x < this._area.xMin) {
            //超出左则，改变方向
            this._dir = this.getReflectedDir(this._dir, this._leftWall);
        }

        //计算旋转
        this.node.angle -= deltaTime * this._rotateSpeed * this.timeScale / BATTLE_DEFAULT_TIME_SCALE;
        //移动完成比例
        let distanceRate = 1 - (Math.abs(this._toY - this.node.position.y) / this._maxDistance);
        //计算缩放
        this.node.scale = 1 + distanceRate * this._dieScale * (this._toY > 0 ? -1 : 1);
        //位移
        this.node.position = this.node.position.add(this._dir.mul(deltaTime * this._flySpeed * this.timeScale / BATTLE_DEFAULT_TIME_SCALE));
        // LogMgr.log("move to: ", this.node.position.x, this.node.position.y, "  scale: ", this.node.scale, distanceRate);
    }

    reset(): void {
        this.target = undefined;
        this.node = undefined;
        super.reset();
    }

    clear(): void {
        
        this.target = undefined;
        this.node = undefined;
        super.clear();
    }
}