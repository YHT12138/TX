/*
 * @Author: yf
 * @Date: 2021-07-23 13:56:33
 * @LastEditTime: 2023-07-19 16:09:27
 * @LastEditors: yf
 * @Description: 使用GameSprite的富文本 src传的是GameSprite使用的source路径 默认大小是83 如果需要改变大小 使用imageWidth imageHeight
 */

import { LangParser } from "../../config/LangParser";
import { SettingModule } from "../../module/setting/SettingModule";
import { LanguageType } from "../language/LanguageType";
import { GameSprite } from "./GameSprite";

const { ccclass, menu } = cc._decorator

@ccclass
@menu("UI/GameRichText(富文本)")
export class GameRichText extends cc.RichText {

    private useImgs: cc.Node[] = []
    private unuseImgs: cc.Node[] = []

    private _needRecycleImg = false

    protected onLoad(): void {
        if (!CC_EDITOR) {
            let lang = SettingModule.Ins.language;
            if (lang != LanguageType.Chinese && lang != LanguageType.Default) {
                this.string = LangParser.getPrefab(this.string);
            }
        }
    }


    protected start(): void {
        if (!this.imageAtlas) {
            //引擎源码渲染图片时有非空判断 必须有个值
            this.imageAtlas = new cc.SpriteAtlas()
        }
    }


    private _getImg() {
        if (this.unuseImgs.length > 0) {
            let node = this.unuseImgs.pop()
            this.node.addChild(node);
            this.useImgs.push(node)
            return node
        } else {
            let node = new cc.PrivateNode()
            node.addComponent(GameSprite)
            this.useImgs.push(node)
            this.node.addChild(node);
            return node
        }
    }


    private _recycleImg() {
        this.useImgs.forEach((node: cc.Node) => {
            node.removeFromParent();
        });

        this.unuseImgs = this.unuseImgs.concat(this.useImgs)
        this.useImgs.length = 0
        this._needRecycleImg = false
    }

    _updateRichText() {
        if (!this.enabledInHierarchy) return;
        this._needRecycleImg = true
        //@ts-ignore
        return super._updateRichText()
    }

    _addLabelSegment(stringToken, styleIndex) {
        if (this._needRecycleImg) {
            this._recycleImg()
        }
        //@ts-ignore
        let labelSegment = super._addLabelSegment(stringToken, styleIndex)
        //@ts-ignore
        labelSegment._renderFlag &= ~cc.RenderFlow.FLAG_DONOTHING
        return labelSegment;
    }

    _addRichTextImageElement(richTextElement) {
        if (this._needRecycleImg) {
            this._recycleImg()
        }

        let spriteFrameName = richTextElement.style.src;
        let spriteNode = this._getImg()

        let spriteComponent = spriteNode.getComponent(GameSprite);
        spriteComponent.type = cc.Sprite.Type.SLICED;
        spriteComponent.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        spriteComponent.source = spriteFrameName

        switch (richTextElement.style.imageAlign) {
            case 'top':
                spriteNode.setAnchorPoint(0, 1);
                break;
            case 'center':
                spriteNode.setAnchorPoint(0, 0.5);
                break;
            default:
                spriteNode.setAnchorPoint(0, 0);
                break;
        }
        //@ts-ignore
        if (richTextElement.style.imageOffset) spriteNode._imageOffset = richTextElement.style.imageOffset;
        //@ts-ignore
        this._labelSegments.push(spriteNode);

        // let scaleFactor = 1;
        //不能直接拿到图片的大小 直接用参数设置大小
        let spriteWidth = richTextElement.style.imageWidth || 83;
        let spriteHeight = richTextElement.style.imageHeight || 83;
        // let expectWidth = richTextElement.style.imageWidth;
        // let expectHeight = richTextElement.style.imageHeight;

        // if (expectHeight > 0) {
        //     scaleFactor = expectHeight / spriteHeight;
        //     spriteWidth = spriteWidth * scaleFactor;
        //     spriteHeight = spriteHeight * scaleFactor;
        // }
        // else {
        //     scaleFactor = this.lineHeight / spriteHeight;
        //     spriteWidth = spriteWidth * scaleFactor;
        //     spriteHeight = spriteHeight * scaleFactor;
        // }

        // if (expectWidth > 0) spriteWidth = expectWidth;

        if (this.maxWidth > 0) {
            //@ts-ignore
            if (this._lineOffsetX + spriteWidth > this.maxWidth) {
                //@ts-ignore
                this._updateLineInfo();
            }
            //@ts-ignore
            this._lineOffsetX += spriteWidth;

        }
        else {
            //@ts-ignore
            this._lineOffsetX += spriteWidth;
            //@ts-ignore
            if (this._lineOffsetX > this._labelWidth) {
                //@ts-ignore
                this._labelWidth = this._lineOffsetX;
            }
        }
        spriteNode.setContentSize(spriteWidth, spriteHeight);
        //@ts-ignore
        spriteNode._lineCount = this._lineCount;

        if (richTextElement.style.event) {
            if (richTextElement.style.event.click) {
                //@ts-ignore
                spriteNode._clickHandler = richTextElement.style.event.click;
            }
            if (richTextElement.style.event.param) {
                //@ts-ignore
                spriteNode._clickParam = richTextElement.style.event.param;
            }
            else {
                //@ts-ignore
                spriteNode._clickParam = '';
            }
        }
        else {
            //@ts-ignore
            spriteNode._clickHandler = null;
        }

    }

    protected onDisable(): void {
        super.onDisable && super.onDisable()
        this.useImgs.forEach(e => {
            e.getComponent(GameSprite).source = ""
        })
        this.unuseImgs.forEach(e => {
            e.getComponent(GameSprite).source = ""
        })
        this.useImgs.length = 0
        this.unuseImgs.length = 0
    }
}
