/**
 * @description: 底部格子响应对象  okkkk
 * @author: Zeros
 */

import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { List } from "../../../../../extension/basecore/List";
import { ChessModule } from "../ChessModule/ChessModule";
import { IPoolInstance } from "../../../../../extension/pool/IPoolInstance";
import { ChessGridVo } from "../ChessModule/Vos/ChessGridVo";
import { SubView } from "../../../../../core/view/compoment/SubView";

@RefClass
export class IsoGridHandler extends SubView implements IPoolInstance {
    private static readonly HighLightAlpha: number = 168;
    private static readonly LowLightAlpha: number = 1;
    private static readonly LightStore: List<number> = new List<number>(IsoGridHandler.HighLightAlpha, IsoGridHandler.LowLightAlpha);

    private m_IsoPosition: cc.Vec2;
    private m_Links: List<ChessGridVo>;

    /**
     * @description: 根据位置初始化
     * @param isoPosition 位置
     * @param position 位置
     */
    public Open(isoPosition: cc.Vec2, position: cc.Vec3) {
        this.m_IsoPosition = isoPosition;
        this._root.position = position;
        let index = (this.m_IsoPosition.x % 2 + this.m_IsoPosition.y) % 2;
        this._root.opacity = IsoGridHandler.LightStore.get(index);

        this.show();
    }

    protected addEvents() {
        this._root.on(cc.Node.EventType.TOUCH_START, this.OnPressHandler, this);
        this._root.on(cc.Node.EventType.TOUCH_END, this.OnReleaseHandler, this);
        this._root.on(cc.Node.EventType.TOUCH_CANCEL, this.OnLeaveHandler, this);
    }

    protected removeEvents() {
        this._root.off(cc.Node.EventType.TOUCH_START, this.OnPressHandler, this);
        this._root.off(cc.Node.EventType.TOUCH_END, this.OnReleaseHandler, this);
        this._root.off(cc.Node.EventType.TOUCH_CANCEL, this.OnLeaveHandler, this);
    }

    public get IsoPosition(): cc.Vec2 {
        return this.m_IsoPosition;
    }

    /**
     * @description: 点击相应
     */
    private OnPressHandler() {
        if (!ChessModule.Ins.IsHitValid())
            return;

        this.m_Links = ChessModule.Ins.GetTouchChess(this.m_IsoPosition.x, this.m_IsoPosition.y);
        if (this.m_Links == null)
            return;

        for (let i = 0; i < this.m_Links.length; i++) {
            let item = this.m_Links.get(i).Item;
            if (item == null)
                continue;

            item.OnPressTween();
        }

        // this._root.on(cc.Node.EventType.MOUSE_LEAVE, this.OnLeaveHandler, this);
    }

    /**
     * @description: 离开棋子
     */
    private OnLeaveHandler() {
        if (this.m_Links != null && this.m_Links.length > 0) {
            for (let i = 0; i < this.m_Links.length; i++) {
                let item = this.m_Links.get(i).Item;
                if (item == null)
                    continue;

                item.OnReleaseTween();
            }

            this.m_Links = null;
        }
    }

    /**
     * @description: 点击相应
     */
    private OnReleaseHandler() {
        if (ChessModule.Ins.EditorType >= 0) {
            this.OnLeaveHandler();
        }

        ChessModule.Ins.HitPosition(this.m_IsoPosition.x, this.m_IsoPosition.y);
        return

        // if (this.m_Links != null && this.m_Links.Length <= 1) {
        //     // AudioMgr.Ins.PlaySound("Chess_Invalid");
        //     this.OnLeaveHandler();
        //     return;
        // }

        // // PopMgr.Ins.Show("Touch :" + this.m_IsoPosition.toString());
        // // ChessModule.Ins.SpawnChess(HeroType.Warrior, 0);
        // ChessModule.Ins.HitPosition(this.m_IsoPosition.x, this.m_IsoPosition.y);
    }


    public impl() {

    }

    public recover() {
        this.hide();
     
        if (this._root.parent != null)
            this._root.parent.removeChild(this._root);

        this.m_Links = null;
    }
}