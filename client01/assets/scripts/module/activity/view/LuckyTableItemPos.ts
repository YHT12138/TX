// 跑道规格
const numOfOneLine: number = 4; // 单行节点个数

// 默认父节点（场地节点）锚点为 (0.5,0.5)
//左上角x
const x1: number = -288;
const spaceX: number = Math.abs(x1) * 2 / (numOfOneLine - 1);

//左上角y
const y1: number = 293
const spaceY: number = Math.abs(y1) * 2 / (numOfOneLine - 1);

export const LuckyTableItemPos = {
    1: { x: x1, y: y1 },
    2: { x: x1 + spaceX, y: y1 },
    3: { x: x1 + 2 * spaceX, y: y1 },
    4: { x: x1 + 3 * spaceX, y: y1 },
    5: { x: x1 + 3 * spaceX, y: y1 - spaceY },
    6: { x: x1 + 3 * spaceX, y: y1 - spaceY * 2 },
    7: { x: x1 + 3 * spaceX, y: y1 - spaceY * 3 },
    8: { x: x1 + 2 * spaceX, y: y1 - spaceY * 3 },
    9: { x: x1 + spaceX, y: y1 - spaceY * 3 },
    10: { x: x1, y: y1 - spaceY * 3 },
    11: { x: x1, y: y1 - spaceY * 2 },
    12: { x: x1, y: y1 - spaceY },
}

////////////////////////////////////

//跑道部分
const runWayX1: number = -150
const runWayY1: number = 244
const runWaySpaceX: number = 100
const runWaySpaceY: number = (319 / 3)

export const LuckyTableItemPos_runWay = {
    1: { x: runWayX1, y: runWayY1 },
    2: { x: runWayX1 + runWaySpaceX, y: runWayY1 },
    3: { x: runWayX1 + 2 * runWaySpaceX, y: runWayY1 },
    4: { x: runWayX1 + 3 * runWaySpaceX, y: runWayY1 },
    5: { x: runWayX1 + 3 * runWaySpaceX, y: runWayY1 - runWaySpaceY },
    6: { x: runWayX1 + 3 * runWaySpaceX, y: runWayY1 - runWaySpaceY * 2 },
    7: { x: runWayX1 + 3 * runWaySpaceX, y: runWayY1 - runWaySpaceY * 3 },
    8: { x: runWayX1 + 2 * runWaySpaceX, y: runWayY1 - runWaySpaceY * 3 },
    9: { x: runWayX1 + runWaySpaceX, y: runWayY1 - runWaySpaceY * 3 },
    10: { x: runWayX1, y: runWayY1 - runWaySpaceY * 3 },
    11: { x: runWayX1, y: runWayY1 - runWaySpaceY * 2 },
    12: { x: runWayX1, y: runWayY1 - runWaySpaceY },
}

////////////////////////////////////

// 箭头部分
// 左上角
const arrow_1_x: number = -290;
const arrow_1_y: number = 200;

const arrow_2_x: number = -190;
const arrow_2_y: number = 295;

const arrow_spaceX: number = 190;
const arrow_spaceY: number = 200;

export const luckyTable_arrow = {
    1: { x: arrow_1_x, y: arrow_1_y, rotation: 180 },
    2: { x: arrow_2_x, y: arrow_2_y, rotation: -90 },
    3: { x: arrow_2_x + arrow_spaceX, y: arrow_2_y, rotation: -90 },
    4: { x: arrow_2_x + arrow_spaceX * 2, y: arrow_2_y, rotation: -90 },
    5: { x: -arrow_1_x, y: arrow_1_y, rotation: 0 },
    6: { x: -arrow_1_x, y: arrow_1_y - arrow_spaceY, rotation: 0 },
    7: { x: -arrow_1_x, y: arrow_1_y - arrow_spaceY * 2, rotation: 0 },

    8: { x: arrow_2_x + arrow_spaceX * 2, y: -290, rotation: 90 },
    9: { x: arrow_2_x + arrow_spaceX, y: -290, rotation: 90 },
    10: { x: arrow_2_x, y: -290, rotation: 90 },

    11: { x: arrow_1_x, y: arrow_1_y - arrow_spaceY * 2, rotation: 180 },
    12: { x: arrow_1_x, y: arrow_1_y - arrow_spaceY, rotation: 180 },

}

////////////////////////////////////