/*
 * @Author: yg
 * @Date: 2023/05/30
 * @Description: 堡垒战地图移动线组件
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { GuildFortressUtil } from "../utils/GuildFortressUtil";

const { ccclass, property } = cc._decorator;

export enum GuildFortressMapMoveLineType {
    /**敌方 */
    Enemy,
    /**友方 */
    Teammate,
    /**玩家自己 */
    Myself,
}

const LineConfig: { [type: number]: { lineImgSource: string, curPosImgSource: string, curPosImgScale: number, targetPosImgSource: string, needCurPosTween: boolean } } = {
    [GuildFortressMapMoveLineType.Enemy]: {
        lineImgSource: 'guildFortress/ui/blz_img_jiantou2',
        curPosImgSource: 'guildFortress/ui/auto/blz_img_biaojihong',
        curPosImgScale: 1,
        targetPosImgSource: 'guildFortress/ui/auto/blz_img_biaojihong',
        needCurPosTween: false,
    },
    [GuildFortressMapMoveLineType.Teammate]: {
        lineImgSource: 'guildFortress/ui/blz_img_jiantou3',
        curPosImgSource: 'guildFortress/ui/auto/blz_img_biaojilan',
        curPosImgScale: 1,
        targetPosImgSource: 'guildFortress/ui/auto/blz_img_biaojilan',
        needCurPosTween: false,
    },
    [GuildFortressMapMoveLineType.Myself]: {
        lineImgSource: 'guildFortress/ui/blz_img_jiantou3',
        curPosImgSource: 'guildFortress/ui/auto/gq_icon_feichuan1',
        curPosImgScale: 1,
        targetPosImgSource: 'guildFortress/ui/auto/blz_img_biaojilan',
        needCurPosTween: true,
    },
}

export interface IGuildFortressMapMoveLineCompData {
    originPos: cc.Vec2;
    targetPos: cc.Vec2;
    startDt: number;
    endDt: number;
    costTime: number;
    type: GuildFortressMapMoveLineType;
}

@ccclass
export class GuildFortressMapMoveLineComp extends BaseComponent {
    @property(GameSprite)
    public lineImg: GameSprite = undefined;
    @property(GameSprite)
    public curPosImg: GameSprite = undefined;
    @property(cc.Node)
    public curPosNode: cc.Node = undefined;
    @property(GameSprite)
    public targetPosImg: GameSprite = undefined;
    
    private _nodeEnable: boolean = false;

    private _data: IGuildFortressMapMoveLineCompData;
    public get data(): IGuildFortressMapMoveLineCompData {
        return this._data;
    }

    private _speed: number = 0;
    private _curHeight: number = 0;
    private _tempMoveDis: number = 0;

    private readonly Line2PoineGap = 17;

    private _frame: number = 0;

    public setData(data: IGuildFortressMapMoveLineCompData): void {
        this._data = data;
        this._updateData();
    }

    protected onEnable(): void {
        this._nodeEnable = true;
        this._frame = 0;
        this._updateData();
    }

    protected onDisable(): void {
        this._nodeEnable = false;
    }

    private _updateData(){
        if(this._nodeEnable && this._data){
            let data = this._data;
            this.node.setPosition(data.targetPos);
            this.lineImg.node.y = -this.Line2PoineGap;
            this.targetPosImg.node.y = 0;
            this._tempMoveDis = 0;
            let lenVec = new cc.Vec2();
            data.targetPos.sub(data.originPos, lenVec);
            let rotation = Math.atan2(lenVec.y, lenVec.x) * 180 / Math.PI;
            this.node.angle = rotation - 90;
            
            this._speed = lenVec.len() / data.costTime;
            let leftTime = GuildFortressUtil.getSurplusTime(this._data.endDt);
            this._curHeight = this._speed * leftTime;
            this._setHeight(this._curHeight);
    
            let config = LineConfig[data.type];
            if (config) {
                this.curPosImg.source = config.curPosImgSource;
                this.lineImg.source = config.lineImgSource;
                this.curPosImg.node.scale = config.curPosImgScale
                this.targetPosImg.source = config.targetPosImgSource;
                this.curPosImg.node.stopAllActions();
                this.curPosImg.node.position = cc.v3(0,0,0);
                if(config.needCurPosTween){
                    //上下浮动
                    this.curPosNode.angle = -this.node.angle
                    cc.tween(this.curPosImg.node).repeatForever(
                        cc.tween(this.curPosImg.node)
                        .by(0.5, { y: -10}, EaseUtils.GetEaseData(EaseType.InSine))
                        .by(0.5, { y: 10 }, EaseUtils.GetEaseData(EaseType.OutSine))
                    ).start();
                }else{
                    this.curPosNode.angle = 0
                }
            }
        }
    }
    private _setHeight(height: number): void {
        this.node.height = Math.max(height, 0);
        this.lineImg.node.height = Math.max(height - 35, 0);
        this.curPosNode.y = -this.node.height;
    }

    protected update(dt: number): void {
        if (this._speed > 0 && this._nodeEnable) {
            this._tempMoveDis += (dt * this._speed);
            if (this._frame % 2 == 0) {
                this._curHeight -= this._tempMoveDis;
                this._setHeight(this._curHeight);
                this._tempMoveDis = 0;
                if (this._curHeight <= 0) this._speed = 0;
            }
            this._frame++;
        }
    }
}