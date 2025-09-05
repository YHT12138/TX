import { List } from "../basecore/List";
import { GameSprite } from "../game/GameSprite";
import { resource } from "../resources/ResourceManager";

/**
 * @description: 
 * @author: Zeros
 */
const { ccclass, menu, executeInEditMode } = cc._decorator;

@ccclass
@menu("UI/BlackEffect(压黑效果)")
@executeInEditMode
export class BlackEffect extends cc.Component {
    /**需要压黑状态的可渲染组件列表 */
    private _renderList: List<cc.RenderComponent> = new List<cc.RenderComponent>();

    private _isBlack: boolean = true;

    private _materials: cc.Material[] = undefined;
    public get materials(): cc.Material[] {
        return this._materials;
    }
    public set materials(value: cc.Material[]) {
        if (this._materials) {
            resource.ResourceManager.sInstance.uncacheAsset(this._materials);
        }
        this._materials = value;
        if (this._materials) {
            resource.ResourceManager.sInstance.cacheAsset(this._materials);
        }
    }
    private _loader: number = 0;

    public onLoad() {
        this._addList(cc.Sprite, this._renderList);
        this._addList(GameSprite, this._renderList);
        this._addList(cc.Label, this._renderList);
        this._addList(sp.Skeleton, this._renderList);
    }

    public onEnable() {
        let rootPath = "resources/" + "materials/";
        let path = [rootPath + ("2d-black-sprite"), rootPath + ("black-spine")];
        if (!this.materials) {
            if (CC_EDITOR) {
                Editor.log("加载 ", path);
                cc.resources.load(path, cc.Material, this.loadFinish.bind(this));
            } else {
                this._loader = resource.ResourceManager.sInstance.loadList(path, cc.Material, this.loadFinish.bind(this));
            }
        }

        this._setBlackState(true);
    }

    public onDisable() {
        if (this._loader > 0) {
            if (CC_EDITOR) {

            } else {
                resource.ResourceManager.sInstance.stopLoad(this._loader);
            }
            this._loader = 0;
        }

        this._setBlackState(false);
    }

    public onDestroy() {
        this._renderList.clear();
        this.materials = null;
    }

    private _addList(component: { prototype: cc.RenderComponent }, parentList: List<cc.RenderComponent>): void {
        let components = this.node.getComponentsInChildren(component);
        if (components.length > 0) {
            for (let i = 0; i < components.length; i++) {
                let component = components[i];
                parentList.add(component);
            }
        }
    }

    /**
     * 设置渲染组件的材质
     * @param isBlack 压黑状态
     */
    private _setBlackState(isBlack: boolean): void {
        if (this.materials) {
            this._renderList.forEach((render) => {
                if(render.isValid){
                    if (render instanceof sp.Skeleton) {
                        render.setMaterial(0, isBlack ? this.materials[1] : cc.Material.getBuiltinMaterial('2d-spine'));
                    } else {
                        render.setMaterial(0, isBlack ? this.materials[0] : cc.Material.getBuiltinMaterial('2d-sprite'));
                    }
                }
            });
        } else {
            this._isBlack = isBlack;
        }
    }

    private loadFinish(err: Error, data: cc.Material[]) {
        if (!err) {
            if (!this.isValid) return
            this.materials = data;
            if (this.enabled)
                this._setBlackState(this._isBlack);
        } else {
            console.log("加载压黑材质失败", err);
        }
        this._loader = 0;
    }
}