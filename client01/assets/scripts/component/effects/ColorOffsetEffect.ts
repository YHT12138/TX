/*
 * @Author: yg
 * @Date: 2023/06/07
 * @Description: 亮度调节效果
 */

import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { resource } from "../../extension/resources/ResourceManager";

const { ccclass, property } = cc._decorator;


@ccclass
export class ColorOffsetEffect extends cc.Component {
    @property
    private _maxFactor: number = 0.5;
    @property({ tooltip: "最大加成系数" })
    get maxFactor(): number {
        return this._maxFactor;
    }
    set maxFactor(value: number) {
        this._maxFactor = value;
        this._updateSpeed();
    }

    @property
    private _minFactor: number = -0.5;
    @property({ tooltip: "最小加成系数" })
    get minFactor(): number {
        return this._minFactor;
    }
    set minFactor(value: number) {
        this._minFactor = Math.max(value, -1);
        this._updateSpeed();
    }

    @property
    private _cycleTime: number = 1;
    @property({ tooltip: "变化周期，单位：s" })
    get cycleTime(): number {
        return this._cycleTime;
    }
    set cycleTime(value: number) {
        this._cycleTime = value;
        this._updateSpeed();
    }

    public _renderComp: cc.Sprite
    private _originMaterial: cc.Material;
    private _material: cc.MaterialVariant;
    private _loadId: number = 0;

    private _isMaterialValid = false;

    private _curColorFactor = 0;
    private _multFactor = 1;
    private _speed = 0;

    public onLoad(): void {
        this._renderComp = this.node.getComponent(cc.Sprite);
    }

    public onEnable(): void {
        if (!this._renderComp) return;

        if (!this._originMaterial) {
            let path = ResPathUtils.getMaterialPath("color-offset");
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
        this._curColorFactor = 0;
        this._multFactor = 1;
        this._updateSpeed();
    }

    private _updateSpeed(): void {
        this._speed = (this._maxFactor - this._minFactor) / this._cycleTime;
    }

    protected update(dt: number): void {
        if (!this._isMaterialValid) return;

        if (this._material && this._renderComp?.spriteFrame?.textureLoaded()) {
            let delta = dt * this._speed * this._multFactor;
            this._curColorFactor += delta;
            if (this._curColorFactor >= this._maxFactor) {
                this._multFactor = -1;
            } else if (this._curColorFactor <= this._minFactor) {
                this._multFactor = 1;
            }

            this._material.setProperty('colorFactor', this._curColorFactor);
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