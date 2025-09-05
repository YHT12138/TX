/**
 * @description: 喊技能
 * @author: Zeros
 */
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { PlaySoundBtNodeVo } from "../../data/action/PlaySoundBtNodeVo";
import { AudioMgr } from "../../../../extension/audio/AudioMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { AgentConfig } from "../../../../AgentConfig";


@RefClass
export class PlaySoundBtNodeParser extends ActionBtNodeParser<PlaySoundBtNodeVo>
{
    public doActionOnce(){
        if (this._data.Sound != null && this._data.Sound.length > 0){
            this.blackboard.playSound(this._data.Sound);
        }
        this._duration = this._data.Duration;
    };
}