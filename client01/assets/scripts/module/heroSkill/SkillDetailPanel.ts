import { SkillBaseLO } from "../../config/SkillBaseLO";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { UIMgr } from "../../core/manager/UIMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { ESkillActionType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { SkillItemComponent } from "../common/component/SkillItemComponent";
import { PopMsgView } from "../popMessage/PopMsgView";

export interface ISkillDetailPanelData {
    code: number;
    /**前两位代表item世界坐标位置(x、y)，后两位代买item宽高(width、height)，用于确定界面弹出位置 */
    posInfo?: cc.Vec4;
    /**是否解锁，默认已解锁 */
    unlock?: boolean;
    /**解锁提示文本 */
    unlockTips?: string;
    /**是否显示技能等级, 默认显示 */
    showLevel?: boolean;

    /**技能描述替换函数 */
    decorateDescFunc?: (desc: string) => string;

    btnCb?: (code: number) => void;
    isShowBtn?: boolean;
}

@RefClass
export class SkillDetailPanel extends BasePanel {
    private _touchNode: cc.Node;
    private _bigBgImg: GameSprite;
    private _skillItem: SkillItemComponent;
    private _skillName: cc.Label;
    private _skillType: cc.Label;
    private _skillDesc: cc.Label;
    private _unockInfo: cc.Node;
    private _unlockTxt: cc.Label;
    private _operateBtnGp: cc.Node;
    private _operateBtn: CommonButtonComponent;


    private _data: ISkillDetailPanelData;

    public constructor() {
        super()
        this.skinName = ResPathUtils.getPrefabPath(`view/common/skillDetailView`);
        this.isPlayDefaultCloseSound = false;
        this.useDefaultAnimation = false;
        this.maskDuration = 0.1;
        this.darkAlpha = 0.65;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._touchNode = this.ResBase.getNode("touchNode");
        this._bigBgImg = this.ResBase.getComponent("bigBgImg", GameSprite);
        this._skillItem = this.ResBase.getComponent("skillItem", SkillItemComponent);
        this._skillItem.blockTouch = true;
        this._skillName = this.ResBase.getComponent("skillName1", cc.Label);
        this._skillType = this.ResBase.getComponent("skillType", cc.Label);
        this._skillDesc = this.ResBase.getComponent("skillDesc", cc.Label);
        this._unockInfo = this.ResBase.getNode("unockInfo");
        this._unlockTxt = this.ResBase.getComponent("unlockTxt", cc.Label);
        this._operateBtnGp = this.ResBase.getNode("operateBtnGp");
        this._operateBtn = this.ResBase.getComponent("operateBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
        this._bigBgImg.node.on(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
        UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpen, this);
        this._operateBtn.addListener(BtnEventType.OnTouchTap, this._onClickBtn, this);
    }

    protected removeEvents(): void {
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
        this._bigBgImg.node.off(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
        UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpen, this);
        this._operateBtn.removeListener(BtnEventType.OnTouchTap, this._onClickBtn, this);
    }

    public updateView(args?: ISkillDetailPanelData): void {
        super.updateView(args);
        if (args) {
            this._data = args;
        }
        if (!this._data || !this._data.code) return;

        let code = this._data.code;
        let config = SkillBaseLO.get(code);
        if (config) {
            // 更新技能基础信息
            this._updateBaseInfo(config);
            // 更新技能描述信息
            this._updateSkillDescInfo(config);
            // 更新解锁信息
            this._updateUnlockInfo();
            // 计算界面位置
            this._updatePos();
            // 更新回调按钮
            this._updateCbBtn();
        } else {
            this.log("技能详情界面找不到对应技能配置，code：", code);
        }
    }

    protected onOpenAnimationCompleted() {
        // 计算界面位置
        this._updatePos();
    }

    private _updatePos(): void {
        GeneralConfig.setItemDetailViewPos(this._data.posInfo, this._bigBgImg.node, this.root);
    }

    private _updateBaseInfo(config: SkillBaseLO): void {
        this._skillItem.setData({ code: this._data.code, showSkillType: false });
        this._skillName.string = config.name;
        this._skillType.string = config.action == ESkillActionType_Battle_Enum.Action ? i18n('主动') : i18n('被动');
    }

    private _updateSkillDescInfo(config: SkillBaseLO): void {
        let desc = config.desc;
        // 技能描述
        this._skillDesc.string = this._data.decorateDescFunc ? this._data.decorateDescFunc(desc) : desc;
    }

    private _updateUnlockInfo(): void {
        let unlock = this._data.unlock ?? true;
        this._unockInfo.active = !unlock;
        this._unlockTxt.string = this._data.unlockTips ?? '';
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        // 领取获得奖励后关闭界面
        let name: string = args[0];
        if (name !== this.name && name !== ClassUtils.getClassName(PopMsgView)) {
            this.close();
        }
    }

    private _updateCbBtn(): void {
        if (this._data.isShowBtn && this._data.btnCb) {
            this._operateBtnGp.active = true;
        } else {
            this._operateBtnGp.active = false;
        }
    }

    private _onClickBtn(): void {
        this._data.btnCb(this._data.code);
        this.close();
    }
}
