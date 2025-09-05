
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../extension/log/BaseLog";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { ResBase } from "../../../extension/view/compoment/ResBase";


@RefClass
export class SubView extends BaseLog {
    protected _root: cc.Node;
    private _resBase: ResBase;
    private _name:string;

    public constructor() {
        super();
        this._name = ClassUtils.getClassName(this);
    }
    /**
     * @description: 名字 
     */
    public get name(): string {
        return this._name;
    }

    /**
     * @description: 显示对象
     */
    public get root(): cc.Node {
        return this._root;
    }

    /**
     * @description: 初始化
     * @param root 通过根节点初始化View
     */
    public init(root: cc.Node) {
        if (this._root != null)
            return;

        this._root = root;

        if (this._resBase == null) {
            this._resBase = new ResBase();
        }

        this._resBase.init(root);
    }

    /**
     * @description: 初始化运行数据
     */    
    public initRunData(args: any) {
        
    }

    /**
     * @description: 是否初始化完成
     */
    public get isInit(): boolean {
        return this._root != null;
    }

    public updateView(...args: any) {
        return
    }

    /**
     * @description: 显示界面内容
     */
    public show() {
        if (this._root != null)
            this._root.active = true;

        this.addEvents();
    }

    /**
     * @description: 焦点发生变化时调用
     */
    public onFocusUpdate(value: boolean) {

    }


    /**
     * @description: 隐藏界面内容
     * @param {type} 
     */
    public hide() {
        if (this._root != null)
            this._root.active = false;

        this.removeEvents();
    }


    /**
     * @description: 添加事件侦听
     * @param {type} 
     */
    protected addEvents() {

    }


    /**
     * @description: 移除事件侦听
     * @param {type} 
     */
    protected removeEvents() {

    }

    /**
     * @description: 资源分析器
     */
    protected get ResBase(): ResBase {
        return this._resBase;
    }

    /**
     * @description: 销毁
     */
    public dispose() {
        this.hide();

        if (this._resBase != null) {
            this._resBase.dispose();
            this._resBase = null;
        }

        if (this._root != null) {
            this._root.destroy();
            this._root = null;
        }
    }
}