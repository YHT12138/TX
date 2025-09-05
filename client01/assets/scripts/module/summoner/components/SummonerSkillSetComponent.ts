/*
 * @Author: yg
 * @Date: 2022/09/07
 * @Description: 主公战斗技能设置组件
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { ListView } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SummonerProxy } from "../../../proxy/proxy/SummonerProxy";
import { ISummonerArrowItemData, SummonerArrowItem } from "../items/SummonerArrowItem";
import { ISummonerSkillItemData, SummonerSkillItem } from "../items/SummonerSkillItem";
import { SummonerModule } from "../SummonerModule";
import { SummonerModuleEventType } from "../types/SummonerModuleEventType";
import { SummonerProxyCallEnum } from "../types/SummonerProxyCallEnum";
import { SummonerUtils } from "../utils/SummonerUtils";
import { SummonerBattleSkillSetPanel } from "../views/SummonerBattleSkillSetPanel";
import { ISummonerSkillDetailPanelData, SummonerSkillDetailPanel } from "../views/SummonerSkillDetailPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export class SummonerSkillSetComponent extends BaseComponent {
    @property(ListView)
    public skillList: ListView = undefined;
    @property(ListView)
    public arrowList: ListView = undefined;
    @property(SummonerSkillItem)
    public tempSkillItem: SummonerSkillItem = undefined;

    /**是否可选中 */
    public canSelectSkill = false;

    /**是否在点击中 */
    private _isOnTouch: boolean;
    /**开始点击时匹配的位置 */
    private _touchStartMatchPos: number = 0;
    /**开始点击时的位置 */
    private _touchStartLocation: cc.Vec2;

    /**当前选中位置 */
    private _curSelectPos = 0;
    public get curSelectPos() {
        return this._curSelectPos;
    }

    public resetSelectPos(): void {
        this._curSelectPos = 0;
        this._updateBattleSkill();
    }

    public refresh(): void {
        this._updateBattleSkill();
    }

    private _updateBattleSkill(): void {
        let skillNum = SummonerModule.Ins.SummonerBattleSkillMaxNum;
        let skillListData: ISummonerSkillItemData[] = [];
        for (let i = 1; i <= skillNum; ++i) {
            skillListData.push({
                pos: i,
                skillCode: SummonerModule.Ins.battleSkillMap.getValue(i) ?? 0,
                selected: this._curSelectPos == i
            });
        }
        this.skillList.setItemComponent(SummonerSkillItem);
        this.skillList.dataProvider = skillListData;

        let arrowListData: ISummonerArrowItemData[] = [];
        for (let i = 0; i < skillNum - 1; ++i) {
            arrowListData.push({});
        }
        this.arrowList.setItemComponent(SummonerArrowItem);
        this.arrowList.dataProvider = arrowListData;
    }

    public onEnable(): void {
        this.skillList.content.node.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.skillList.content.node.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.skillList.content.node.on(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.skillList.content.node.on(cc.Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);

        SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerBattleSkillUpdate, this._updateBattleSkill, this);
        SummonerModule.Ins.addListener(SummonerModuleEventType.ChangeDestinyFormationRResponse, this._onChangeDestinyFormationRResponse, this);
    }

    public onDisable(): void {
        this.skillList.content.node.off(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.skillList.content.node.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.skillList.content.node.off(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.skillList.content.node.off(cc.Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);

        SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerBattleSkillUpdate, this._updateBattleSkill, this);
        SummonerModule.Ins.removeListener(SummonerModuleEventType.ChangeDestinyFormationRResponse, this._onChangeDestinyFormationRResponse, this);
    }

    private _isPosOnNode(clickPos: cc.Vec2, node: cc.Node): boolean {
        let rect = cc.rect(node.x + (0 - node.anchorX) * node.width, node.y + (0 - node.anchorY) * node.height, node.width, node.height);
        return rect.contains(clickPos);
    }

    private _getMatchPos(worldLocation: cc.Vec2, excludeEmpty = true): number {
        let parentNode = this.skillList.content.node;
        let localLocation = parentNode.convertToNodeSpaceAR(worldLocation);
        for (let i = 0; i < parentNode.children.length; i++) {
            let node = parentNode.children[i];
            if (this._isPosOnNode(localLocation, node)) {
                let itemData = node.getComponent(SummonerSkillItem).data
                let pos = itemData.pos;
                if (excludeEmpty) {
                    if (itemData.skillCode) {
                        return pos;
                    }
                } else {
                    return pos;
                }
            }
        }
        return 0;
    }

    private _onTouchStart(event: cc.Event.EventTouch) {
        if (!SummonerUtils.isCanOperateBattleSkill()) return;
        this._isOnTouch = true;
        let location = event.getLocation();
        this._touchStartLocation = location;
        let matchPos = this._getMatchPos(location, false);
        if (matchPos) {
            this._touchStartMatchPos = matchPos;
        }
    }

    private _onTouchMove(event: cc.Event.EventTouch) {
        if (this._touchStartMatchPos) {
            let location = event.getLocation();
            if (this._isOnTouch && cc.Vec2.distance(location, this._touchStartLocation) > 10) {
                this._isOnTouch = false;
                let skillCode = this._getSkillCode(this._touchStartMatchPos);
                if (skillCode) {
                    this.tempSkillItem.node.active = true;
                    this.tempSkillItem.setData({ pos: this._touchStartMatchPos, skillCode: skillCode });
                    let localLocation = this.node.convertToNodeSpaceAR(location);
                    this.tempSkillItem.node.setPosition(localLocation);
                }
            }
            if (this.tempSkillItem.node.active) {
                let localLocation = this.node.convertToNodeSpaceAR(location);
                this.tempSkillItem.node.setPosition(localLocation);
            }
        }
    }

    private _onTouchEnd(event: cc.Event.EventTouch) {
        if (this._touchStartMatchPos) {
            let touchStartSkillCode = this._getSkillCode(this._touchStartMatchPos);
            if (this._isOnTouch) {
                // 点击
                if (this.canSelectSkill) {
                    if (this._curSelectPos != this._touchStartMatchPos) {
                        if (this._curSelectPos) {
                            let index = this._curSelectPos - 1;
                            let itemData: ISummonerSkillItemData = this.skillList.dataProvider[index];
                            itemData.selected = false;
                            this.skillList.updateOneItem(index, itemData);
                        }
                        this._curSelectPos = this._touchStartMatchPos;
                        if (this._curSelectPos) {
                            let index = this._curSelectPos - 1;
                            let itemData: ISummonerSkillItemData = this.skillList.dataProvider[index];
                            itemData.selected = true;
                            this.skillList.updateOneItem(index, itemData);
                        }
                    }
                } else {
                    if (touchStartSkillCode) {
                        let info = SummonerModule.Ins.destinySlot;
                        let param: ISummonerSkillDetailPanelData = {
                            id: info.getValue(this._touchStartMatchPos) ?? 0
                        }
                        UIMgr.Ins.open(SummonerSkillDetailPanel, UILayerType.View, param);
                    } else {
                        UIMgr.Ins.open(SummonerBattleSkillSetPanel, UILayerType.View);
                    }
                }
            } else {
                // 拖动
                if (this.tempSkillItem.node.active) {
                    let matchPos = this._getMatchPos(event.getLocation(), false);
                    if (matchPos && matchPos != this._touchStartMatchPos) {
                        let mathchSkillCode = this._getSkillCode(matchPos);
                        if (touchStartSkillCode || mathchSkillCode) {
                            let info = SummonerModule.Ins.destinySlot.clone();
                            let touchStartItemId = info.getValue(this._touchStartMatchPos) ?? 0;
                            let matchItemId = info.getValue(matchPos) ?? 0;
                            if (matchItemId) {
                                info.add(this._touchStartMatchPos, matchItemId);
                            } else {
                                info.remove(this._touchStartMatchPos);
                            }
                            if (touchStartItemId) {
                                info.add(matchPos, touchStartItemId);
                            } else {
                                info.remove(matchPos);
                            }
                            SummonerProxy.Ins.ChangeDestinyFormationRequest({ formation: info }, [{ source: SummonerProxyCallEnum.SwapDestinySkill + this.node.uuid }]);
                        }
                    }
                    this._touchStartMatchPos = 0;
                    this.tempSkillItem.node.active = false;
                }
            }
        }
        this._isOnTouch = false;
    }

    private _getSkillCode(pos: number): number {
        return (this.skillList.dataProvider[pos - 1] as ISummonerSkillItemData).skillCode;
    }

    private _onChangeDestinyFormationRResponse(target: SummonerModule, args: any[]): void {
        let callInfo: { source: string } = args[1];
        if (callInfo?.source == (SummonerProxyCallEnum.SwapDestinySkill + this.node.uuid)) {
            PopMgr.Ins.show(i18n('成功更改技能释放顺序'));
        }
    }
}