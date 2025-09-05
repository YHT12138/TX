
////////////////////////////////////////////////16强部分开始//////////////////////////////////////////


//16强画线底线的配置
const con1Liney1 = 140
const con1Liney2 = 260
const con1Liney3 = 350
const con1Liney4 = 170


const con1Linex1 = 110
const con1Linex2 = 260

/**16强底线配置 */
export const LineConfig1: { [index: number]: { x: number, y: number }[] } = {
    1: [{ x: 0, y: con1Liney1 }, { x: 0, y: -con1Liney1 },],
    2: [{ x: con1Linex1, y: con1Liney1 }, { x: -con1Linex1, y: con1Liney1 },],
    3: [{ x: con1Linex1, y: -con1Liney1 }, { x: -con1Linex1, y: -con1Liney1 },],


    4: [{ x: -con1Linex1, y: con1Liney1 }, { x: -con1Linex1, y: con1Liney2 }],
    5: [{ x: con1Linex1, y: con1Liney1 }, { x: con1Linex1, y: con1Liney2 }],
    6: [{ x: -con1Linex1, y: -con1Liney1 }, { x: -con1Linex1, y: -con1Liney2 }],
    7: [{ x: con1Linex1, y: -con1Liney1 }, { x: con1Linex1, y: -con1Liney2 }],


    8: [{ x: -con1Linex1, y: con1Liney2 }, { x: -con1Linex2, y: con1Liney2 }],
    9: [{ x: con1Linex1, y: con1Liney2 }, { x: con1Linex2, y: con1Liney2 }],
    10: [{ x: -con1Linex1, y: -con1Liney2 }, { x: -con1Linex2, y: -con1Liney2 }],
    11: [{ x: con1Linex1, y: -con1Liney2 }, { x: con1Linex2, y: -con1Liney2 }],


    12: [{ x: -con1Linex2, y: con1Liney3 }, { x: -con1Linex2, y: con1Liney4 }],
    13: [{ x: con1Linex2, y: con1Liney3 }, { x: con1Linex2, y: con1Liney4 }],
    14: [{ x: -con1Linex2, y: -con1Liney3 }, { x: -con1Linex2, y: -con1Liney4 }],
    15: [{ x: con1Linex2, y: -con1Liney3 }, { x: con1Linex2, y: -con1Liney4 }],

}





export const playerPos16Stage: { [index: number]: { x: number, y: number, numpos: number }[] } = {
    //8强坐标
    0: [{ x: 0, y: 0, numpos: 8 }],
    //16强坐标
    1: [{ x: 0, y: con1Liney1, numpos: 16 }, { x: 0, y: -con1Liney1, numpos: 16 }],
    //32强坐标
    2: [{ x: -con1Linex1, y: con1Liney2, numpos: 32 }, { x: con1Linex1, y: con1Liney2, numpos: 32 }],
    3: [{ x: -con1Linex1, y: -con1Liney2, numpos: 32 }, { x: con1Linex1, y: -con1Liney2, numpos: 32 }],
    //64强坐标
    4: [{ x: -con1Linex2, y: con1Liney3, numpos: 64 }, { x: -con1Linex2, y: con1Liney4, numpos: 64 }],
    5: [{ x: con1Linex2, y: con1Liney3, numpos: 64 }, { x: con1Linex2, y: con1Liney4, numpos: 64 }],
    6: [{ x: -con1Linex2, y: -con1Liney3, numpos: 64 }, { x: -con1Linex2, y: -con1Liney4, numpos: 64 }],
    7: [{ x: con1Linex2, y: -con1Liney3, numpos: 64 }, { x: con1Linex2, y: -con1Liney4, numpos: 64 }],
}


export const player16StageAllPos: { [index: number]: { x: number, y: number, numpos: number } } = {
    0: { x: 0, y: 0, numpos: 8 },
    1: { x: 0, y: con1Liney1, numpos: 16 },
    2: { x: 0, y: -con1Liney1, numpos: 16 },
    3: { x: -con1Linex1, y: con1Liney2, numpos: 32 },
    4: { x: con1Linex1, y: con1Liney2, numpos: 32 },
    5: { x: -con1Linex1, y: -con1Liney2, numpos: 32 },
    6: { x: con1Linex1, y: -con1Liney2, numpos: 32 },

    7: { x: -con1Linex2, y: con1Liney3, numpos: 64 },
    8: { x: -con1Linex2, y: con1Liney4, numpos: 64 },

    9: { x: con1Linex2, y: con1Liney3, numpos: 64 },
    10: { x: con1Linex2, y: con1Liney4, numpos: 64 },
    11: { x: -con1Linex2, y: -con1Liney3, numpos: 64 },
    12: { x: -con1Linex2, y: -con1Liney4, numpos: 64 },
    13: { x: con1Linex2, y: -con1Liney3, numpos: 64 },
    14: { x: con1Linex2, y: -con1Liney4, numpos: 64 },
}



