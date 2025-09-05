/**
 * @description: 战斗画幅
 * @author: chenxia
 */

import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BattleMain } from "../component/BattleMain";
import { BattleFrame } from "./BattleFrame";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";


@RefClass
export class GMBattleFrame extends BattleFrame {
    protected btn_exit : GameButton;
    protected battle_main: BattleMain;

    
    protected initUI(){
        this.btn_exit = this._resBase.getComponent("btn_exit", GameButton);
        this.battle_main = this._resBase.getComponent("main", BattleMain);
        super.initUI();
    }


    //添加监听 在这里添加的监听会在界面隐藏时候移除
    public addEvents() {
        super.addEvents();
        this.btn_exit.addListener(BtnEventType.OnTouchEnd, this.battle_main.onExit, this.battle_main);
    }
    //移除监听 界面隐藏时就会调用
    public removeEvents() {
        super.removeEvents();
        this.btn_exit.removeListener(BtnEventType.OnTouchEnd, this.battle_main.onExit, this.battle_main);
    }
}