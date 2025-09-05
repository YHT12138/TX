import { Fsm } from '../../../extension/fsm/Fsm';
import { GameSpine } from '../../../extension/game/GameSpine';
import { BattleUpdateFlowFlag } from '../define/BattleClientDef';
import { BattleBaseModel } from './BattleBaseModel';
const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleSummonerModel")
export class BattleSummonerModel extends BattleBaseModel{

    @property(GameSpine)
    model : GameSpine = undefined;

    _skillCode: number = 0;

    _code: number = -1;

    _fsm: Fsm;
    
    onLoad() {
        super.onLoad();
        this._fsm = this.node.getComponent(Fsm);
    }


    onDataChanged() {
        // let forceUpdate = this.updateModel();
        this.updatePosition();
    }



    private updatePosition() {
        if (this._data.updateFlag & BattleUpdateFlowFlag.POSITION) {
            this.node.setPosition(this._data.pos)
            this.node.zIndex = 1000 - this._data.pos.y;
            this._data.updateFlag &= ~BattleUpdateFlowFlag.POSITION;
        }
    }

    //fsm相关 后面在抽象出实现
    outFSMStatus() {
        this._fsm.playerOneCallback()
    }

    intoFSMStatus(target: Fsm, params: any[]) {
        // console.log("intoFSMStatus", params[1], params[2])
        if (params.length > 1 && params[1] != "") {
            this.playArction(params[1], false, params[2] || 0)
        } else {
            this.outFSMStatus();
        }
    }

    private _lastAction = ""
    private _curTrackEntryName;
    playArction(name: string, isLoop: boolean = false, mix: number = 0) {   
        if(this.isBackground){
            this._lastAction = name;
            return ;
        }

        this._curTrackEntryName = name;
        // this.model.play(name, false, true, 0);
        // console.log("name", this._data?.entityId, name);

    }

    yellSkill( skillID: number) {
        // this.effect.enabled = false;
    }

    protected onTimeScaleChanged(){
        // this.model.timeScale = this._timeScale;
        // let ret = this._fsm.getMixInfo();
        // for (let i = 0; i < ret.length; i++) {
            // let d = ret[i];
            // this.model.setMix(d.from, d.to, d.mix / this._timeScale);
        // }
    }
    
    reset() {
        // this._timeScale = 1;
        // this._code = -1;
        // this._upcd = 1;
        // this._curTrackEntryName = "";
    }

    play() {};
    
    pause() {};
    
    playComplete(a) {
        if(a && a.animation && this._curTrackEntryName != ""){
            if(a.animation.name == this._curTrackEntryName){
                this.outFSMStatus();
            }
        }else{
            this.outFSMStatus()
        }
    }


    private _loadComplete: boolean = false;

    completeHandler() {
        this._loadComplete = true;
        let scale = this._data.modelScale;
        let FIX_SCALE = scale * this._data.scale;

        let born_root = this.model.findBone("root") as sp.spine.Bone;
        let scaleYRoot = 1;
        if (born_root) {
            scaleYRoot = born_root.scaleY
        }
        // this.node.setContentSize(90 * this._data.scale, topY * this._data.scale);


        if(this.isBackground){
            this.model.enabled = false;
        }else{
            this.model.enabled = true;
        }


        this.setTimeScale(this._timeScale);
    }

    onBackgroundChanged(){
        if(!this.isBackground){
            // this.model.enabled = true;
            if(this._lastAction != ""){
                this.playArction(this._lastAction);
                this._lastAction = ""
            }
        }else{
            // this.model.enabled = false;
        }
    }

    onEnter() {
    }

    onExit() {
        this._fsm.clearListeners();

    }

    onDestroy() {
        
    }

}