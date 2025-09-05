/*
 * @Author: yg
 * @Date: 2021/10/20
 * @Description: 通用特效展示界面
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { UIMgr } from "../../../core/manager/UIMgr";
import { resource } from "../../../extension/resources/ResourceManager";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { ViewDarkMask } from "../../../core/view/compoment/ViewDarkMask";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../extension/game/GameSpine";
import { UIEventType } from "../../../extension/view/types/UIEventType";

/**
 * 简单特效直接用 spine 类型播放即可
 * 复杂特效使用 prefab 类型，添加特效预制体和对应组件，由组件控制特效整体流程，注意结束时要调用playEffect函数传递的 doneCB 参数，否则该界面会无法关闭
 * 连续调用时重新播放对应特效，每个特效只会存在一个
 */

/**要加载的特效类型 */
export enum CommonEffectViewArgTyep {
    /**单个特效资源，适合简单的特效，直接播放 */
    spine,
    /**预制体资源，适合复杂特效，需要自己写组件继承 PrefabEffectBase并挂在预制根节点上 */
    prefab,
}

/**特效播放参数 */
export interface ICommonEffectViewEffectParam {
    /**特效类型 */
    type: CommonEffectViewArgTyep;
    /**特效资源路径 */
    source: string;
    /**特效位置，默认(0，0)  */
    pos?: cc.Vec2;
    /**是否显示黑底，默认不显示 */
    showDarkMask?: boolean;

    /**spine类型特效参数：动作名称，不传则以 "/" 分割source字符串后取最后一个（适合大多数情况） */
    actionName?: string;

    /**prefab类型特效参数：播放参数，传回 playEffect 方法 */
    param?: any;
}

export interface ICommonEffectViewData {
    /**要播放的特效列表 */
    effectList: ICommonEffectViewEffectParam[];
}

export abstract class PrefabEffectBase extends BaseComponent {
    /**开始播放特效，播放完毕后需要调用下 doneCB 标识结束 */
    public abstract playEffect(param: any, doneCB: Function): void;
}

@RefClass
export class CommonEffectView extends BaseView {
    /**界面未打开时的参数缓存 */
    private _openParamCache: ICommonEffectViewData[] = [];
    /**保存添加的特效，注意这里认为组件在特效根节点上 */
    private _effectStore: Dictionary<string, GameSpine | PrefabEffectBase> = new Dictionary<string, GameSpine | PrefabEffectBase>();
    /**保存正在加载的预制体特效及其loaderId */
    private _loadPrefabStore: Dictionary<string, number> = new Dictionary<string, number>();
    /**保存已加载好的预制体资源 */
    private _cacheAccest: Dictionary<string, cc.Asset> = new Dictionary<string, cc.Asset>();
    /**保存特效播放的时间点 */
    private _playTiemStore: Dictionary<string, number> = new Dictionary<string, number>();

    private _masker: ViewDarkMask;

    public constructor() {
        super();
        this.skinName = ResPathUtils.getPrefabPath("view/common/commonEffectView");
        this.isPlayDefaultCloseSound = false;

        this._masker = new ViewDarkMask();
        this._masker.init(this);
    }

