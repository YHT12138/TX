import { EaseType } from '../../../extension/view/types/EaseType';
import { EaseUtils } from '../../../extension/view/utils/EaseUtils';
import { NoticeParams } from '../../../module/notice/NoticeMgr';
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { TabBarItemComponent } from './TabBarItemComponent';
import { GameTabBarItemComponent } from './GameTabBarItemComponent';
const { ccclass, property } = cc._decorator;

export interface ITabBarItemData {
    icon?: string;
    iconSelect?: string;
    text?: string;
    textSize?: number;
    /**字体固定颜色 */
    fontFixedColor?: string;
    index?: number;
    isAll?: boolean;
    isSelected?: boolean;
    backgroundSelected?: string;
    background?: string;
    foreground?: string;
    notice?: number,
    noticeParams?: NoticeParams,           //红点的额外参数
    needFlowEffect?: boolean,
    notAllowTap?: boolean,      //直接禁止点击
    notAllowTapTip?: string,   //禁止点击时点击的飘字
    onClick?: (index: number) => void; // 可以单独设置，也可以统一设置

    /**特效信息 */
    spineInfo?: {
        path?: string,
        action?: string,
        isLoop?: boolean,
    }
}

@ccclass
export class TabBarComponent extends BaseComponent {

    @property(cc.Prefab)
    tabItemPrefab: cc.Prefab = undefined;

    @property(cc.Node)
    tabItemNode: cc.Node = undefined;


    @property(cc.Node)
    selectNode: cc.Node = undefined;

    canDisselect: boolean = false;

    defaultSelectNone: boolean = false;

    static readonly NONE: number = -9999;

    private _data: ITabBarItemData[];
    private isSelectNotClick: boolean = false;

    private _currentIndex: number = TabBarComponent.NONE;
    private _tween: cc.Tween<cc.Node>;
    private _onItemSelectCallback: (index: number, data?: ITabBarItemData) => void = undefined;

    setData(data: ITabBarItemData[]) {
        this._data = data;
        if (!this.defaultSelectNone) {
            if (this._currentIndex == TabBarComponent.NONE) {
                this._currentIndex = data[0].index ?? 0;
            }
        }
        this.updateWhenDataChanged();
    }
    setIsSelectNotClick(data: boolean) {
        this.isSelectNotClick = data;
    }

    set currentIndex(index: number) {
        this._currentIndex = index;
    }

    get currentIndex(): number {
        return this._currentIndex;
    }

    setIndex(index: number, callFunc = true) {
        this.onItemSelected(index, callFunc)
    }

    set onItemSelectCallback(callback: (index: number, data?: ITabBarItemData) => void) {
        this._onItemSelectCallback = callback;
    }

    private onItemSelected(index: number, callFunc: boolean = true) {
        if (this.isSelectNotClick && index == this.currentIndex) {
            return;
        }
        if (this.canDisselect) {
            if (this.currentIndex != index) {
                this.currentIndex = index;
            } else {
                this.currentIndex = TabBarComponent.NONE;
            }
        } else {
            this.currentIndex = index;
        }
        this.updateItemsWithoutRemove();
        if (callFunc && this._onItemSelectCallback) {
            this._onItemSelectCallback(this.currentIndex, this._data[this.currentIndex]);
        }
        for (let i = 0; i < this._data.length; i++) {
            if (this._data[i].index == this.currentIndex && this._data[i].onClick) {
                this._data[i].onClick(this.currentIndex);
                break;
            }
        }
        if (this.selectNode) {
            // layout组件在下一帧才更新位置，这里到下一帧再调用动效，也可以在本帧拿到layout组件直接更新，但没必要
            this.scheduleOnce(() => {
                this._doMoveTween(this.node.children[this.currentIndex].position);
            }, 0);
        }
    }

    updateWhenDataChanged() {
        if (this._data && (this.tabItemPrefab || this.tabItemNode)) {
            if (this.tabItemNode && this.tabItemNode.parent) {
                this.tabItemNode.parent.removeChild(this.tabItemNode);
            }
            let rebuild: boolean = false;
            if (this.node.children.length != this._data.length) {
                let children: cc.Node[] = [];
                for (let i = 0; i < this.node.children.length; i++) {
                    children.push(this.node.children[i]);
                }
                this.node.removeAllChildren();
                for (let i = 0; i < children.length; i++) {
                    children[i].active = false;
                    children[i].destroy();
                }
                children.splice(0);
                rebuild = true;
            }

            for (let i = 0; i < this._data.length; i++) {
                let node = rebuild ? (this.tabItemPrefab ? cc.instantiate(this.tabItemPrefab) : cc.instantiate(this.tabItemNode)) : this.node.children[i];
                if (rebuild) {
                    this.node.addChild(node);
                }
                if (this._data[i].index == undefined) {
                    this._data[i].index = i;
                }
                this._data[i].isSelected = this._data[i].index == this._currentIndex;
                let itemComponent = node.getComponent(TabBarItemComponent) || node.getComponent(GameTabBarItemComponent);
                if (itemComponent) {
                    itemComponent.setData(this._data[i]);
                    itemComponent.onClickCallbackFromTabBar = this.onItemSelected.bind(this);
                }
            }
        }
    }

    private updateItemsWithoutRemove() {
        if (!this._data) return
        for (let i = 0; i < this.node.children.length; i++) {
            let node = this.node.children[i];
            this._data[i].isSelected = this._data[i].index == this._currentIndex;
            let itemComponent = node.getComponent(TabBarItemComponent) || node.getComponent(GameTabBarItemComponent);
            if (itemComponent) {
                itemComponent.setData(this._data[i]);
            }
        }
    }


    /**
     * @description: 清空动画
     */
    private _clearTween() {
        if (this._tween != null) {
            this._tween.stop();
            this._tween = null;
        }
    }

    /**
     * @description: 执行移动动画
     */
    private _doMoveTween(toPosition: cc.Vec3) {
        this._clearTween();
        // console.log("坐标啊", toPosition.x)
        toPosition.y = this.selectNode.position.y;
        this._tween = cc.tween(this.selectNode);
        this._tween.to(0.3, { position: toPosition }, { easing: EaseUtils.GetEaseFun(EaseType.OutCirc) })
        this._tween.call(this._tweenMoveDoneHandler.bind(this));
        this._tween.start();
    }

    /**
     * @description: 移动结束
     */
    private _tweenMoveDoneHandler() {
        this._tween = null;
    }


    public get data() {
        return this._data;
    }

    public onDestroy(): void {
        if (this.tabItemNode && !this.tabItemNode.parent) {
            this.tabItemNode.destroy();
        }
    }
}
