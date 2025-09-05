/*
 * @Author: yg
 * @Date: 2023/05/04
 * @Description: 阴影组件
 */

import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { resource } from "../../extension/resources/ResourceManager";

const { ccclass, property, requireComponent, executeInEditMode } = cc._decorator;

@ccclass
@requireComponent(cc.RenderComponent)
@executeInEditMode
export class CustomShadowEffect extends BaseComponent {
    @property
    private _color: cc.Color = new cc.Color(0, 0, 0, 255);
    @property({ tooltip: "阴影颜色" })
    get color(): cc.Color {
        return this._color;
    }
    set color(value: cc.Color) {
        let forceUpdate = CC_EDITOR;
        if (!value.equals(this._color) || forceUpdate) {
            this._color = value;
            this._updateShadowColor();
        }
    }

    @property
    private _offset: cc.Vec2 = new cc.Vec2(0, 0);
    @property({ tooltip: "阴影偏移，单位：像素" })
    get offset(): cc.Vec2 {
        return this._offset;
    }
    set offset(value: cc.Vec2) {
        let forceUpdate = CC_EDITOR;
        if (this._offset.x != value.x || this._offset.y != value.y || forceUpdate) {
            this._offset = value;
            this._updateShadowOffset();
        }
    }

    @property
    private _blur: number = 0;
    @property({ tooltip: "阴影模糊程度" })
    get blur(): number {
        return this._blur;
    }
    set blur(value: number) {
        let forceUpdate = CC_EDITOR;
        if (this._blur != value || forceUpdate) {
            this._blur = value;
            this._updateShadowBlur();
        }
    }

    public _renderComp: cc.RenderComponent
    private _originMaterial: cc.Material;
    private _material: cc.MaterialVariant;
    private _loadId: number = 0;

    private _isMaterialValid = false;

    public onLoad(): void {
        this._renderComp = this.node.getComponent(cc.RenderComponent);
    }

    public onEnable(): void {
        if (!this._renderComp) return;

        if (!this._originMaterial) {
            let path = ResPathUtils.getMaterialPath("shadow/custom-2d-shadow");
            if (CC_EDITOR) {
                let res = resource.ResourceManager.sInstance.parseResPath(path);
                if (res.bundleName == "resources") {
                    cc.resources.load(res.resPath, cc.Material, this._matLoadComplete.bind(this));
                } else {
                    // 非resource包会加载报错，暂时没找到原因
                    let fixResPath = resource.ResourceManager.bundlesPrefix + res.bundleName + "/" + res.resPath + '.mtl';
                    const uuid: string = Editor.assetdb.remote.urlToUuid(fixResPath);
                    cc.assetManager.loadAny(uuid, cc.Material, this._matLoadComplete.bind(this));
                }
            } else {
                this._loadId = resource.ResourceManager.sInstance.load(path, cc.Material, this._matLoadComplete.bind(this));
            }
        } else {
            this._initPropertys();
        }

        this._setMaterialValidState(true);
    }

    public onDisable(): void {
        if (!this._renderComp) return;

        if (this._loadId > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._loadId);
            this._loadId = 0;
        }

        this._setMaterialValidState(false);
    }

    public onDestroy(): void {
        if (this._loadId > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._loadId);
            this._loadId = 0;
        }

        if (this._renderComp != null) {
            this._renderComp = null;
        }

        if (this._material != null) {
            this._material.destroy();
            this._material = null;
        }

        if (this._originMaterial != null) {
            resource.ResourceManager.sInstance.uncacheAsset(this._originMaterial);
            this._originMaterial = null;
        }
    }



    private _matLoadComplete(err: Error, asset: cc.Material): void {
        this._loadId = 0;
        if (err != null) {
            cc.log('阴影材质加载失败：', err);
            return;
        }

        if (this._originMaterial) return;
    
        this._originMaterial = asset;
        resource.ResourceManager.sInstance.cacheAsset(this._originMaterial);

        this._material = cc.MaterialVariant.create(asset, this._renderComp);

        this._setMaterialValidState(this._isMaterialValid);

        this._initPropertys();
    }

    private _initPropertys(): void {
        this._updateShadowColor();
        this._updateShadowOffset();
        this._updateShadowBlur();
    }

    private _setMaterialValidState(valid: boolean): void {
        if (!this._renderComp?.isValid) return;

        this._isMaterialValid = valid;
        if (this._material) {
            if (this._isMaterialValid) {
                this._renderComp.setMaterial(0, this._material);
            } else {
                this._renderComp.setMaterial(0, cc.Material.getBuiltinMaterial('2d-sprite'));
            }
        }
    }

    private _updateShadowColor(): void {
        if (this._material) {
            this._material.setProperty('shadowColor', this.color);
        }
    }

    private _updateShadowOffset(): void {
        if (this._material) {
            this._material.setProperty('shadowOffset', this.offset);
        }
    }

    private _updateShadowBlur(): void {
        if (this._material) {
            this._material.setProperty('shadowBlur', this.blur);
        }
    }
}