////////////////////////////////////////////////16强部分结束//////////////////////////////////////////



////////////////////////////////////////////////总决赛部分开始//////////////////////////////////////////

const diffx = 50
const champx = 430- diffx 
const champx1 = 230 - diffx 
const champx2 = 630 - diffx 
const champx3 = 730 - diffx 
const champx4 = 530 - diffx 
const champx5 = 330 - diffx 
const champx6 = 130 - diffx  
const champx7 = 240 - diffx 


const champy = 130
const champy1 = 250
const champy2 = 370


/**总决赛底线配置 */
export const champBaseLineConfig: { [index: number]: { x: number, y: number }[] } = {
    1: [{ x: champx, y: 0 }, { x: -champx, y: 0 }],
    2: [{ x: -champx, y: champy }, { x: -champx, y: -champy }],
    3: [{ x: champx, y: champy }, { x: champx, y: -champy }],

    4: [{ x: champx1, y: champy }, { x: champx2, y: champy }],
    5: [{ x: -champx1, y: champy }, { x: -champx2, y: champy }],
    6: [{ x: champx1, y: -champy }, { x: champx2, y: -champy }],
    7: [{ x: -champx1, y: -champy }, { x: -champx2, y: -champy }],


    8: [{ x: -champx2, y: champy }, { x: -champx2, y: champy1 }],
    9: [{ x: champx2, y: champy }, { x: champx2, y: champy1 }],
    10: [{ x: -champx2, y: -champy }, { x: -champx2, y: -champy1 }],
    11: [{ x: champx2, y: -champy }, { x: champx2, y: -champy1 }],


    12: [{ x: -champx1, y: champy }, { x: -champx1, y: champy1 }],
    13: [{ x: champx1, y: champy }, { x: champx1, y: champy1 }],
    14: [{ x: -champx1, y: -champy }, { x: -champx1, y: -champy1 }],
    15: [{ x: champx1, y: -champy }, { x: champx1, y: -champy1 }],

    16: [{ x: champx3, y: champy1 }, { x: champx3, y: champy2 }],
    17: [{ x: -champx3, y: champy1 }, { x: -champx3, y: champy2 }],
    18: [{ x: champx3, y: -champy1 }, { x: champx3, y: -champy2 }],
    19: [{ x: -champx3, y: -champy1 }, { x: -champx3, y: -champy2 }],


    20: [{ x: champx4, y: champy1 }, { x: champx4, y: champy2 }],
    21: [{ x: -champx4, y: champy1 }, { x: - champx4, y: champy2 }],
    22: [{ x: champx4, y: -champy1 }, { x: champx4, y: -champy2 }],
    23: [{ x: -champx4, y: -champy1 }, { x: -champx4, y: -champy2 }],


    24: [{ x: champx5, y: champy1 }, { x: champx5, y: champy2 }],
    25: [{ x: -champx5, y: champy1 }, { x: -champx5, y: champy2 }],
    26: [{ x: champx5, y: - champy1 }, { x: champx5, y: -champy2 }],
    27: [{ x: -champx5, y: -champy1 }, { x: -champx5, y: -champy2 }],


    28: [{ x: champx6, y: champy1 }, { x: champx6, y: champy2 }],
    29: [{ x: -champx6, y: champy1 }, { x: -champx6, y: champy2 }],
    30: [{ x: champx6, y: -champy1 }, { x: champx6, y: -champy2 }],
    31: [{ x: -champx6, y: -champy1 }, { x: -champx6, y: -champy2 }],





    32: [{ x: champx4, y: champy1 }, { x: champx3, y: champy1 }],
    33: [{ x: -champx4, y: champy1 }, { x: -champx3, y: champy1 }],
    34: [{ x: champx4, y: -champy1 }, { x: champx3, y: -champy1 }],
    35: [{ x: -champx4, y: -champy1 }, { x: -champx3, y: -champy1 }],




    36: [{ x: champx6, y: champy1 }, { x: champx5, y: champy1 }],
    37: [{ x: -champx6, y: champy1 }, { x: -champx5, y: champy1 }],
    38: [{ x: champx6, y: -champy1 }, { x: champx5, y: -champy1 }],
    39: [{ x: - champx6, y: -champy1 }, { x: -champx5, y: -champy1 }],


}

