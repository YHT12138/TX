import { GameLabel } from "../../../extension/game/GameLabel";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import {ActViewZCM} from "../view/ActViewZCM";


const {ccclass, property} = cc._decorator;

@ccclass
export default class NewClass extends cc.Component {

    public updateView(arg?: any): void {
        
    }

    private updateNum(date: number, date1: number, handler: () => void): void {
        let newNum = date;
        let oriNum = date1;

        let i = 0;
        while (oriNum > 0 || newNum > 0) {
            
            let before = oriNum%10;
            let after = newNum%10;

            if (oriNum > 0) {
                oriNum = (oriNum - before)/10;
            }
            if (newNum > 0) {
                newNum = (newNum - after)/10;
            }

            let dif = 100*(after - before);
            let pos = new cc.Vec3(0, dif, 0)
            if (oriNum > 0 || newNum > 0) {
                cc.tween(this.node.children[i])
                .by(1, { position : pos})
                .start();
            }else{
                cc.tween(this.node.children[i])
                .by(1, { position : pos})
                .call(()=>{
                    handler();
                })
                .start();
            }
            i++;
        }
    }

    public init(num, num1, length, handler: () => void) {
        if (num1 == 0) {
            for (let i = 0; i < length; i++) {
                let pos = new cc.Vec3(0, 40, 0)
                this.node.children[i].position = pos;
            }
        }

        if (num) {
            this.updateNum(num, num1, handler);
        }
    }
}
