/**地图界面英雄itemcomp */
import { BaseItem } from "../../component/ui/item/BaseItem";
import { IListItem } from "../../component/ui/list/ListView";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { GrayEffect } from "../../extension/components/GrayEffect";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { AbyssMazeHeroInfo_AbyssMazeHero_S2C } from "../../proxy/proto/AbyssMazeHeroProto";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import ActView337DamageComp from "../activity/view/chess/ActView337DamageComp";
import { IEntityData } from "../common/entites/base/IEntityData";
import { MineClearanceModule } from "./MineClearanceModule";



const { ccclass, property } = cc._decorator;

export interface GameHeroItemCompData {
    /**英雄数据 */
    hero: AbyssMazeHeroInfo_AbyssMazeHero_S2C


}

@ccclass
export class GameHeroItemComp extends BaseComponent implements IListItem {
    public index: number;

    @property(GameSprite)
    onPos: GameSprite = undefined;

    @property(cc.Node)
    baseItemNode: cc.Node = undefined;

    @property(cc.Node)
    empty: cc.Node = undefined;

    @property(cc.Node)
    mainNode: cc.Node = undefined;

    @property(GrayEffect)
    grayEffect: GrayEffect = undefined;

    @property(cc.ProgressBar)
    ProgressBar: cc.ProgressBar = undefined;


    @property(cc.Label)
    fakeLevel: cc.Label = undefined;

    @property(GameSpine)//用于播放死亡或者复活特效
    heroSpine: GameSpine = undefined;

    @property(cc.Node)//用于播放死亡或者复活特效
    damageNode: cc.Node = undefined;

    private _data: GameHeroItemCompData;


    private _timeout: NodeJS.Timeout = undefined

    set data(data: GameHeroItemCompData) {
        this._data = data;
        if (data.hero) {
            let comp = this.baseItemNode.getComponent(BaseItem)
            comp.isShowNumLabel = false;
            comp.isShowNameLabel = false;
            if (this.fakeLevel)
                this.fakeLevel.string = String(data.hero.hero.level)

            comp.touchEnable = false
            let info: IEntityData = {
                type: EEntityType_Common_Enum.EEntityTypeHero,
                code: data.hero.hero.code,
                uuid: data.hero.hero.uuid,
                originData: data.hero.hero
            }
            comp.data = info
            let max = data.hero.hero.attr.getValue(2)
            let max1 = GeneralConfig.getAttrValue(2, max);
            this.ProgressBar.progress = data.hero.bloodvolume / max1
            this.grayEffect.enabled = !data.hero.isAlive
            let opacity = 0
            if (!data.hero.isAlive) {
                this.onPos.source = 'MineClearance/ui/auto/sy_img_yizhenwang'
                opacity = 255
            }
            // else {
            //     // this.onPos.source = 'MineClearance/ui/auto/jspy_icon_ysz'
            // }
            this.empty.opacity = 0
            this.mainNode.opacity = 255
            this.onPos.node.opacity = opacity
        }
        else {
            this.empty.opacity = 255
            this.mainNode.opacity = 0
            this.onPos.node.opacity = 0
        }

    }

    get data() {
        return this._data
    }

    /**
     * 
     * @param type 传入1播放死亡特效，传2播放复活动画
     */
    playSpine(type: number) {
        if(type==1){
            return
        }
        if (this.heroSpine) {
            this.heroSpine.node.active = true
            let name = ''
            if (type == 1) {
                name = 'ui_shenyuanmigong_sw'
            }
            else if (type == 2) {
                name = 'ui_shenyuanmigong_fh'
            }
            this.heroSpine.source = `MineClearance/spine/${name}/${name}`
            this.heroSpine.setCompleteListener(() => {
                this.heroSpine.node.active = false
                this.heroSpine.setCompleteListener(null)
            })
            this.heroSpine.play(name, false, true)

        }
    }

    /**隐藏模型 */
    hideModel() {
        this.node.active = false
    }
    showModule() {
        this.node.active = true
        if (this.fakeLevel && this._data && this._data.hero) {
            this.fakeLevel.string = String(this._data.hero.hero.level)
        }
    }


    onEnable() {
        if (this.damageNode) {
            this.damageNode.active = false
        }
    }

    onDisable() {
        if (this.heroSpine) {
            this.heroSpine.node.active = false
            this.heroSpine.setCompleteListener(null)
        }
        this.node.stopAllActions()
        this.stopTimer()
        if (this.damageNode) {
            this.damageNode.active = false
        }
    }



    //扣血并且抖动
    damage() {
        this.stopTimer()
        this._timeout = setTimeout(() => {
            let x = this.node.x; let y = this.node.y;
            let offset = 10;
            let action = cc.repeat((
                cc.sequence(
                    cc.moveTo(0.018, cc.v2(x + (5 + offset), y + (offset + 7))),
                    cc.moveTo(0.018, cc.v2(x - (6 + offset), y + (offset + 7))),
                    cc.moveTo(0.018, cc.v2(x - (13 + offset), y + (offset + 3))),
                    cc.moveTo(0.018, cc.v2(x + (3 + offset), y - (6 + offset))),
                    cc.moveTo(0.018, cc.v2(x - (5 + offset), y + (offset + 5))),
                    cc.moveTo(0.018, cc.v2(x + (2 + offset), y - (8 + offset))),
                    cc.moveTo(0.018, cc.v2(x - (8 + offset), y - (10 + offset))),
                    cc.moveTo(0.018, cc.v2(x + (3 + offset), y + (offset + 10))),
                    cc.moveTo(0.018, cc.v2(x + (0 + offset), y + (offset + 0))),
                    cc.moveTo(0.018, cc.v2(x, y))
                )
            ), 1)
            this.node.runAction(action);
            let num = MineClearanceModule.Ins.mazeBloodNum;

            let a = PoolMgr.Ins.impl(ActView337DamageComp)
            a.init(this.damageNode)
            let needData = {
                posy: 50,
                fontColor: 'ff6745',
                fontSize: 35
            }
            a.setNum(0, -num, this.node,needData)

        }, 400)
    }


    stopTimer() {
        if (this._timeout) {
            clearInterval(this._timeout);
            this._timeout = undefined
        }
    }

}