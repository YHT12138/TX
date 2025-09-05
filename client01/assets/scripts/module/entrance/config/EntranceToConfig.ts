/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-11-16 14:42:40
 * @LastEditors: yf
 * @LastEditTime: 2021-11-16 14:42:40
 */

import { EntranceConfigInterface } from "../EntranceConfigInterface";
import { PveEntranceConfig } from "./PveEntranceConfig";

export type EntranceToConfigType = { titleStr: string; config: { [moduleID: number]: EntranceConfigInterface } };

export var EntranceToConfig: { [playType: string]: EntranceToConfigType } = {
	Pve: {
		titleStr: "副本讨伐",
		config: PveEntranceConfig.ENTRANCE_CONFIG,
	},
};