/**总决赛所有玩家的坐标 */
export const champPlayerPosConfig: { [index: number]: { x: number, y: number, numpos: number, groupId?: number }[] } = {


    //冠军
    0: [, { x: 0, y: 0, numpos: 1 }],
    //总决赛坐标
    1: [{ x: -champx7, y: 0, numpos: 2 }, { x: champx7, y: 0, numpos: 2 }],
    //4进2坐标
    2: [{ x: champx, y: champy, numpos: 4, groupId: 2 }, { x: champx, y: -champy, numpos: 4, groupId: 2 }],
    3: [{ x: -champx, y: champy, numpos: 4, groupId: 1 }, { x: -champx, y: -champy, numpos: 4, groupId: 1 }],
    //8进4坐标
    4: [{ x: champx1, y: champy1, numpos: 8, groupId: 3 }, { x: champx2, y: champy1, numpos: 8, groupId: 3 }],
    5: [{ x: champx1, y: -champy1, numpos: 8, groupId: 4 }, { x: champx2, y: -champy1, numpos: 8, groupId: 4 }],
    6: [{ x: -champx1, y: champy1, numpos: 8, groupId: 1 }, { x: -champx2, y: champy1, numpos: 8, groupId: 1 }],
    7: [{ x: -champx1, y: -champy1, numpos: 8, groupId: 2 }, { x: -champx2, y: -champy1, numpos: 8, groupId: 2 }],
    //16进8坐标
    8: [{ x: champx3, y: champy2, numpos: 16, groupId: 6 }, { x: champx4, y: champy2, numpos: 16, groupId: 6 }],
    9: [{ x: -champx3, y: champy2, numpos: 16, groupId: 1 }, { x: -champx4, y: champy2, numpos: 16, groupId: 1 }],
    10: [{ x: -champx3, y: -champy2, numpos: 16, groupId: 3 }, { x: -champx4, y: -champy2, numpos: 16, groupId: 3 }],
    11: [{ x: champx3, y: -champy2, numpos: 16, groupId: 8 }, { x: champx4, y: -champy2, numpos: 16, groupId: 8 }],
    12: [{ x: champx5, y: champy2, numpos: 16, groupId: 5 }, { x: champx6, y: champy2, numpos: 16, groupId: 5 }],
    13: [{ x: -champx5, y: champy2, numpos: 16, groupId: 2 }, { x: -champx6, y: champy2, numpos: 16, groupId: 2 }],
    14: [{ x: -champx5, y: -champy2, numpos: 16, groupId: 4 }, { x: -champx6, y: -champy2, numpos: 16, groupId: 4 }],
    15: [{ x: champx5, y: -champy2, numpos: 16, groupId: 7 }, { x: champx6, y: -champy2, numpos: 16, groupId: 7 }],

}


/**列举所有的决赛pos */
export const champViewAllPos: { [index: number]: { x: number, y: number, numpos: number } } = {
    0: { x: 0, y: 0, numpos: 1 },
    1: { x: champx7, y: 0, numpos: 2 },
    2: { x: -champx7, y: 0, numpos: 2 },

    3: { x: champx, y: champy, numpos: 4 },
    4: { x: champx, y: -champy, numpos: 4 },
    5: { x: -champx, y: champy, numpos: 4 },
    6: { x: -champx, y: -champy, numpos: 4 },

    7: { x: champx1, y: champy1, numpos: 8 },
    8: { x: champx2, y: champy1, numpos: 8 },
    9: { x: champx1, y: -champy1, numpos: 8 },
    10: { x: champx2, y: -champy1, numpos: 8 },
    11: { x: -champx1, y: champy1, numpos: 8 },
    12: { x: -champx2, y: champy1, numpos: 8 },
    13: { x: -champx1, y: -champy1, numpos: 8 },
    14: { x: -champx2, y: -champy1, numpos: 8 },


    15: { x: champx3, y: champy2, numpos: 16 },
    16: { x: champx4, y: champy2, numpos: 16 },
    17: { x: -champx3, y: champy2, numpos: 16 },
    18: { x: -champx4, y: champy2, numpos: 16 },
    19: { x: -champx3, y: -champy2, numpos: 16 },
    20: { x: -champx4, y: -champy2, numpos: 16 },
    21: { x: champx3, y: -champy2, numpos: 16 },
    22: { x: champx4, y: -champy2, numpos: 16 },
    23: { x: champx5, y: champy2, numpos: 16 },
    24: { x: champx6, y: champy2, numpos: 16 },
    25: { x: -champx5, y: champy2, numpos: 16 },
    26: { x: -champx6, y: champy2, numpos: 16 },
    27: { x: -champx5, y: -champy2, numpos: 16 },
    28: { x: -champx6, y: -champy2, numpos: 16 },
    29: { x: champx5, y: -champy2, numpos: 16 },
    30: { x: champx6, y: -champy2, numpos: 16 },

}


//二叉树建立树摆放

////////////////////////////////////////////////总决赛部分结束//////////////////////////////////////////





