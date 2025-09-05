/*
 * @Author: jinkyle.li
 * @Date: 2022-11-01 15:51:07
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-10 17:29:36
 */

import { FishingGroundLO } from "../../../config/FishingGroundLO";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { FishingModule } from "../FishingModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class FishingGroundDataComponent extends BaseComponent {

    @property(cc.Node)
    node_select: cc.Node = undefined;

    @property(GameLabel)
    lb_progress: GameLabel = undefined;

    @property(GameLabel)
    lb_unlock: GameLabel = undefined;

    @property(cc.Label)
    lb_title: cc.Label = undefined;

    @property(GameSprite)
    img_icon: GameSprite = undefined;

    @property(GameSprite)
    img_new: GameSprite = undefined;

    @property(GameSprite)
    img_lock: GameSprite = undefined;

    private _cfg: FishingGroundLO;

    public set data(cfg: FishingGroundLO) {
        this._cfg = cfg;
        this.lb_title.string = cfg.name
        this.img_icon.source = `${cfg.icon}`
        this.node_select.active = cfg.id == FishingModule.Ins.fishingInfo.sceneId
        // let totalRecord = 0
        // let doneRecord = 0
        // FishHandbookLO.store.foreach((code, value) => {
        //     if (value.chapterId == this._cfg.id) {
        //         totalRecord++
        //         if (FishingModule.Ins.fishingInfo.handbookRecord.indexOf(code) != -1) {
        //             doneRecord++
        //         }
        //     }
        // })
        // this.lb_progress.string = `收集进度: ${doneRecord}/${totalRecord}`
        let { curValue, maxValue } = FishingModule.Ins.getHandBookProgressValueByChapterCode(cfg.id);
        this.lb_progress.string = i18n`收集进度: ${curValue}/${maxValue}`
        if ( curValue < maxValue ) {
            this.lb_progress.node.color = cc.color(255, 110, 110);
        }else{
            this.lb_progress.node.color = cc.color(51, 198, 207);
        }
        this.lb_unlock.node.active = this.img_lock.node.active = cfg.unlockLevel > FishingModule.Ins.fishingInfo.fishingLevel
        this.lb_progress.node.active = !this.lb_unlock.node.active
        this.lb_unlock.string = i18n`画师${cfg.unlockLevel}级后解锁`
        this.img_new.node.active = FishingModule.Ins.goundEnterCache.indexOf(this._cfg.id) == -1 && this._cfg.unlockLevel <= FishingModule.Ins.fishingInfo.fishingLevel && this._cfg.unlockLevel > 0
    }

    public refresh() {
        this.data = this._cfg;
    }

    public get data() {
        return this._cfg
    }
}
