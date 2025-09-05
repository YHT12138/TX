import { Mathf } from "../../../../../extension/basecore/Mathf";
import { BaseComponent } from "../../../../../extension/components/BaseComponent";
const { ccclass, property } = cc._decorator;

@ccclass
export class ActView3017Line extends BaseComponent {
    
    private line: cc.Node;
    private shadow: cc.Node;
    
    onLoad(){
        this.line = this.node.getChildByName("n_line")
        this.shadow = this.node.getChildByName("n_shadow")
        this.hide();
    }

    show(){
        this.line.opacity = 255;
        this.shadow.opacity = 255;
    }

    hide(){
        this.line.opacity = 0;
        this.shadow.opacity = 0;
    }

    updateLine(a: cc.Vec3, b: cc.Vec3, c: cc.Vec3, targetHeight: number, percentLen: number = 1){
    
        let len = this.line.children[0].height * 2;
        let allTime = Math.floor(cc.Vec3.distance(a, c) / len);
        allTime = Math.max(allTime, 1);
        
        this._updateLine(a, b, c, allTime, percentLen);
        this._updateShadow(targetHeight, allTime);
    }

    _updateLine( a: cc.Vec3, b: cc.Vec3, c: cc.Vec3, allTime : number, percentLen:number){
            
        let sum = Math.floor(percentLen * allTime);
        let curTime = 0.5;
        for (let i = 0; i < sum; i++) {
            let child = this.line.children[i];
            if(!child){
                child = cc.instantiate(this.line.children[0])
                this.line.addChild(child);
            }
            let t = curTime / allTime;
            let pos = Mathf.bezier2(a, b, c, t);
            // console.log("刷新", i, t, curTime, allTime, pos.x, pos.y)
            child.position = pos;
            child.zIndex = 100 + i;
            curTime += 1;
        }

        for (let i = sum; i < this.line.children.length; i++) {
            if(i == 0) continue;
            
            let n = this.line.children[i];
            if(n){
                n.destroy()
            }
        }
    }

    _updateShadow( height : number, allTime : number){
            let t = 0.5;
        for (let i = 0; i < this.line.children.length; i++) {
            let sn = this.shadow.children[i];
            if(!sn){
                sn = cc.instantiate(this.shadow.children[0])
                this.shadow.addChild(sn);
            }
            let ch =  ((i + t) / allTime) * height;
            sn.position = this.line.children[i].position.add(cc.v3(0,-ch,0));
            sn.zIndex = i;
        }
        
        for (let i =  this.line.children.length; i <  this.shadow.children.length; i++) {
            if(i == 0) continue;
            let n = this.shadow.children[i];
            if(n){
                n.destroy()
            }
        }
    }
}