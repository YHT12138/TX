import { BaseComponent } from '../../../extension/components/BaseComponent';
import { IListItem } from '../../../component/ui/list/ListView';
import { GameLabel } from '../../../extension/game/GameLabel';
import { GameButton } from '../../../extension/game/GameButton';
import { EAttrType_Battle_Enum } from '../../../proxy/proto/BattleProto';
import { BtnEventType } from '../../../extension/components/GameBtn/BtnEventType';
import { SkillBaseLO } from '../../../config/SkillBaseLO';
import { ISkillDetailPanelData, SkillDetailPanel } from '../../heroSkill/SkillDetailPanel';
import { UIMgr } from '../../../core/manager/UIMgr';
import { UILayerType } from '../../../extension/view/types/UILayerType';

const { ccclass, property } = cc._decorator;

export interface IToyTransformBreakViewAttrItemData {
    name: string,
    value: string
}

@ccclass
export class ToyTransformBreakViewAttrItem extends BaseComponent implements IListItem {
    @property(GameLabel)
    attrName: GameLabel = undefined;

    @property(GameLabel)
    attrValue: GameLabel = undefined;

    public index: number;
    private _data: IToyTransformBreakViewAttrItemData;
    set data(data: IToyTransformBreakViewAttrItemData) {
        this.setData(data);
    }
    get data(): IToyTransformBreakViewAttrItemData {
        return this._data
    }

    public setData(data: IToyTransformBreakViewAttrItemData): void {
        if (!data) return;
        this._data = data;

        this.attrName.string = data.name;
        this.attrValue.string = data.value;
    }
}
