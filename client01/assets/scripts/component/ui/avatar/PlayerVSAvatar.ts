import { ConstLO } from '../../../config/ConstLO';
import { JumpMgr } from '../../../core/manager/JumpMgr';
import { ResPathUtils } from '../../../core/utils/ResPathUtils';
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { GameSprite } from '../../../extension/game/GameSprite';
import { OtherPlayerInfoPanel } from '../../../module/player/OtherPlayerInfoPanel';
const { ccclass, property } = cc._decorator;

interface IPlayerVSAvatarData{
    playerID: number;
    avatar: string;
    name:string;
    fightCap:number;
    level:number;
    frame?:string;
}

@ccclass
export class PlayerVSAvatar extends BaseComponent {

    @property(cc.Label)
    PlayerName?: cc.Label = undefined;

    @property(GameSprite)
    PlayerIcon?: GameSprite = undefined;

    @property(cc.Node)
    node_img?: cc.Node = undefined;

    @property(cc.Label)
    PlayerLevel?: cc.Label = undefined;

    @property(cc.Label)
    FightsCap?: cc.Label = undefined;

    _data?: IPlayerVSAvatarData;

    _start: boolean = false;


    start() {
        this._start = true;
        this.updateWhenDataChanged();
    }

    setData(data: IPlayerVSAvatarData) {
        this._data = data;
        this.updateWhenDataChanged()
    }

    onEnable(){
        this.PlayerIcon.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    onDisable(){
        this.PlayerIcon.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    onClick(){
        if(this._data){
            JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: this._data.playerID })
        }
    }

    updateWhenDataChanged() {
        if (this._data && this._start) {
            // console.log("数据了来了" , this._data, this.haloBuff);
            if (this.PlayerIcon) {
                this.PlayerIcon.source = this._data.avatar != "" ? ResPathUtils.getShuzhiPath(this._data.avatar) : ResPathUtils.getShuzhiPath(JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0]);
            }

            if (this.PlayerName) {
                this.PlayerName.string = this._data.name
            }

            if (this.PlayerLevel) {
                this.PlayerLevel.string = this._data.level.toString()
            }
            if(this.FightsCap){
                this.FightsCap.string = this._data.fightCap.toString();
            }

            if(this.node_img){
                this.node_img.active = true;
            }
        } else {

        }
    }

    reset(){
        if (this.PlayerIcon) {
            this.PlayerIcon.source = ""
        }

        if (this.PlayerName) {
            this.PlayerName.string = ""
        }

        if (this.PlayerLevel) {
            this.PlayerLevel.string = ""
        }
        if(this.FightsCap){
            this.FightsCap.string = ""
        }

        if(this.node_img){
            this.node_img.active = false;
        }
    }
}
