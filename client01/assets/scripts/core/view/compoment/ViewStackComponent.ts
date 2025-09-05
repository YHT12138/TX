/*
 * @Author: your name
 * @Date: 2021-07-22 14:37:02
 * @LastEditTime: 2022-02-23 14:57:50
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/extension/view/compoment/ViewStackComponent.ts
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { View } from "../../../extension/view/compoment/View";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { UIMgr } from "../../manager/UIMgr";
const { ccclass, property } = cc._decorator


@ccclass
export class ViewStackComponent extends BaseComponent {


    @property(cc.Node)
    public content: cc.Node = undefined;

    private _curView: View;

    //View实例的缓存库，所有界面都存在这里
    protected _instanceStore: Dictionary<string, View> = new Dictionary<string, View>();

    /**
     * @description: 打开指定的UI
     * @param classInfo 指定的窗口信息
     * @param viewParams 附带参数
     */
    public open<T extends View>(classInfo: { new(): T } | string, viewParams?: any): View {
        if (classInfo == null) return null;

        let className: string = ClassUtils.getClassName(classInfo);
        if (this._curView != null && this._curView.name != className) {
            //关闭旧界面，关闭后还需要打开新的，去掉return
            this.cloaseByName(this._curView.name);
            // return;
        }

        let view = this._instanceStore.getValue(className);
        if (view == null) {
            view = ClassUtils.getIns(className) as View;
            this._instanceStore.add(className, view);
        }

        if (view != null) {
            //窗口已经存在
            if (view.isInit) {
                //初始化后才能再次打开，关闭旧页面调用了hide，这里要再调用下show
                // 延迟，等待页面注册事件
                setTimeout(() => {
                    view.show();
                    view.initRunData(viewParams)
                    view.updateView(viewParams);
                }, 0);
            } else {
                view.loadSkin(viewParams, this.viewOpenDoneHandler.bind(this), false);
            }

            view.parent = this.content

            // 赋值以执行关闭旧页面逻辑
            this._curView = view;
        }

        UIMgr.Ins.dispatchEvent(UIEventType.Open, view.name);

        return view;
    }

    /**
     * @description: 窗口加载完毕并播放完动画
     * @param {string} name
     */
    private viewOpenDoneHandler(name: string) {
        UIMgr.Ins.dispatchEvent(UIEventType.OpenAnimationDone, name);
    }

    /**
     * @description: 根据名字关闭界面
     * @param {string} className
     * @return {*}
     */
    private cloaseByName(className: string) {
        if (!this.isOpenByName(className))
            return;

        this._curView.hide();
        this._curView = null;
    }

    onDisable() {
        if (this._curView) {
            this._curView.hide();
            this._curView = null;
        }
    }

    /**
     * @description: 指定的View是否处于打开状态
     * @param {type}
     */
    public isOpen<T extends View>(classInfo: { new(): T }): boolean {
        if (classInfo == null)
            return false;

        let className: string;
        if (typeof classInfo == "string") {
            className = classInfo;
        } else {
            className = ClassUtils.getClassName(classInfo);
        }

        return this.isOpenByName(className);
    }

    /**
     * @description: 根据名字判断是否已经打开
     * @param {string} className
     */
    private isOpenByName(className: string): boolean {
        return this._curView != null && this._curView.name == className;
    }

    public getCurView(): View {
        return this._curView;
    }

    /**
     * @description: 被动销毁
     */
    public onDestroy() {
        // if (this._instanceStore != null && this._instanceStore.length > 0) {
        //     for (let i = 0; i < this._instanceStore.length; i++) {
        //         let view = this._instanceStore.getValueByIndex(i);
        //         view.dispose();
        //     }
        //     this._instanceStore.clear();
        // }
    }

    public dispose() {
        if (this._instanceStore != null && this._instanceStore.length > 0) {
            for (let i = 0; i < this._instanceStore.length; i++) {
                let view = this._instanceStore.getValueByIndex(i);
                view.hide();
                view.destroy();
            }
            this._instanceStore.clear();
        }
        this._curView = undefined;
    }
}