export const MiniTowerGameConst = {
    gameStartNow: 'GAME_START_NOW', // 游戏开始

    gameTime: 'time', // 小游戏游玩时间
    threshold: 'threshold', //小游戏阈值

    EvnHeight: 'EvnHeight', //背景高度
    bgInitMovement: 'BG_INIT_MOVEMENT', // 背景下拉
    bgImgOffset: 'bgImgOffset', // 背景偏移量
    hookUpMovement: 'HOOK_UP_MOVEMENT', // 钩子上升
    hookDownMovement: 'HOOK_DOWN_MOVEMENT', // 钩子下坠
    moveDownMovement: 'moveDownMovement', // 整体移动

    successCount: 'successCount', // 成功块数量
    failedCount: 'failedCount', // 失败块数量

    /** line */
    lineInitialOffset: 'lineInitialOffset', // 碰撞检测偏移
    lineWidth: 'lineWidth', // 检测线宽度
    lineMoveMovement: 'lineMoveMovement', // 移动

    /** hook */
    hookDown: 'hookDown', // 绳索下坠状态
    hookUp: 'hookUp', // 绳索上升状态
    hookNormal: 'hookNormal', // 绳索正常状态
    hookInstanceX: 'hookInstanceX', // 绳索x
    hookInstanceY: 'hookInstanceY', // 绳索y

    /** block */
    blockCount: 'blockCount', // 块数量
    blockWidth: 'blockWidth', // 块宽度
    blockHeight: 'blockHeight', // 块高度
    blockDownMovement: 'BLOCK_DOWN_MOVEMENT', // 块下坠
    blockMoveMovement: 'BLOCK_MOVE_MOVEMENT', // 块移动

    // flightCount: 'flightCount',
    initialAngle: 'initialAngle', // 角度
    ropeHeight: 'ropeHeight', // 绳索长度

    /** 块动作 */
    SWING: 'SWING', // 摇晃中
    BEFORE_DROP: 'BEFORE_DROP', //下坠前
    DROP: 'DROP', // 下坠
    LAND: 'LAND', // 着陆
    ROTATE_LEFT: 'ROTATE_LEFT', // 左侧翻
    ROTATE_RIGHT: 'ROTATE_RIGHT', // 右侧翻
    OUT: 'OUT', //出局  
    FALL_DOWN: 'FALL_DOWN', // 倒下
}