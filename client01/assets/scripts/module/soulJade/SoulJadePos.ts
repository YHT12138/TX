const first_x: number = -227.635
const first_y: number = 178.447

const second_x: number = 3
const third_x: number = 131
//相邻护身符x差
const one_X: number = 101
//相邻护身符y差
const one_Y: number = 88.1

//y坐标
const row_1: number = first_y
const row_2: number = first_y - one_Y
const row_3: number = first_y - one_Y * 2
const row_4: number = first_y - one_Y * 3
const row_5: number = first_y - one_Y * 4
const row_6: number = first_y - one_Y * 5



export const SoulJadePos_Index = {
    1: { x: first_x, y: row_1 },
    2: { x: first_x + one_X, y: row_1 },
    3: { x: first_x + (0.5 * one_X), y: row_2 },
    4: { x: first_x, y: row_3 },
    5: { x: first_x + (0.5 * one_X), y: row_4 },
    6: { x: first_x, y: row_5 },
    7: { x: first_x + one_X, y: row_5 },
    8: { x: first_x + (0.5 * one_X), y: row_6 },
    9: { x: first_x + (1.5 * one_X), y: row_6 },
    10: { x: second_x, y: row_1 },
    11: { x: second_x - (0.5 * one_X), y: row_2 },
    12: { x: second_x + (0.5 * one_X), y: row_2 },
    13: { x: second_x - one_X, y: row_3 },
    14: { x: second_x, y: row_3 },
    15: { x: second_x + one_X, y: row_3 },
    16: { x: second_x - (0.5 * one_X), y: row_4 },
    17: { x: second_x + (0.5 * one_X), y: row_4 },
    18: { x: second_x, y: row_5 },
    19: { x: third_x, y: row_1 },
    20: { x: third_x + one_X, y: row_1 },
    21: { x: third_x + one_X * 0.5, y: row_2 },
    22: { x: third_x + one_X, y: row_3 },
    23: { x: third_x + one_X * 0.5, y: row_4 },
    24: { x: third_x, y: row_5 },
    25: { x: third_x + one_X, y: row_5 },
    26: { x: third_x - one_X * 0.5, y: row_6 },
    27: { x: third_x + one_X * 0.5, y: row_6 },
}



