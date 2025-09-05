/*
 * @Author: yg
 * @Date: 2023/06/20
 * @Description: 护身符合成自选属性预览界面
 */

import { ListView } from "../../component/ui/list/ListView";
import { RuneCombineLO } from "../../config/RuneCombineLO";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { UIMgr } from "../../core/manager/UIMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSprite } from "../../extension/game/GameSprite";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { PopMsgView } from "../popMessage/PopMsgView";

export interface IRuneCombineCustomAttrPreviewViewData {
    code: number;
    /**前两位代表item世界坐标位置(x、y)，后两位代买item宽高(width、height)，用于确定界面弹出位置 */
    posInfo?: cc.Vec4;
}

@RefClass
export class RuneCombineCustomAttrPreviewView extends BasePanel {
    private _touchNode: cc.Node;
    private _bigBgImg: GameSprite;
    private _customAttrList: ListView;

    private _data: IRuneCombineCustomAttrPreviewViewData;

    public constructor() {
        super();
        this.skinName = "rune/prefabs/runeCombineCustomAttrPreviewView";
        this.isPlayDefaultCloseSound = false;
        this.useDefaultAnimation = false;
        this.maskDuration = 0.1;
        this.darkAlpha = 0.65;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._touchNode = this.ResBase.getNode("touchNode");
        this._bigBgImg = this.ResBase.getComponent("bigBgImg", GameSprite);
        this._customAttrList = this.ResBase.getComponent("customAttrList", ListView);
        this._customAttrList.setItemComponent(HeroAttrItemComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
        this._bigBgImg.node.on(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
        UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpen, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
        this._bigBgImg.node.off(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
        UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpen, this);
    }

    protected onOpenAnimationCompleted(): void {
        super.onOpenAnimationCompleted();
		// 计算界面位置
		this._updatePos();
	}

    public updateView(arg?: IRuneCombineCustomAttrPreviewViewData): void {
        super.updateView(arg);
        if (!arg) return;
        this._data = arg;

        this._updateAttrList();
        this._updatePos();
    }

    private _updateAttrList(): void {
        let cfg = RuneCombineLO.get(this._data?.code);
        let listData: IHeroAttrItemComponentData[] = [];
        if (cfg) {
            let customAttrs: number[][] = JSON.parse(cfg.attrs);
            customAttrs.forEach((attr) => {
                let type = attr[1];
                let value = attr[2];
                listData.push({ type: type, value: value, showAttrIcon: false, valuePrefix: '+', toFixed: 2 });
            })
        }
        this._customAttrList.dataProvider = listData;
    }

    private _updatePos(): void {
        GeneralConfig.setItemDetailViewPos(this._data.posInfo, this._bigBgImg.node, this.root);
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        let name: string = args[0];
        if (name !== this.name && name !== ClassUtils.getClassName(PopMsgView)) {
            this.close();
        }
    }
}