export class BaseItemRenderData {
	public icon: string = "";
	public icon2: string = "";
	// 是否手动设置尺寸
	public isManual: boolean = false;
	public iconScale: number = 1.13;
	public iconPos = cc.v2(0, 0);
	public frame: string = "";
	public leftType: string = ""
	public num: number;
	public level: number = -1;
	public levelColor: cc.Color = cc.Color.WHITE;
	public rightType: string = "";
	public starInfo?: { starLevel: number, gap: number, customStarImg?: string[], customStarEffect?: string[] };
	public starPos = cc.v3(-90, -37, 0);
	public iconFrame: string = "";
	public name: string = "";
	public nameColor: cc.Color = cc.Color.WHITE;
	public levelPos = cc.v3(62, 54, 0);
	public runeLevel: number = -1;
	public specialLevel: number = -1;
	public effect: string = "";
	public effectAnim: string = "";
	public isAltar: boolean = false;

	public magiclAwakeLevel: number = -1;
	public magicalAwakeIcon: string = '';

}