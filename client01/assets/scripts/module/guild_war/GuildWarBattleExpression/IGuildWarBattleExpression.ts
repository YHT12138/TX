import { GuildWarMainView } from "../GuildWarMainView";

export interface IGuildWarBattleExpression {
	play(view: GuildWarMainView, route?: number): void;

	clear(): void;
}
