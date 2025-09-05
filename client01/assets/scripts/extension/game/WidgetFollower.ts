/*
 * @Author: Zeros
 * @Date: 2022-07-18
 * @LastEditors: Zeros
 * @Description: 多数用于文本和其他精灵分开渲染，减少dc
 */

import { BaseComponent } from "../components/BaseComponent";
import { LogMgr } from "../log/LogMgr";

const { ccclass, executeInEditMode, property, menu } = cc._decorator;

@ccclass
@executeInEditMode
@menu("UI/WidgetFollower(分层渲染对齐)")
// @inspector("packages://inspector/inspectors/comps/widget.js")   //这行代码可以让inspector变成sprite那种样式  但是是全覆盖的 会覆盖掉自定义变量source
export class WidgetFollower extends BaseComponent {
    @property
    private _target:cc.Node = null;

    @property({type:cc.Node, tooltip:"对齐目标"})
    set target(value: cc.Node) {
        this._target = value;
    }
    get target(): cc.Node {
        return this._target;
    }

    @property
    private _isAlignTop:boolean = false;
    @property({type:cc.Boolean, tooltip:"顶部对齐"})
    set isAlignTop(value: boolean) {
        this._isAlignTop = value;
        if (this._isAlignTop) {
            this.isVerticallCenter = false;
            this.updateAlignForce();
        }
    }
    get isAlignTop(): boolean {
        return this._isAlignTop;
    }
    @property
    private _alignTop:number = 0;
    @property({type:cc.Float, tooltip:"顶部偏移", visible(){return this.isAlignTop}})
    set alignTop(value: number) {
        this._alignTop = value;
        this.updateAlignForce();
    }
    get alignTop(): number {
        return this._alignTop;
    }

    @property
    private _isAlignBottom:boolean = false;
    @property({type:cc.Boolean, tooltip:"底部对齐"})
    set isAlignBottom(value: boolean) {
        this._isAlignBottom = value;
        if (this._isAlignBottom) {
            this.isVerticallCenter = false;
            this.updateAlignForce();
        }
    }
    get isAlignBottom(): boolean {
        return this._isAlignBottom;
    }
    @property
    private _alignBottom:number = 0;
    @property({type:cc.Float, tooltip:"底部偏移", visible(){return this.isAlignBottom}})
    set alignBottom(value: number) {
        this._alignBottom = value;
        this.updateAlignForce();
    }
    get alignBottom(): number {
        return this._alignBottom;
    }

    @property
    private _isAlignLeft:boolean = false;
    @property({type:cc.Boolean, tooltip:"左侧对齐"})
    set isAlignLeft(value: boolean) {
        this._isAlignLeft = value;
        if (this._isAlignLeft) {
            this.isHorizontalCenter = false;
            this.updateAlignForce();
        }
    }
    get isAlignLeft(): boolean {
        return this._isAlignLeft;
    }
    @property
    private _alignLeft:number = 0;
    @property({type:cc.Float, tooltip:"左侧偏移", visible(){return this.isAlignLeft}})
    set alignLeft(value: number) {
        this._alignLeft = value;
        this.updateAlignForce();
    }
    get alignLeft(): number {
        return this._alignLeft;
    }

    @property
    private _isAlignRight:boolean = false;
    @property({type:cc.Boolean, tooltip:"右则对齐"})
    set isAlignRight(value: boolean) {
        this._isAlignRight = value;
        if (this._isAlignRight) {
            this.isHorizontalCenter = false;
            this.updateAlignForce();
        }
    }
    get isAlignRight(): boolean {
        return this._isAlignRight;
    }
    @property
    private _alignRight:number = 0;
    @property({type:cc.Float, tooltip:"右则偏移", visible(){return this.isAlignRight}})
    set alignRight(value: number) {
        this._alignRight = value;
        this.updateAlignForce();
    }
    get alignRight(): number {
        return this._alignRight;
    }

    @property
    private _isHorizontalCenter:boolean = false;
    @property({type:cc.Boolean, tooltip:"水平对齐"})
    set isHorizontalCenter(value: boolean) {
        this._isHorizontalCenter = value;
        if (this._isHorizontalCenter) {
            this.isAlignLeft = false;
            this.isAlignRight = false;
            this.updateAlignForce();
        }
    }
    get isHorizontalCenter(): boolean {
        return this._isHorizontalCenter;
    }
    @property
    private _horizontalCenter:number = 0;
    @property({type:cc.Float, tooltip:"水平偏移", visible(){return this.isHorizontalCenter}})
    set horizontalCenter(value: number) {
        this._horizontalCenter = value;
        this.updateAlignForce();
    }
    get horizontalCenter(): number {
        return this._horizontalCenter;
    }

