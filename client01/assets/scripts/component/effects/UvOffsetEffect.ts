/*
 * @Author: yg
 * @Date: 2023/05/31
 * @Description: uv滚动效果
 */

import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { resource } from "../../extension/resources/ResourceManager";

const { ccclass, property } = cc._decorator;


@ccclass
export class UvOffsetEffect extends cc.Component {
    @property
    private _speed: cc.Vec2 = new cc.Vec2(0, 0);
    @property({ tooltip: "移动速度，单位：像素" })
    get speed(): cc.Vec2 {
        return this._speed;
    }
    set speed(value: cc.Vec2) {
        this._speed = value;
    }

    public _renderComp: cc.Sprite
    private _originMaterial: cc.Material;
    private _material: cc.MaterialVariant;
    private _loadId: number = 0;

    private _isMaterialValid = false;
    private _curPassTime = 0;

    public onLoad(): void {
        this._renderComp = this.node.getComponent(cc.Sprite);
    }

    public onEnable(): void {
        if (!this._renderComp) return;

        if (!this._originMaterial) {
            let path = ResPathUtils.getMaterialPath("uv-offset");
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
        }

        this._setMaterialValidState(true);
    }

    protected update(dt: number): void {
        if (!this._isMaterialValid) return;

        if (this._material && this._renderComp?.spriteFrame?.textureLoaded()) {
            this._curPassTime += dt;
            
            let spriteFrame = this._renderComp.spriteFrame;
            let texture = spriteFrame.getTexture();
            let rect = spriteFrame.getRect();
            this._material.setProperty('passTime', this._curPassTime);
            this._material.setProperty('speed', cc.v2(this._speed.x / texture.width, this._speed.y / texture.height));
            this._material.setProperty('textureSize', cc.v2(texture.width, texture.height));
            this._material.setProperty('rect', new cc.Vec4(rect.x, rect.y, rect.width, rect.height));
        }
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
            cc.log('uv偏移材质加载失败：', err);
            return;
        }

        if (this._originMaterial) return;
    
        this._originMaterial = asset;
        resource.ResourceManager.sInstance.cacheAsset(this._originMaterial);

        this._material = cc.MaterialVariant.create(asset, this._renderComp);

        this._setMaterialValidState(this._isMaterialValid);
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
}