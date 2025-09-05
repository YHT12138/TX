import { BaseComponent } from '../../../extension/components/BaseComponent';
const { ccclass, property } = cc._decorator;

@ccclass
export class StoryTalkComponent extends  BaseComponent{

    @property(cc.Label)
    lb_content?: cc.Label = undefined;

    private _sche = undefined;

    start() {
        // [3]
    }

    end(){

    }
    
    takl(content: string, time: number) {
        if(this._sche){
            clearTimeout(this._sche);
            this._sche = undefined;
        }
        this.lb_content.string = content;
        this._sche = setTimeout(this.end.bind(this), time * 1000);
    }

    onDestroy(){
        if(this._sche){
            clearTimeout(this._sche);
            this._sche = undefined;
        }
    }
}