    protected addEvents(): void {
        super.addEvents();
        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDone, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDone, this);
    }

    /**添加要播放的特效参数，未打开界面时会缓存，外界应统一从这里添加 */
    public addEffectList(arg: ICommonEffectViewData): void {
        if (!this.isInit) {
            this._openParamCache.push(arg);
        } else {
            this._playEffectByArgs([arg]);
        }
    }

    public updateView(arg?: ICommonEffectViewData): void {
        super.updateView(arg);
        if (!arg) return;

        // 这里还是保留吧，也支持直接通过UIMgr打开界面的参数
        this._playEffectByArgs([arg]);
    }

    private _playEffectByArgs(args: ICommonEffectViewData[]): void {
        let showDarkMask = false;
        for (let arg of args) {
            for (let effectData of arg.effectList) {
                if (effectData.showDarkMask) showDarkMask = true;
                switch (effectData.type) {
                    case CommonEffectViewArgTyep.spine:
                        this._addSpineEffect(effectData);
                        break;
                    case CommonEffectViewArgTyep.prefab:
                        this._addPrfabEffect(effectData);
                        break;
                }
            }
        }

        this._masker.active = showDarkMask;
        this._checkClose();
    }

    private _addSpineEffect(arg: ICommonEffectViewEffectParam): void {
        let actionName = arg.actionName;
        if (!actionName) {
            let splitStrs = arg.source.split("/");
            actionName = splitStrs[splitStrs.length - 1];
        }
        let key = `${arg.source}+${actionName}`;
        let spine = this._effectStore.getValue(key) as GameSpine;
        if (!spine) {
            spine = this._getNode(arg.pos).addComponent(GameSpine);
            spine.source = arg.source;
            this._cacheEffect(key, spine);
        }
        spine.play(actionName, false, true);
        spine.setCompleteListener(() => {
            spine.setCompleteListener(null);
            this._endEffect(key, spine.node);
        })
    }

    private _addPrfabEffect(arg: ICommonEffectViewEffectParam): void {
        let key = arg.source;
        let prefabEffect = this._effectStore.getValue(key) as PrefabEffectBase;
        if (!prefabEffect) {
            if (!this._loadPrefabStore.getValue(key)) {
                let loaderId = resource.ResourceManager.sInstance.load(arg.source, cc.Prefab, (err: Error, prefab: cc.Prefab) => {
                    this._loadPrefabStore.remove(key);
                    if (err != null) {
                        this.logError("特效预制体加载失败:", arg.source);
                        this._endEffect(key);
                        return;
                    }

                    resource.ResourceManager.sInstance.cacheAsset(prefab);
                    this._cacheAccest.add(key, prefab);

                    let node = this._getNode(arg.pos, prefab);
                    let component = node.getComponent(PrefabEffectBase);
                    this._cacheEffect(key, component);
                    this._playPrefabEffect(component, arg);
                })
                this._loadPrefabStore.add(key, loaderId);
            }
        } else {
            this._playPrefabEffect(prefabEffect, arg);
        }
    }

    private _playPrefabEffect(component: PrefabEffectBase, arg: ICommonEffectViewEffectParam): void {
        let key = arg.source;
        this._playTiemStore.add(key, new Date().getTime());
        let playTime = this._playTiemStore.getValue(key);
        component.playEffect(arg.param, () => {
            // 这里需要判定下是否是同一批次的关闭回调，否则可能上一次的关闭回调把新的播放给关闭了
            if (this._playTiemStore.getValue(key) == playTime) {
                resource.ResourceManager.sInstance.uncacheAsset(this._cacheAccest.getValue(key));
                this._cacheAccest.remove(key);
                this._endEffect(key, component.node);
            }
        });
    }

    private _getNode(pos?: cc.Vec2, prefab?: cc.Prefab): cc.Node {
        let node = prefab ? cc.instantiate(prefab) : new cc.Node();
        pos && node.setPosition(pos);
        return node;
    }

    private _cacheEffect(key: string, component: GameSpine | PrefabEffectBase): void {
        this.root.addChild(component.node);
        this._effectStore.add(key, component);
    }

    private _endEffect(key: string, node?: cc.Node): void {
        node && node.destroy();
        this._effectStore.remove(key);
        this._checkClose();
    }

    private _onViewOpenAnimationDone(uiMgr: UIMgr, args: any[]): void {
        if (args[0] == this.name) {
            this._playEffectByArgs(this._openParamCache);
            this._openParamCache = [];
        }
    }

    private _checkClose(): void {
        if (this._effectStore.length < 1 && this._loadPrefabStore.length < 1) {
            this.close();
        }
    }

    protected onClose(): void {
        super.onClose();

        this._masker.active = false;
        this._playTiemStore.clear();

        if (this._openParamCache.length > 0) {
            this.logWarning(this.name, ":存在未播放的特效参数，数据:", this._openParamCache);
            this._openParamCache = [];
        }

        if (this._effectStore.length > 0) {
            this.logWarning(this.name, ":存在未销毁的特效节点，数据:", this._effectStore);
            this._effectStore.foreach((key, component) => component.node.destroy());
            this._effectStore.clear();
        }

        if (this._loadPrefabStore.length > 0) {
            this.logWarning(this.name, ":存在正在加载的预制体特效，数据:", this._loadPrefabStore);
            this._loadPrefabStore.foreach((key, loaderId) => resource.ResourceManager.sInstance.stopLoad(loaderId));
            this._loadPrefabStore.clear();
        }

        if (this._cacheAccest.length > 0) {
            this.logWarning(this.name, ":存在未解引用的预制体资源，数据:", this._cacheAccest);
            this._cacheAccest.foreach((key, asset) => resource.ResourceManager.sInstance.uncacheAsset(asset));
            this._cacheAccest.clear();
        }
    }
}