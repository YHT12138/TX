

import { ComponentListener } from '../eventListener/ComponentListener';
import { LogMgr } from '../log/LogMgr';
import { FsmType } from './FsmType';
const { ccclass, property } = cc._decorator;

@ccclass('FsmStatus')
class FsmStatus {
    @property(cc.String)
    name: string = "";

    @property(cc.Boolean)
    loop : boolean = false;

    @property(cc.Boolean)
    canBreakOff : boolean = true;

    @property(cc.String)
    parasm: string = "";
}

@ccclass('FsmLink')
class FsmLink {

    @property(cc.String)
    from: string = "";

    @property(cc.String)
    to : string= "";

    @property(cc.String)
    tigger: string = "";

    @property(cc.Float)
    mix: number = 0;
}

@ccclass
export class Fsm extends ComponentListener<FsmType, Fsm> {
  
    @property([FsmStatus])
    status: FsmStatus[] =[];

    @property([FsmLink])
    links :FsmLink[]= [];

    @property(cc.String)
    startStatus : string = "daiji";

    curStatus !: FsmStatus;
    tiggerTag: string = "";
    nextMix: number = 0;

    playing: boolean = false; //状态数据

    valid : boolean = true; //卡状态导致无效

    private _resetFlag = true;

    // private _mixInfo = {}

    protected onEnable(): void {
        this.init();
        this.doNext()
    }

    protected onDisable(): void {
        this.clear();
    }

    protected init(): void {

        if(!this.curStatus || this.curStatus.name != this.startStatus){

            // this._mixInfo = {};
            // for (let i = 0; i < this.links.length; i++) {
            //     let d = this.links[i];
            //     if(d.mix > 0){
            //         let info1 = this.getStatusConfig(d.from);
            //         let info2 = this.getStatusConfig(d.to);
            //         if(!this._mixInfo[info1.parasm]){
            //             this._mixInfo[info1.parasm] = {}
            //         }
            //         this._mixInfo[info1.parasm][info2.parasm] = d.mix;
            //     }
            // }
            
            let start = this.getStatusConfig(this.startStatus)
            if(!start){
                LogMgr.logError("初始状态无效");
                return
            }
            this.curStatus = start
            this.dispatchEvent(FsmType.InState, this.curStatus.name, this.curStatus.parasm, 0);
            this._resetFlag = true;
        }
    }

    public getMixInfo(){
        let ret = []
        for (let i = 0; i < this.links.length; i++) {
            let d = this.links[i];
            if(d.mix > 0){
                let info1 = this.getStatusConfig(d.from);
                let info2 = this.getStatusConfig(d.to);
                ret.push({
                    from: info1.parasm,
                    to: info2.parasm,
                    mix: d.mix,
                })
            }
        }
        return ret
    }

    getStatusConfig(statusTag: string): FsmStatus| undefined{
        for(let i = 0; i < this.status.length; i ++){
            let statusInfo = this.status[i]
            if(statusInfo.name == statusTag){
                return statusInfo;
            }
        }
    }

    setStatus(statusTag : string, mix: number){
        let status = this.getStatusConfig(statusTag);
        if(status){
            this.intoStatus(status, mix)
            this.valid = true;
        }else{
            this.valid = false;
        }
    }

    intoStatus(status : FsmStatus, mix: number){
        // LogMgr.log("fsm into status", status.name, this.tiggerTag)
        this.curStatus = status;
        this.playing = true;
        this.dispatchEvent(FsmType.InState, status.name, status.parasm, mix);
    }

    //外部通知
    public playerOneCallback(){
        this.playing = false;
    }

    outStatus(status:FsmStatus){
        //nothing
        // LogMgr.log("fsm out status", status.name)
    }

    searchLink(from: string,  tiggerTag:string){
        // LogMgr.log("fsm searchLink",  from, tiggerTag);
        for(let i = 0; i < this.links.length; i ++){
            let linkInfo = this.links[i]
            if((linkInfo.from == from || linkInfo.from == 'any' )&& linkInfo.tigger == tiggerTag){
                // LogMgr.log("fsm change 1", linkInfo.from, " to ", linkInfo.to, " by ", linkInfo.tigger.toString())
                return linkInfo;
            }
        }
        for(let i = 0; i < this.links.length; i ++){
            let linkInfo = this.links[i]
            if((linkInfo.from == from || linkInfo.from == 'any' ) && linkInfo.tigger == ""){
                // LogMgr.log("fsm searchLink 2", linkInfo.from, " or any to ", linkInfo.to, " by ", linkInfo.tigger.toString())
                return linkInfo;
            }
        }
    }

    tigger(tiggerTag:string, mix : number = 0){
        this.tiggerTag = tiggerTag;
        this.nextMix = mix;
        this.valid = true;
    }

    doLink(link : FsmLink){
        // LogMgr.log("fsm change ", link.from, " to ", link.to, " by ", link.tigger.toString())
        this.tiggerTag = ""
        //直接进入状态
        this.outStatus(this.curStatus)
        let mix = this.nextMix == undefined ? link.mix : this.nextMix;
        this.nextMix = undefined
        this.setStatus(link.to, mix);
    }

    doNext(){
        let link = this.searchLink(this.curStatus?.name, this.tiggerTag);

        if(!link){
            LogMgr.log("状态异常，初始状态无转移", this.curStatus?.name.toString(), ">", this.tiggerTag);
            this.valid = false;
            this.tiggerTag = ""
            return ;
        }
        this.doLink(link);
    }

    update (deltaTime: number) {

        //优先级高
        if(this.tiggerTag != "" && this.curStatus?.canBreakOff.valueOf() == true)
        {
            //TODO 特殊处理
            if(this.tiggerTag == "hit" && this.curStatus){
                if(this.curStatus.name == "attack" || this.curStatus.name == "jineng"|| this.curStatus.name == "gongji"){
                    this.tiggerTag = ""
                    return 
                }
            }

            if(this.tiggerTag == "idle" && this.curStatus){
                if(this.curStatus.name == "daiji" && !this._resetFlag){
                    this.tiggerTag = ""
                    return 
                }
                this._resetFlag = false;
            }

            //存在待转移
            this.doNext()
            this.tiggerTag = ""
            return
        }

        if(this.playing) {
            return ;
        }

        if(this.tiggerTag != "") {
            //存在待转移
            this.doNext()
            this.tiggerTag = ""
        }else{
            if(this.valid){
                if(!this.curStatus.loop.valueOf()){
                    this.doNext()
                }else{
                    this.intoStatus(this.curStatus, 0)
                }
            }
        }
    }

    public reset(): void {
        this.valid = true;
        this.init()
    }

    public clear(): void{
        this.curStatus = undefined
        this.tiggerTag = ""
        this.valid = true;
    }
}
