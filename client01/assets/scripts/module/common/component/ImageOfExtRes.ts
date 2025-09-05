import { BaseComponent } from "../../../extension/components/BaseComponent";
import { resource } from "../../../extension/resources/ResourceManager";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property, executeInEditMode, requireComponent } = cc._decorator;
@ccclass
@executeInEditMode
@requireComponent(GameSprite)
export class ImageOfExtRes extends BaseComponent {
	@property
	private _imgPath: string = "";

	@property({ type: cc.String })
	set imgPath(imgPath: string) {
		this._imgPath = imgPath;
		this._dirty = true;
	}
	get imgPath(): string {
		return this._imgPath;
	}

	@property(GameSprite)
	imgSp: GameSprite = undefined;

	// 数据脏标记
	private _dirty: boolean = false;

	start() {
		this._dirty = true;
	}

	update() {
		if (this._dirty && this._imgPath) {
			this._dirty = false;
			if (CC_EDITOR) {
				cc.assetManager.loadRemote<cc.Texture2D>(`http://localhost:7456/ext-res/${this._imgPath}.png`, (error: Error, assets: cc.Texture2D) => {
					if (error) {
						Editor.log(`-------加载图片 ${this._imgPath} 失败`);
					}
					let sp = new cc.SpriteFrame(assets);
					this.imgSp.spriteFrame = sp;
				});
			} else {
				this.imgSp.source =this._imgPath;
			}
		}
	}
}
