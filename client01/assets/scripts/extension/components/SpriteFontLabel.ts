/**
 * @description: 
 * @author: Zeros
 */
import { List } from "../basecore/List";
import { LogMgr } from "../log/LogMgr";
import { ResBase } from "../view/compoment/ResBase";


const { ccclass, property, executeInEditMode, requireComponent, menu } = cc._decorator;

@ccclass
@requireComponent(cc.Layout)
@executeInEditMode
@menu("字体/SpriteFontLabel(位图字体)")
export class SpriteFontLabel extends cc.Component {

    @property(cc.Prefab)
    get Prefab(): cc.Prefab {
        return this._Prefab;
    }
    set Prefab(value: cc.Prefab) {
        this._Prefab = value;
        this.updateStore();
    }

    @property
    get Label(): string {
        return this._Label;
    }
    set Label(value: string) {
        this._Label = value;
        this.updateLabel();
    }

    @property
    get Spacing(): number {
        return this._Spacing;
    }
    set Spacing(value: number) {
        this._Spacing = value;
        this.updateSpacing();
    }

    @property(cc.Prefab)
    _Prefab: cc.Prefab = null;

    @property
    _Label: string = "";

    @property
    _Spacing: number = 0;

    private m_ResBase: ResBase;
    private m_Layout: cc.Layout;
    private m_Sprites: List<cc.Sprite> = new List<cc.Sprite>();
    private m_IsInit: boolean = false;

    public onLoad() {
        this.m_Layout = this.getComponent(cc.Layout);
        this.m_Layout.type = cc.Layout.Type.HORIZONTAL;
        this.m_Layout.resizeMode = cc.Layout.ResizeMode.CONTAINER;
        // let uiTransform = this.node.getComponent(cc.UITransform);
        // if (uiTransform) {
        //     uiTransform.height = 0;
        // }

        this.m_IsInit = true;

        // this.node.setContentSize(0, 0);
        this.updateStore();
        this.updateLabel();
        this.updateSpacing();
    }

    /**
     * @description: 更新资源库
     */
    private updateStore() {
        if (this.Prefab == null)
            return;

        if (this.m_ResBase != null)
            this.m_ResBase.dispose();

        this.m_ResBase = new ResBase();
        this.m_ResBase.init(cc.instantiate(this.Prefab), true, true);

        this.updateLabel();
    }

    /**
     * @description: 更新显示
     */
    private updateLabel() {
        if (!this.m_IsInit)
            return;

        this.ClearSprites();
        if (this.m_ResBase == null) {
            LogMgr.logWarning("缺少字体资源")
            return;
        }

        if (this._Label.length > 0) {
            for (let i = 0; i < this._Label.length; i++) {
                let char = this._Label.charAt(i);


                if (i >= this.m_Sprites.length) {
                    let newNode = new cc.Node();
                    let newSprite = newNode.addComponent(cc.Sprite);
                    this.node.addChild(newNode);
                    this.m_Sprites.add(newSprite);
                }

                let sprite = this.m_Sprites.get(i);
                sprite.node.name = char;
                sprite.spriteFrame = this.GetFrame(char);
                sprite.node.active = true;
            }
        }
    }

    /**
     * @description: 获取图片资源
     * @param char
     */
    private GetFrame(char: string): cc.SpriteFrame {
        let sprite = this.m_ResBase.getComponent<cc.Sprite>(char, cc.Sprite);
        if (sprite == null) {
            LogMgr.logError("无法获取资源:", char);
            return null;
        }

        return sprite.spriteFrame;
    }

    /**
     * @description: 直接设置引用库
     * @param resBase 资源库
     * @param isUpdateLabel 是否更新显示
     */
    public SetResBase(resBase: ResBase, isUpdateLabel: boolean = true) {
        this.m_ResBase = resBase;

        if (isUpdateLabel)
            this.updateLabel();
    }

    /**
     * @description: 更新间隔
     */
    private updateSpacing() {
        this.m_Layout.spacingX = this._Spacing;
    }

    /**
     * @description: 清理显示
     */
    public ClearSprites() {
        if (this.m_Sprites.length > 0) {
            for (let i = 0; i < this.m_Sprites.length; i++) {
                this.m_Sprites.get(i).node.active = false;
            }
        }
    }

    public onDestroy() {
        if (this.m_Sprites.length > 0) {
            for (let i = 0; i < this.m_Sprites.length; i++) {
                this.m_Sprites.get(i).node.destroy();
            }
            this.m_Sprites.clear();
        }

        if (this.m_ResBase != null) {
            this.m_ResBase.dispose()
            this.m_ResBase = null;
        }

        this.m_Layout = null;
    }
}