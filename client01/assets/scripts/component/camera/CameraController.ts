/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-08-12 18:06:08
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-23 22:25:20
 */
import { BaseComponent } from "../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator;

@ccclass
export class CameraController extends BaseComponent {

    private _shakeTween ?: cc.Tween<cc.Node>;
    private _cameraPosition !: cc.Vec3;

    start(){
        // LogMgr.log("cc.resources", cc.resources);
        // LogMgr.log("cc.assetManager.resources", cc.assetManager.resources);
        this._cameraPosition = this.node.position.clone();
    }

    setCameraEnable(enable:boolean){
        // return this.node.getComponent(cc.Camera).enabled = enable;
    }
    
    /**
     * @description: 震动摄像机动画
     * @param time 持续时间
     * @param range 幅度(y)
     * @param decay 衰减次数
     */
    shakeCamera(time:number, range:number, count:number, decay:number)
    {
        this.clearShakeCameraTween();
    
        // console.log("shakeCamera")
    
        this._shakeTween = new cc.Tween(this.node);
        
        let offset = range;
        let fix = 1;
        this._shakeTween.to(time / count * 0.25, {position: new cc.Vec3(this._cameraPosition.x,  this._cameraPosition.y +  offset, this._cameraPosition.z)});
        for (let i = 0; i < count; i++)
        {
            this._shakeTween.to(time / count * 0.25, {position: new cc.Vec3(this._cameraPosition.x,  this._cameraPosition.y + offset * fix, this._cameraPosition.z)});
            this._shakeTween.to(time / count * 0.5, {position: new cc.Vec3(this._cameraPosition.x,  this._cameraPosition.y -offset * fix, this._cameraPosition.z)});
            fix /= decay;
            this._shakeTween.to(time / count * 0.5, {position: new cc.Vec3(this._cameraPosition.x,  this._cameraPosition.y + offset * fix, this._cameraPosition.z)});
        }
        this._shakeTween.to(time / count * 0.25, {position: new cc.Vec3(this._cameraPosition.x,  this._cameraPosition.y + 0,this._cameraPosition.z)});
        this._shakeTween.call(this.clearShakeCameraTween.bind(this));
        this._shakeTween.start();

     }
 
    /**
     * @description: 移除震动动画
     */
    public clearShakeCameraTween()
    {
        if (this._shakeTween != undefined)
        {
            this._shakeTween.stop();
            this._shakeTween = undefined;
        }
        this.node.position = this._cameraPosition;
    }
}
