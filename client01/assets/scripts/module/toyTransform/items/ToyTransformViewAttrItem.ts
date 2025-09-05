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

export interface IToyTransformViewAttrItemData {
    attrName?: string;
    curNum?: string,
    nextNum?: string,

    skillCode?: number;     // 填了 attrName 就不填这个
}

@ccclass
export class ToyTransformViewAttrItem extends BaseComponent implements IListItem {
    @property(GameLabel)
    attrName: GameLabel = undefined;

    @property(cc.Node)
    attrNode: cc.Node = undefined;
    @property(GameLabel)
    attrCurNum: GameLabel = undefined;
    @property(GameLabel)
    attrNextNum: GameLabel = undefined;

    @property(cc.Node)
    attrSkillNode: cc.Node = undefined;
    @property(GameLabel)
    attrSkillName: GameLabel = undefined;
    @property(GameButton)
    btnSkillName: GameButton = undefined;
    @property(GameButton)
    btnSkillTip: GameButton = undefined;

    public index: number;
    private _data: IToyTransformViewAttrItemData;
    set data(data: IToyTransformViewAttrItemData) {
        this.setData(data);
    }
    get data(): IToyTransformViewAttrItemData {
        return this._data
    }

    public setData(data: IToyTransformViewAttrItemData): void {
        if (!data) return;
        this._data = data;

        this.attrNode.active = false;
        this.attrSkillNode.active = false;

        if (data.attrName) {
            this.attrNode.active = true;
            this.attrName.string = data.attrName;
            this.attrCurNum.string = data.curNum;
            this.attrNextNum.string = data.nextNum;
        }
        if (data.skillCode) {
            this.attrSkillNode.active = true;
            this.attrName.string = `技能提升`;
			let config = SkillBaseLO.get(data.skillCode);
            this.attrSkillName.string = config.name;
        }

    }

    protected onEnable(): void {
        this.btnSkillName.addListener(BtnEventType.OnTouchTap, this._onClickSkillTipBtn, this);
        this.btnSkillTip.addListener(BtnEventType.OnTouchTap, this._onClickSkillTipBtn, this);
    }

    protected onDisable(): void {
        this.btnSkillName.removeListener(BtnEventType.OnTouchTap, this._onClickSkillTipBtn, this);
        this.btnSkillTip.removeListener(BtnEventType.OnTouchTap, this._onClickSkillTipBtn, this);
    }

    private _onClickSkillTipBtn() {
        if (this.data.skillCode) {
            let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
			if (SkillBaseLO.get(this.data.skillCode)) {
				let param: ISkillDetailPanelData = {
					code: this.data.skillCode,
					posInfo: new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height),
				};
				UIMgr.Ins.open(SkillDetailPanel, UILayerType.Tooltip, param);
			}
        }
        return;
    }
}
