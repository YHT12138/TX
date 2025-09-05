import { GameSpine, SPINE_LOAD_COMPLETE } from "../../extension/game/GameSpine";


const { ccclass, property } = cc._decorator;



// let comp123 = this.summonerModuel.getComponent(SummonerModelHelpComp) ?? this.summonerModuel.addComponent(SummonerModelHelpComp);

@ccclass
export class SummonerModelHelpComp extends cc.Component {


    private spine: GameSpine = undefined;


    protected onEnable(): void {
        if (!this.spine) {
            this.spine = this.node.getComponent(GameSpine);
        }
        if (this.spine) {
            this.spine.node.on(SPINE_LOAD_COMPLETE, this._changeSkin, this);
        }
    }
    protected onDisable(): void {
        if (this.spine) {
            this.spine.node.off(SPINE_LOAD_COMPLETE, this._changeSkin, this);
        }
    }

    //先这样处理
    private _changeSkin() {
        if (!this.spine) {
            return;
        }
        if (this.spine.source == 'model/ZHUJUE_14/ZHUJUE_14') {
            let skinName = 'pifu01';
            //@ts-ignore
            let info = this.spine._skeleton;
            if (info && info.data && info.data.skins) {
                let skins: any[] = info.data.skins;
                if (skins.length > 0) {
                    for (let i = 0; i < skins.length; i++) {
                        let one = skins[i]
                        if (one.name == skinName) {
                            this.spine.setSkin(skinName);
                            return;
                        }
                    }
                }
            }
        }
    }




}
