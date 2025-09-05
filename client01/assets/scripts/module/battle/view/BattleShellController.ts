import { BaseLog } from "../../../extension/log/BaseLog";
import { BattleRuntimeData } from "../vos/BattleRuntimeData";
import { IBattleShellView } from "./IBattleShellView";

export class BattleShellController extends BaseLog { 
    private _runtime: BattleRuntimeData;
    private _view: IBattleShellView;

    constructor(runtime: BattleRuntimeData){
        super();
        this._runtime = runtime
    }

    public link(view: IBattleShellView, layer: cc.Node){
        this.log(`战斗：7 BattleShellController link 类型:${this._runtime.battleType}`)
        this._view = view;
        this._runtime.setLayer(layer, true);
        this.start();
        this._view.onBattleFrameShow();
        this._runtime.focus(true);
    }

    public start(){
        if(!this._runtime.isLoaded){
            this.log(`战斗：7 BattleShellController start loading 类型:${this._runtime.battleType}`)
            this._view?.onStartLoadResources();
            this._runtime.startLoadResource(this.loadComplete.bind(this));
        }else{
            this.log(`战斗：7 BattleShellController start loaded 类型:${this._runtime.battleType}`)
            this._view?.onFinishLoadResources();
            this._runtime.start();
        }
    }
    
    public isFocus(){
        return  this._runtime.isFocus
    }

    private loadComplete(){
        this._view.onFinishLoadResources();
        this._runtime.start();
    }

    public unlink(view: IBattleShellView, layer: cc.Node){
        //会执行两次
        if(this._view){
            this.log(`战斗：9 BattleShellController unlink 类型:${this._runtime.battleType}`)
            this._runtime.focus(false);
            this._runtime.stopLoadResource();
            this._runtime.setLayer(layer, false);
            this._view.onBattleFrameHide();
            this._view = undefined;
        }
    }

    public clear(isModal: boolean){
        if(isModal || (!this._runtime.isInBattle)){
            if(this._runtime){
                this._runtime.destory();
            }
            this._runtime = undefined
        }
    }
}