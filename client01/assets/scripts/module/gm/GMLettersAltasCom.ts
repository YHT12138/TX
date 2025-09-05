/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-07-26 16:13:25
 * @LastEditors: yf
 * @LastEditTime: 2022-07-26 17:38:40
 */
import { BaseComponent } from "../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator;
@ccclass
export class GMLettersAltasCom extends BaseComponent {
	@property(cc.Sprite)
	sprite?: cc.Sprite = undefined;


	protected onEnable(): void {
		// @ts-ignore
		let t = cc.Label._shareAtlas._fontDefDictionary._texture
		let s = new cc.SpriteFrame()
		s.setTexture(t)
		this.sprite.spriteFrame = s
	}

	protected onDisable(): void {
		if (this.sprite.spriteFrame && this.sprite.spriteFrame.clearTexture && (typeof this.sprite.spriteFrame.clearTexture == "function")) {
			this.sprite.spriteFrame.clearTexture()
		}
		this.sprite.spriteFrame = undefined
	}
}
