import { BaseComponent } from "../../extension/components/BaseComponent";
import { HeroLO } from "../../config/HeroLO";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { AddRewards_Test_C2S } from "../../proxy/proto/TestProto";
import { TestProxy } from "../../proxy/proxy/TestProxy";

const { ccclass, property } = cc._decorator;
@ccclass
export class GMConfigComp extends BaseComponent {
	@property(cc.Component.EventHandler)
	value?: cc.Component.EventHandler = new cc.Component.EventHandler();

	public addAllNStarPet(params: string[]) {
		let star: number = Number(params[0]);
		let rewards = [];
		let allHero = HeroLO.store.getValues();
		for (let i = 0, len = allHero.length; i < len; i++) {
			let hero = allHero.get(i);
			if (hero.initStar === star) {
				rewards.push([EEntityType_Common_Enum.EEntityTypeHero, hero.code, 1]);
			}
		}
		let addRewardsTestC2S: AddRewards_Test_C2S = new AddRewards_Test_C2S();
		addRewardsTestC2S.rewards = JSON.stringify(rewards);
		TestProxy.Ins.AddRewardsRequest(addRewardsTestC2S, []);
	}
}
