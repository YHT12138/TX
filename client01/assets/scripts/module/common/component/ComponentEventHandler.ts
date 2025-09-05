import { ComponentListener } from "../../../extension/eventListener/ComponentListener";
import { ComponentEventHandlerEvent } from "../types/ComponentEventHandlerEvent";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-08-17 10:49:43
 * @LastEditors: yf
 * @LastEditTime: 2022-08-17 10:56:56
 */
const { ccclass, property } = cc._decorator
@ccclass
export class ComponentEventHandler extends ComponentListener<ComponentEventHandlerEvent, ComponentEventHandler> {


    dispatchEvent_id1() {
        this.dispatchEvent(ComponentEventHandlerEvent.Event1)
    }

    dispatchEvent_id2() {
        this.dispatchEvent(ComponentEventHandlerEvent.Event2)
    }

}