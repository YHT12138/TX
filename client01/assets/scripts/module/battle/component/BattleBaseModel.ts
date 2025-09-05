import { BaseComponent } from '../../../extension/components/BaseComponent';
import { EffectManager } from '../../../core/behavior_tree/componets/effect/EffectManager';
import { IBTPlayerObjts } from '../../../core/behavior_tree/componets/render/IBTPlayerObj';
import { NodeObjectType } from '../../../core/pool/NodeObjectType';
import { BattleEntityData } from '../data/BattleDataDefine';

const { ccclass, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleBaseModel")
export class BattleBaseModel extends BaseComponent implements IBTPlayerObjts {

    _data: BattleEntityData;

    _nodeEnable: boolean = false;

    _timeScale: number = 1;

    onLoad() {
        this._nodeEnable = false;
    }

    initWithUILayer(layer: cc.Node) {};

    setData(data: BattleEntityData) {
        this._data = data;
        this.updateWhenDataChanged();
    }

    getData(): BattleEntityData {
        return this._data;
    }
    
    private _isBackground: boolean = false;
	public set isBackground(value: boolean) {
        if(this._isBackground != value){
            this._isBackground = value;
            this.onBackgroundChanged();
        }
	}
	public get isBackground(): boolean {
		return this._isBackground;
	}

    onEnable() {
        this._nodeEnable = true;
        this.onEnter();
        this.updateWhenDataChanged();
    }

    private updateWhenDataChanged(){
        if(this._data && this._nodeEnable){
            this.onDataChanged();
        }
    }

    onDisable() {
        this.onExit();
        this._nodeEnable = false;
    }

    setTimeScale(value: number) {
        this._timeScale = value;
        this.onTimeScaleChanged();
    }

    tigger(tigger: string, timeScale: number = 1, timeScaleReset?: boolean, mix?: number){}
    
    playHit(tigger: string, timeScale: number = 1, timeScaleReset?: boolean, mix?: number){}

    playDying(effectMgr: EffectManager) {};

    playArction(name: string, isLoop: boolean = false, mix: number = 0, timeScale :number = 1, timeScaleReset: number = 1) {}

    playRevived(){};
    
    clear() {};

    reset() {};

    play() {};
    
    pause() {};

    protected onEnter(){};
    protected onExit(){};
    protected onBackgroundChanged(){}
    protected onTimeScaleChanged(){}
    protected onDataChanged(){};

}