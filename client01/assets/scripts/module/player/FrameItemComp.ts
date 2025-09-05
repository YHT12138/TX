import { SummonerFrameLO } from "../../config/SummonerFrameLO";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";



const { ccclass, property } = cc._decorator;

/**
 * 头像框
 */
@ccclass
export class FrameItemComp extends cc.Component {

    @property(GameSpine)
    spine: GameSpine = null;


    @property(GameSprite)
    icon: GameSprite = null;


    private _code: number

    get code() {
        return this._code
    }

    set code(num: number) {
        this._code = num;
        this.setCode(num);
    }


    private defaultFrame() {
        this.spine.node.active = false;
        this.icon.node.active = false;
        this.icon.source = `resources/ui/common/common/common_img_touxiangkuang_top1.png`
    }


    private setCode(code: number) {
        this._code = code;
        if (!code || code == 0) {
            this.defaultFrame();
            return
        }

        let config = SummonerFrameLO.get(code)
        this.setConfig(config)
    }


    private setConfig(config: SummonerFrameLO) {
        if (config) {

            let spineSource = config.spienSource
            let spineAniName = config.frameSpine
            
            // 2024年8月2日 屏蔽头像框Spine
            // if (spineSource) {
            //     this.spine.node.active = true;
            //     this.icon.node.active = false
            //     this.spine.source = `shuzhi/touxiangkuang/${spineSource}/${spineSource}`
            //     this.spine.play(spineAniName, true, true)
            // }
            // else {
                this.spine.node.active = false;
                this.icon.node.active = true
                this.icon.source = `ext-res/shuzhi/touxiangkuang/icon/${config.frameIcon}`

            //}
        }
    }

}
