import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { MonsterItemComp } from "./MonsterItemComp";
import { TrapCardItemCompData } from "./TrapCardItemComp";




const { ccclass, property } = cc._decorator;
/**
 * 陷阱大师陷阱
 */
@ccclass
export class TrapItemComp extends cc.Component {

    @property(GameSpine)
    spine: GameSpine = null;


    //攻击间隔
    private attackInterval: number = 2;

    private _isCanUse: boolean = false;

    private _curPassTime: number = 0;


    private fun: Function = undefined;


    setFun(cb: Function) {
        this.fun = cb;
    }

    private _data: TrapCardItemCompData = undefined;
    get data() {
        return this._data
    }

    set data(value: TrapCardItemCompData) {
        this._data = value;
        this.spine.qualityLevel = MODEL_QUALITY.LOW;
        this.spine.source = this._data.module;
        this.spine.node.scaleY = 0.15;
        this.spine.node.scaleX = -0.15
        this.spine.play(ROLE_ACTION.DJ, true, true);
        this.spine.setCompleteListener(null);
        this._isCanUse = true;
        this.spine.timeScale = 1;
        this.attackInterval = value.attSpanTime;

    }

    private resetData() {
        this.fun = undefined;
        this.spine.setCompleteListener(null);

        this._isCanUse = false;
    }

    protected update(dt: number): void {
        if (this._isCanUse) {
            this._curPassTime += dt;
            if (this._curPassTime >= this.attackInterval) {
                //检测函数
                if (this.fun) {
                    this.fun(this);
                }
            }
        }
    }


    /**
     * 
     * @param obj 攻击对象
     */
    public attackFun(obj: cc.Node) {
        this._curPassTime = 0;
        this.spine.play(ROLE_ACTION.GJ, false, true);
        this.spine.timeScale = 2.3;

        //转向；

        let myX = this.node.x;
        let objX = obj.x;
        if (myX > objX) {
            this.spine.node.scaleX = -0.15
        }
        else {
            this.spine.node.scaleX = 0.15
        }
        this.spine.setCompleteListener(() => {
            this.spine.setCompleteListener(null);
            if (obj && obj.isValid) {
                let objCom = obj.getComponent(MonsterItemComp);
                if (objCom) {
                    objCom.damage((this._data.damage ?? 25));
                }
            }
            this.spine.play(ROLE_ACTION.DJ, true, true);
            this.spine.timeScale = 1;
        })
    }

    protected onDisable(): void {
        this.resetData();
    }

    protected onEnable(): void {


    }

    public onGameStop() {
        this._isCanUse = false;

    }

    public onGameContinue() {
        this._isCanUse = true;

    }

}
