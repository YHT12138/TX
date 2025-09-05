import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { UIMgr } from "../../core/manager/UIMgr";
import { List } from "../../extension/basecore/List";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EaseType } from "../../extension/view/types/EaseType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EaseUtils } from "../../extension/view/utils/EaseUtils";
import { AttrTipsPopItem } from "../common/component/AttrTipsPopItem";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";

export class PopAttrMgr {

    private static _ins: PopAttrMgr;
    public static get Ins(): PopAttrMgr {
        if (this._ins == null) {
            this._ins = new PopAttrMgr();
        }

        return this._ins;
    }

    private _nodes:List<AttrTipsPopItem> = new List<AttrTipsPopItem>();
    private _waits:List<AttrTipsPopItem> = new List<AttrTipsPopItem>();
    private _timer:number = 0;


    private static readonly FadeinTime: number = 0.25;
	private static readonly FadeoutTime: number = 0.25;
	private static readonly StayTime: number = 0.4;
	private static readonly MoveTime: number = PopAttrMgr.FadeinTime + PopAttrMgr.StayTime + PopAttrMgr.FadeoutTime;
	private static readonly Interval:number = 0.14;

    private static readonly CostColor:cc.Color = new cc.Color(255, 62, 85);
    private static readonly AttrColor:cc.Color = new cc.Color(0, 224, 60);

    public showAttrTips(type: number, value: number, pos:cc.Vec3, offsetY:number = 160,scale:number=1): void {
		let item = PoolMgr.Ins.impl(AttrTipsPopItem);
        item.label.node.color = PopAttrMgr.AttrColor;
        let parent = UIMgr.Ins.getLayer(UILayerType.PopTip);
		parent.addChild(item.root);
        item.root.scale=scale;
		
        // let startPos = cc.v3(pos.x - (parent.width * parent.anchorX),  pos.y - (parent.height * parent.anchorY));
        let startPos = parent.convertToNodeSpaceAR(pos);
		item.root.position = startPos;
        item.toY = offsetY;

        let realValue = GeneralConfig.getAttrValue(type, value);
        if (realValue == 0)
            return;

		item.label.string = `+${realValue}${GeneralConfig.getAttrSuffix(type)}${GeneralConfig.getAttrName(type)}`;
		item.icon.source = GeneralConfig.getAttrIcon(type);
        item.icon.scale = 1;

		this.play(item,scale);
	}

	public showCostTips(costData: number[], suffix = "", pos:cc.Vec3, offsetY:number = 160): void {
		let item = PoolMgr.Ins.impl(AttrTipsPopItem);
        item.label.node.color = PopAttrMgr.CostColor;
        let parent = UIMgr.Ins.getLayer(UILayerType.PopTip);
		parent.addChild(item.root);

        // let startPos = cc.v3(pos.x - (parent.width * parent.anchorX),  pos.y - (parent.height * parent.anchorY));
        let startPos = parent.convertToNodeSpaceAR(pos);
		item.root.position = startPos;
        item.toY = offsetY;

		item.label.string =  `-${costData[2]}${suffix}`;
		item.icon.source = EntityDataLoader.Ins.getDataLoaderByTypeCode(costData[0], costData[1]).icon;
        item.icon.scale = 0.4;

		this.play(item);
	} 

    private play(item:AttrTipsPopItem,scale:number=1) {
        if (this._timer > 0) {
            item.root.active = false;
            this._waits.add(item);
            return;
        }

        this.playTween(item,scale);
        this._timer = TimeMgr.Ins.callLater(PopAttrMgr.Interval, this.timeHandler.bind(this));
    }

    private timeHandler() {
        this._timer = 0;
        if (this._waits.length > 0) {
            this.play(this._waits.removeAt(0));
        }
    }

    private clearTimer() {
        if (this._timer > 0) {
            TimeMgr.Ins.remove(this._timer);
            this._timer = 0;
        }
    }

    private playTween(item:AttrTipsPopItem,scaleTo:number=1) {
		cc.tween(item.root)
        .set({ scale: 0, opacity: 255, active: true})
        .parallel(
            cc.tween(item.root).by(PopAttrMgr.MoveTime, { y: item.toY }, EaseUtils.GetEaseData(EaseType.OutSine)),
            cc.tween(item.root)
                .to(PopAttrMgr.FadeinTime, { scale: scaleTo, opacity: 255 }, EaseUtils.GetEaseData(EaseType.OutBack))
                .delay(PopAttrMgr.StayTime)
                .to(PopAttrMgr.FadeoutTime, { opacity: 0 })
        )
        .call(() => {
            this._nodes.remove(item);
            PoolMgr.Ins.recover(item);
        })
        .start();

		this._nodes.add(item);
	}

    public clear() {
        this.clearTimer();

        while (this._waits.length > 0) {
            let item = this._waits.removeAt(0);
            PoolMgr.Ins.recover(item);
        }

        while (this._nodes.length > 0) {
            let item = this._nodes.removeAt(0);
            PoolMgr.Ins.recover(item);
        }
    }
}