import { ResBase } from "../view/compoment/ResBase";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-30 11:31:46
 * @LastEditors: yf
 * @LastEditTime: 2023-02-03 15:57:33
 */
export class BaseItemRender<T> {

    public index: number = -1

    private _root: cc.Node
    private _resBase: ResBase;
    /**
         * @description: 资源分析器
         */
    protected get ResBase(): ResBase {
        return this._resBase;
    }

    /**
     * @description:
     * @param {cc} root
     * @return {*}
     */
    public init(root: cc.Node): void {
        this._root = root
        if (this._resBase == null) this._resBase = new ResBase();

        this._resBase.init(this._root);
        if (this._parent) {
            this.parent = this._parent
        }
        this._root.x = this._x
        this._root.y = this._y
    }

    get root() {
        return this._root
    }

    private _parent: cc.Node
    set parent(p: cc.Node) {
        this._parent = p
        if (!this._root) return
        if (p == this._root.parent) return
        if (!p) {
            this._root.removeFromParent()
        } else {
            this._root.removeFromParent();
            p.addChild(this._root)
        }
    }

    private _data: T
    get data() {
        return this._data
    }
    set data(value: T) {
        this._data = value
    }
    public onDataChanged() {

    }

    private _x: number = 0
    get x() {
        return this._x
    }
    set x(value: number) {
        this._x = value
        //XYZ有同值检测 不会有额外消耗
        this._root && (this._root.x = value)
    }

    private _y: number = 0
    get y() {
        return this._y
    }
    set y(value: number) {
        this._y = value
        //XYZ有同值检测 不会有额外消耗
        this._root && (this._root.y = value)
    }
}