/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-06-27 10:25:05
 * @LastEditors: yf
 * @LastEditTime: 2023-08-08 15:50:16
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { AvatarLO } from "../../../config/AvatarLO";
import { HeroAltarOpenConsLO } from "../../../config/HeroAltarOpenConsLO";
import { HeroLO } from "../../../config/HeroLO";
import { ItemLO } from "../../../config/ItemLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroAltarProxy } from "../../../proxy/proxy/HeroAltarProxy";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonTipsDialog } from "../../common/view/CommonTipsDialog";
import { HeroModule } from "../../hero/HeroModule";
import { HeroAltarModule } from "../HeroAltarModule";
import { HeroAltarSelectView } from "../views/HeroAltarSelectView";

const { ccclass, property } = cc._decorator;

export interface HeroAltarItemData {
    uuid: string,
    locked: boolean,
    index: number,
    maxUnlockIndex: number,
}

@ccclass
export class HeroAltarItemComponent extends ListItemRenderComponent<HeroAltarItemData>{
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(GameSprite)
    public img_state: GameSprite = undefined;
    @property(GameLabel)
    public lb_heroName: GameLabel = undefined;

    @property(GameSprite)
    public img_cost: GameSprite = undefined;
    @property(GameLabel)
    public lb_cost: GameLabel = undefined;

    private base_item_plus: BaseItem

    private _tween: cc.Tween
    dataChanged() {
        if (!this.base_item_plus) {
            this.base_item_plus = this.baseItemNode.getComponent(BaseItem)
        }
        if (this._tween) {
            this._tween.stop()
        }
        this.img_state.node.opacity = 255
        this.lb_cost.node.parent.active = false
        if (this.data.uuid) {
            this.base_item_plus.node.active = true
            this.base_item_plus.data = {
                type: EEntityType_Common_Enum.EEntityTypeHero,
                code: 0,
                uuid: this.data.uuid
            }
            let info = HeroModule.Ins.getHero(this.data.uuid)
            if (info.pos) {
                this.img_state.source = `hero/ui/subView/jspy_icon_ysz.png`
            } else {
                this.img_state.source = ``
            }
            let heroConfig = HeroLO.get(info.code)
            this.lb_heroName.string = AvatarLO.get(heroConfig.avatarCode).name;
        } else {
            this.base_item_plus.node.active = false
            if (this.data.locked) {
                if (this.data.index > this.data.maxUnlockIndex) {
                    this.img_state.source = `heroAltar/ui/auto/zbgm_img_suo2.png`
                    this.lb_heroName.string = i18n("未 解 锁")
                } else {
                    this.img_state.source = `heroAltar/ui/auto/zbgm_img_suo.png`
                    this.lb_heroName.string = ""

                    let costConfig = HeroAltarOpenConsLO.get(this.data.maxUnlockIndex - 1)
                    let costs = JSON.parse(costConfig.propCost)
                    let costLo = ItemLO.get(costs[0][1])
                    this.lb_cost.node.parent.active = true
                    this.img_cost.source = ResPathUtils.getShuzhiPath(costLo.icon)
                    this.lb_cost.string = "" + costs[0][2]
                    if (EntityDataLoader.Ins.checkEnough(costs, false)) {
                        this.lb_cost.node.color = ColorUtils.hexToCCColor(0xffffff)
                    } else {
                        this.lb_cost.node.color = ColorUtils.hexToCCColor(0xff6062)
                    }
                }
            } else {
                this.img_state.source = `resources/ui/common/common/shenqi_img_jia.png`
                if (!this._tween)
                    this._tween = UIUtils.blink(this.img_state.node, 1).start();
                this._tween.start();
                this.lb_heroName.string = i18n("可 放 入")
            }
        }
    }

    onEnable(): void {
        this.node.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this._onTouch, this)
    }

    onDisable(): void {
        this.node.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this._onTouch, this)
    }


    private _onTouch() {
        if (this.data.uuid) {
            let resonanceHeroList = HeroAltarModule.Ins.info.resonanceHeroList
            if (resonanceHeroList.indexOf(this.data.uuid) >= 0) {
                PopMgr.Ins.show(i18n`等级最高的5名队士无法移除`)
                return
            }
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
                commonTips: i18n(`取出队士后，其受共鸣提升的队士和装备等级将会重置为1级，是否继续？`),
                cost: [],
                clickCB: (ret) => {
                    if (ret.type === 1) {
                        HeroAltarProxy.Ins.fromOutResonanceListRequest({
                            uuid: this.data.uuid,
                        })
                    }
                },
            });
        } else if (this.data.locked) {
            if (this.data.index > this.data.maxUnlockIndex) {
                PopMgr.Ins.show(i18n`请先解锁前面的共鸣槽位`)
            } else {
                let costConfig = HeroAltarOpenConsLO.get(this.data.maxUnlockIndex - 1)
                let costs = JSON.parse(costConfig.propCost)
                if (EntityDataLoader.Ins.checkEnough(costs, false)) {
                    UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
                        costTips: i18n("，开启槽位？"),
                        cost: costs,
                        clickCB: (ret) => {
                            if (ret.type === 1) {
                                HeroAltarProxy.Ins.extendResonanceListRequest()
                            }
                        },
                    });
                } else {
                    costs = JSON.parse(costConfig.bondCost)
                    UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
                        costTips: i18n("，开启槽位？"),
                        cost: costs,
                        clickCB: (ret) => {
                            if (ret.type === 1) {
                                if (EntityDataLoader.Ins.checkEnough(costs, false)) {
                                    HeroAltarProxy.Ins.extendResonanceListRequest()
                                } else {
                                    PopMgr.Ins.show(i18n`道具不足`)
                                }
                            }
                        },
                    });

                }
            }
        } else {
            let infos = []
            let allHero = HeroModule.Ins.heroList
            let curUuids = HeroAltarModule.Ins.info.resonanceList
            let fiveUuid = HeroAltarModule.Ins.info.resonanceHeroList


            allHero.forEach(e => {
                let uuid = e.uuid
                if (curUuids.indexOf(uuid) >= 0 || fiveUuid.indexOf(uuid) >= 0)
                    return
                infos.push({
                    uuid: e.uuid,
                    pos: e.pos,
                    gray: e.level > 1
                })
            })
            let index = this.data.index
            UIMgr.Ins.open(HeroAltarSelectView, UILayerType.View, {
                infos: infos,
                doneCallBack: (uuid: string[]) => {
                    if (uuid.length > 0) {
                        let olaHero = HeroModule.Ins.getHero(uuid[0])
                        HeroAltarProxy.Ins.inToResonanceListRequest({
                            uuid: uuid[0],
                            index: index + 1
                        }, [{
                            uuid: uuid[0],
                            index: index + 1
                        }, olaHero])
                    }
                },
            });
        }
    }
}