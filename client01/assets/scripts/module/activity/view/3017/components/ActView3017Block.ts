import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { ActView3017Ball } from "./ActView3017Ball";


const { ccclass, property } = cc._decorator;


@ccclass
export class ActView3017Block extends BaseComponent {

    watch( ball: ActView3017Ball , dt: number): boolean{
        return false;
    }
}