    @property
    private _isVerticallCenter:boolean = false;
    @property({type:cc.Boolean, tooltip:"垂直对齐"})
    set isVerticallCenter(value: boolean) {
        this._isVerticallCenter = value;
        if (this._isVerticallCenter) {
            this.isAlignTop = false;
            this.isAlignBottom = false;
            this.updateAlignForce();
        }
    }
    get isVerticallCenter(): boolean {
        return this._isVerticallCenter;
    }
    @property
    private _verticallCenter:number = 0;
    @property({type:cc.Float, tooltip:"垂直偏移", visible(){return this.isVerticallCenter}})
    set verticallCenter(value: number) {
        this._verticallCenter = value;
        this.updateAlignForce();
    }
    get verticallCenter(): number {
        return this._verticallCenter;
    }

    private _lastParentRect:cc.Rect = null;
    private _lastSelfRect:cc.Rect = null;
    // private _lastPos:cc.Vec3;
    // private _lastData:WidgetData;
    private _isErrorParent:boolean = false;

    // public onLoad() {
    // }

    // public start() {
       
    // }

    // public onEnable() {
    // }

    // public update(dt: number) {
        
    // }

    private updateAlignForce() {
        this._lastParentRect = null;
        this._lastSelfRect = null;
        // this._lastPos = null;
        // Editor.log("updateAlignForce~~~~~~~~~");
    }

    private updateAlign(newPos:cc.Vec3, width:number, height:number) {
        this._isErrorParent = this.checkParentError();
        if (this._isErrorParent) {
            LogMgr.logError("出现循环堆栈调用，目标的【父级节点树】不能是【当前节点的父级】");
            Editor.error("出现循环堆栈调用，目标的【父级节点树】不能是【当前节点的父级】");
            return;
        }

        this._lastParentRect = cc.rect(newPos.x, newPos.y,width, height);

        let from = cc.v3(newPos.x, newPos.y);
        // Editor.log(`from x:${from.x}  y:${from.y}`);
        let to = this.node.parent.convertToNodeSpaceAR(from);
        // Editor.log(`to x:${to.x}  y:${to.y}`);


        let dx:number = to.x + this.horizontalCenter;
        let dy:number = to.y + this.verticallCenter;
        let dw:number = this.node.width;
        let dh:number = this.node.height;
        if (!this.isHorizontalCenter) {
            if (this.isAlignLeft && this.isAlignRight) {
                dw = this._lastParentRect.width - (this.alignLeft + this.alignRight);
                dx = to.x + dw * this.node.anchorX;
            } else {
                if (this.isAlignLeft) {
                    dx = to.x - this._lastParentRect.width * this._target.scaleX * this._target.anchorX + this.alignLeft * this._target.scaleX;
                } if (this.isAlignRight) {
                    dx = to.x + this._lastParentRect.width * this._target.scaleX * this._target.anchorX - this.alignRight * this._target.scaleX;
                }
            }
        }

        if (!this.isVerticallCenter) {
            if (this.isAlignTop && this.isAlignBottom) {
                dh = this._lastParentRect.height - (this.alignTop + this.alignBottom);
                dy = to.y + dh * this.node.anchorY;
            } else {
                if (this.isAlignTop) {
                    dy = to.y + this._lastParentRect.height * this._target.scaleY * (1 - this._target.anchorY) - this.alignTop * this._target.scaleY;
                } if (this.isAlignBottom) {
                    dy = to.y - this._lastParentRect.height * this._target.scaleY * this._target.anchorY + this.alignBottom * this._target.scaleY;
                }
            }
        }

        // Editor.log(`isAlignTop  ${this._lastParentRect.height}  ${this._target.anchorY} ${ this.alignTop}`);
        // Editor.log(`updateAlign  ${dx}  ${dy}  ${dw}  ${dh}`);
        this.node.width = dw;
        this.node.height = dh;
        this._lastSelfRect = cc.rect(dx, dy, this.node.width, this.node.height);
        this.node.position = cc.v3(dx, dy);
    }

    private checkParentError():boolean {
        if (this._target != null) {
            let parent = this._target.parent;

            while (parent != null) {
                if (parent == this.node.parent) {
                    return true;
                }
                parent = parent.parent;
            }
        }
        return false;
    }

    public lateUpdate(dt:number) {
        if (this._isErrorParent) {
            return;
        }

        if (this._target == null || !this._target.activeInHierarchy || !this.node.activeInHierarchy) {
            return;
        }
        
        let p = this._target.convertToWorldSpaceAR(cc.Vec3.ZERO);

        if (this._lastParentRect == null || this._lastSelfRect == null) {
            this.updateAlign(p, this._target.width, this._target.height);
            return;
        }

        if (p.x != this._lastParentRect.x ||
            p.y != this._lastParentRect.y ||
            this._lastParentRect.width != this._target.width ||
            this._lastParentRect.height != this._target.height ||
            this.node.x != this._lastSelfRect.x ||
            this.node.y != this._lastSelfRect.y ||
            this.node.width != this._lastSelfRect.width ||
            this.node.height != this._lastSelfRect.height || 
            this.node.scale != this._target.scale) {

            this.updateAlign(p, this._target.width, this._target.height);
            this.node.scale = this._target.scale;
        }
    }
}