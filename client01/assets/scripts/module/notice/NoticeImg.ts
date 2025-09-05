import { UIMgr } from "../../core/manager/UIMgr";
import { resource } from "../../extension/resources/ResourceManager";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSprite } from "../../extension/game/GameSprite";
import { LogMgr } from "../../extension/log/LogMgr";
import { IPoolInstance } from "../../extension/pool/IPoolInstance";
import { NoticeImgTypes } from "./NoticeImgTypes";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class NoticeImg implements IPoolInstance {
    
    private _root:cc.Node = new cc.Node(NoticeImg.NodeName);
    private _img:GameSprite;
    private _label:cc.Label;
    private _valueStr:string;
    private _active:boolean = false;

    private _loadId:number = 0;

    private _fromImg:GameSprite;
    private _fromLabel:cc.Label;

    public static readonly NodeName = "notice_img_obj";
    private static readonly NodeLabelName = "notice_label_obj";

    public constructor() {
    }

    /**
     * @description: 根据外部显示对象初始化，节点结构为GameSprite套Label
     * @param {cc} rootImg 根节点
     * @param {cc} label 文本
     */
    public initFromCustom(rootImg:GameSprite, label?:cc.Label) {
        this._root.active = false;
        
        this._fromImg = rootImg;
        this._fromLabel = label;

        this.active = false;
    }

    /**
     * @description: 根据类型初始化
     * @param {NoticeImgTypes} type
     */
    public initFromType(type:NoticeImgTypes = NoticeImgTypes.Simple) {
        if (this._img == null) {
            this._img = this._root.addComponent(GameSprite);
        }

        if (type == NoticeImgTypes.HasNum) {
            if (this._label == null) {
                this._label = new cc.Node(NoticeImg.NodeLabelName).addComponent(cc.Label);
                this._label.fontSize = 18
                this._label.node.setPosition(0, -8);
                this.updateFontStyle(this._label, "login/fonts/ttf/stfont_0");

                this._root.addChild(this._label.node);
            }
            this._label.node.active = true;
            
            this._img.source = ResPathUtils.getCommonTexturePath("common/common_icon_tishidi");
        } else {
            if (this._label != null) {
                this._label.node.active = false;
            }

            this._img.source = ResPathUtils.getCommonTexturePath("common/common_img_tishidi_02");
        }

        this.active = false;
    }

    /**
     * @description: 设置或获取红点数字的值
     */
    public get valueStr():string {
        return this._valueStr;
    }
    public set valueStr(value:string) {
        this._valueStr = value;
        if (this._label != null) {
            this._label.string = value;
        }
        if (this._fromLabel != null) {
            this._fromLabel.string = value;
        }
    }

    /**
     * @description: 设置或获取激活状态
     */
    public get active():boolean {
        return this._active;
    }
    public set active(value:boolean) {
        this._active = value;
        if (this._fromImg != null) {
            if (this._fromImg.node != null && this._fromImg.node.active != value) {
                this._fromImg.node.active = value;
            }

            if (this._fromLabel != null && this._fromLabel.node != null && this._fromLabel.node.active != value) {
                this._fromLabel.node.active = value;
            }
            
            this._root.active = false;
        } else {
            if (this._root.active != value) {
                this._root.active = value;
            }
        }
    }

    public get root():cc.Node {
        return this._root;
    }

    public setParent(parent:cc.Node) {
        if (this._root.parent != parent) {
            this._root.removeFromParent();
            this._root.parent = parent;
        }
    }

    public isInStage():boolean {
        if (this._fromImg != null) {
            return true;
        }

        if(this._root && !this._root.isValid){
            return false;
        }

        return UIMgr.Ins.isInStage(this._root);
    }


    /**
     * @description: 更新字体
     * @param {cc} label
     * @param {string} fontPath
     * @return {*}
     */
    private updateFontStyle(label:cc.Label, fontPath:string) {
        this._loadId = resource.ResourceManager.sInstance.load(fontPath, cc.Font, (err: Error, assets: cc.Font) => {
            this._loadId = 0;
            if (err) {
                LogMgr.logWarning("字体加载失败");
                return;
            }
            label.font = assets;
        })
    }

    public impl() : void {

    }

    public recover() : void {
        this.setParent(null);

        if (this._img != null) {
            this._img.setMaterial(0, cc.Material.getBuiltinMaterial('2d-sprite'));
            this._img.source = "";
        }
        if (this._loadId > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._loadId);
            this._loadId;
        }
        this.active = false;

        if (this._fromImg != null) {
            this._fromImg.setMaterial(0, cc.Material.getBuiltinMaterial('2d-sprite'));
            this._fromImg = null;
        }
        this._fromLabel = null;
        this._root.position = cc.v3();
        this._root.scale = 1;

        this._valueStr = "";
    }
}