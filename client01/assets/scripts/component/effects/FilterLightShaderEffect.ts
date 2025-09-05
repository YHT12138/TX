/**
 * @description: 
 * @author: Zeros
 */

import { resource } from "../../extension/resources/ResourceManager";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { LogMgr } from "../../extension/log/LogMgr";
import { UpdateMgr } from "../../extension/update/UpdateMgr";

const { ccclass, property, menu, executeInEditMode } = cc._decorator;

@ccclass
@executeInEditMode
@menu("动画/FilterLightShaderEffect(过滤光))")
export class FilterLightShaderEffect extends cc.Component {
    @property({ tooltip: "预览" })
    get isPreview(): boolean {
        return this._isPreview;
    }
    set isPreview(value: boolean) {
        this._isPreview = value;
        if (!this._isPreview) {
            if (this._material != null) {
                this._material.setProperty('centerPos', cc.v2(0.5, 0.5));
            }
        }
    }

    @property({ tooltip: "速度(0~5)", range: [0, 5] })
    get speed(): number {
        return this._speed;
    }
    set speed(value: number) {
        if (this._speed == value)
            return;

        this._speed = value;
    }


    @property({ tooltip: "颜色" })
    get color(): cc.Color {
        return this._color;
    }
    set color(value: cc.Color) {
        this._color = value;
        this._material.setProperty('color', this._color);
    }

    @property({ tooltip: "角度" })
    get angle(): number {
        return this._angle;
    }
    set angle(value: number) {
        this._angle = value;
        this._material.setProperty('angle', this._angle);
    }

    @property({ tooltip: "尺寸" })
    get size(): number {
        return this._size;
    }
    set size(value: number) {
        this._size = value;
        this._material.setProperty('size', this._size);
    }

    @property({ tooltip: "位置" })
    get ppos(): number {
        return this._pos;
    }
    set ppos(value: number) {
        this._ppos = value;
        this._material.setProperty('centerPos', cc.v2(this._ppos, this._ppos));
    }

    @property({ tooltip: "开始延迟" })
    public startDelay: number = 0;
    @property({ tooltip: "结束延迟"})
    public endDelay: number = 0;

    @property
    private _speed: number = 0.2;
    @property
    private _color: cc.Color = cc.Color.WHITE;
    @property
    private _angle: number = 0;
    @property
    private _size: number = 0.1;
    @property
    private _isPreview: boolean = false;
    @property
    private _ppos: number = 0.5;


    private _sprite: cc.Sprite;
    private _material: cc.Material;
    private _pos: number = 0;
    private _loadId: number = 0;

    private _loadAsset: cc.Asset;

    private static Path = ResPathUtils.getShaderPath("filter-light/filter-light-mat");

    public onLoad() {
        if (this._sprite == null) {
            this._sprite = this.node.getComponent(cc.Sprite);
        }

        if (CC_EDITOR) {
            cc.resources.load(FilterLightShaderEffect.Path, cc.Material, (err: Error, asset: cc.Material) => {
                if (err != null)
                    return;

                this.matLoadComplete(asset);
            });
        } else {
            this._loadId = resource.ResourceManager.sInstance.load(FilterLightShaderEffect.Path, cc.Material, (err: Error, asset: cc.Material) => {
                this._loadId = 0;
                if (err != null)
                    return;

                this._loadAsset = asset;
                resource.ResourceManager.sInstance.cacheAsset(this._loadAsset);
                this.matLoadComplete(asset);
            });
        }

        window[this.node.parent.name] = this;
    }

    private matLoadComplete(asset: cc.Material) {
        this._material = cc.MaterialVariant.create(asset, this._sprite);
        this._sprite.setMaterial(0, this._material);
        this.initMaterialInfo();
    }


    private initMaterialInfo() {
        this._material.setProperty('color', this._color);
        this._material.setProperty('centerPos', cc.v2(0, 0));
        this._material.setProperty('angle', this._angle);
        this._material.setProperty('size', this.size);
    }

    public doStart() {
        this.onEnable();
    }
    public doStop() {
        this.onDisable();
    }

    public onEnable() {
        this._pos = 0;
        if (!CC_EDITOR) {
            UpdateMgr.Ins.addLateUpdateHandler(this);
        }
    }

    public onDisable() {
        if (!CC_EDITOR) {
            UpdateMgr.Ins.removeLateUpdateHandler(this);
            if (this._material != null) {
                this._material.setProperty('centerPos', [-this._size, -this._size]);
            }
        }
    }

    public lateUpdate(deltaTime: number) {
        if (CC_EDITOR && this.isPreview) {
            this.onLateUpdate(deltaTime);
            // LogMgr.log(deltaTime);
        }
    }

    public onLateUpdate(deltaTime: number) {
        let vector = deltaTime * this._speed;
        let range = 1 + this._size + this.startDelay * this._speed + this.endDelay * this._speed;
        this._pos = (this._pos + vector) % range;
        let p = this._pos - this._size * 0.5 - (this.startDelay * this._speed);

        if (this._material != null) {
            this._material.setProperty('centerPos', cc.v2(p, p));
        }

        // LogMgr.log(range, p, this.node.parent.name, this._size);

        // let centerPos = cc.v2(p, p);
        // let angleInRadians = (Math.PI / 180) * this._angle;
        // let dis = 0;
        // if (this.angle % 180 != 0) {
        //     let lightOffsetX = centerPos.x - centerPos.y / Math.tan(angleInRadians);
        //     // let dx = lightOffsetX + (1.0 - v_uv0.y) / tan(angleInRadians);

        //     LogMgr.log(this.node.parent.name, "角度", Math.tan(angleInRadians), centerPos.y / Math.tan(angleInRadians), centerPos.x);
        //     LogMgr.log(this.node.parent.name, lightOffsetX);
        // }
    }

    public onDestroy() {
        if (this._loadId > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._loadId);
            this._loadId = 0;
        }

        if (this._material != null) {
            this._material.destroy();
            this._material = null;
        }

        if (this._sprite != null) {
            this._sprite = null;
        }

        if (this._loadAsset != null) {
            resource.ResourceManager.sInstance.uncacheAsset(this._loadAsset);
            this._loadAsset = null;
        }
    }
}