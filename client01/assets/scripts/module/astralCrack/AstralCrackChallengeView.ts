import { ListView } from "../../component/ui/list/ListView";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { IEntityData } from "../common/entites/base/IEntityData";
import { AstralCrackHeroItemComp } from "./comp/AstralCrackHeroItemComp";



@RefClass
export class AstralCrackChallengeView extends BasePanel {

    private _gp_formation: cc.Node;
    private _btn_close: GameButton;
    private _img_avatar: GameSprite;
    private _gp_rewards: ListView;
    private _lb_name: GameLabel;


    private _lb_fightCap: GameLabel;

    private _curLevel: GameLabel;

    private _heroPos: number[][] = [
        [-59, 71],
        [81, 71],
        [-120, -82],
        [18, 71],
        [156, 71],
    ]
    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetChallengePanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._gp_formation = this.ResBase.getNode("gp_formation");
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this._img_avatar = this.ResBase.getComponent("img_avatar", GameSprite);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._lb_fightCap = this.ResBase.getComponent("lb_fightCap", GameLabel);
        this._curLevel = this.ResBase.getComponent("curLevel", GameLabel);
        this._lb_name = this.ResBase.getComponent("lb_name", GameLabel);
    }


    public initRunData(args?: any): void {




    }

    private _updateHero() {
        for (let i = 0; i < 5; i++) {
            let pos = this._heroPos[i];
            let node = this._gp_formation.children[0];
            node.setPosition(pos[0], pos[1]);
            let comp = node.getComponent(AstralCrackHeroItemComp);

        }
    }

    private _updateRewList() {
        let dataList: IEntityData[] = [];



        this._gp_rewards.dataProvider = dataList;
    }


    protected addEvents(): void {
        super.addEvents();
        this._btn_close.addListener(BtnEventType.OnTouchEnd, this.close, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._btn_close.removeListener(BtnEventType.OnTouchEnd, this.close, this)

    }

}