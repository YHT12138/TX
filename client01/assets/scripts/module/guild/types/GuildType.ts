export type GuildCondType = {
	// 是否可用
	isUnlock: boolean;
	// 获得途径描述
	tip: string;
	// 过期时间戳（0表示无限期）
	dt: number;
};
