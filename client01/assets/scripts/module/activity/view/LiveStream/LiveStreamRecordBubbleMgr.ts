import { UIMgr } from "../../../../core/manager/UIMgr";
import { List } from "../../../../extension/basecore/List";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { PopAttrMgr } from "../../../popAttr/PopAttrMgr";
import { LiveStreamRecordBubble } from "./LiveStreamRecordBubble";

export class LiveStreamRecordBubbleMgr {

    private static _ins: LiveStreamRecordBubbleMgr;
    public static get Ins(): LiveStreamRecordBubbleMgr {
        if (this._ins == null) {
            this._ins = new LiveStreamRecordBubbleMgr();
        }
        return this._ins;
    }

    private _nodes: List<LiveStreamRecordBubble> = new List<LiveStreamRecordBubble>();
    private _waits: List<LiveStreamRecordBubble> = new List<LiveStreamRecordBubble>();
    private _timer: number = 0;

    private static readonly FadeinTime: number = 0.25;
    private static readonly FadeoutTime: number = 0.25;
    private static readonly StayTime: number = 2;
    private static readonly MoveTime: number = LiveStreamRecordBubbleMgr.FadeinTime + LiveStreamRecordBubbleMgr.StayTime + LiveStreamRecordBubbleMgr.FadeoutTime;
    private static readonly Interval: number = 0.14;

    public showBubbleTips(player_name: any, item_name: any, type: number, pos: cc.Vec3, parentNode: cc.Node, offsetY: number = 50): void {
        let item = PoolMgr.Ins.impl(LiveStreamRecordBubble);
        let parent = parentNode ? parentNode : UIMgr.Ins.getLayer(UILayerType.PopTip);
        parent.addChild(item.root);

        let startPos = parent.convertToNodeSpaceAR(pos);
        item.root.anchorX = 0;
        item.root.position = startPos;
        item.toY = offsetY;

        item.label_player_name.string = `${player_name}`;
        item.label_player_name.node.color = type ? ColorUtils.hexToCCColor(0x4BA8F7) : ColorUtils.hexToCCColor(0xF97A9E)
        item.label_item_name.string = i18n`购买了${item_name}`;
        this.play(item);
    }

    private play(item: LiveStreamRecordBubble) {
        if (this._timer > 0) {
            item.root.active = false;
            this._waits.add(item);
            return;
        }

        this.playTween(item);
        this._timer = TimeMgr.Ins.callLater(LiveStreamRecordBubbleMgr.Interval, this.timeHandler.bind(this));
    }

    private timeHandler() {
        this._timer = 0;
        if (this._waits.length > 0) {
            this.play(this._waits.removeAt(0));
        }
    }

    private playTween(item: LiveStreamRecordBubble) {
        cc.tween(item.root)
            .set({ scale: 0, opacity: 255, active: true })
            .parallel(
                cc.tween(item.root).by(LiveStreamRecordBubbleMgr.MoveTime, { y: item.toY }, EaseUtils.GetEaseData(EaseType.OutSine)),
                cc.tween(item.root)
                    .to(LiveStreamRecordBubbleMgr.FadeinTime, { scale: 1, opacity: 255 }, EaseUtils.GetEaseData(EaseType.OutBack))
                    .delay(LiveStreamRecordBubbleMgr.StayTime)
                    .to(LiveStreamRecordBubbleMgr.FadeoutTime, { opacity: 0 })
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

    private clearTimer() {
        if (this._timer > 0) {
            TimeMgr.Ins.remove(this._timer);
            this._timer = 0;
        }
    }
}