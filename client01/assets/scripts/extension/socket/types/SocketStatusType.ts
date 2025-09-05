// 登录状态
export enum SocketStatusType {
    Error = -1,
    Init = 0,               //初始状态
    SDK_LOGIN_SUCCESS = 1,         //已经从SDK登录
    PHP_LOGIN_SUCCESS = 10,         //已经从PHP登录
    // LOGIN_LOGIN_FAILED_NEED_CREATE_ROLE = 101,       //需要创角
    LOGIN_LOGIN_SUCCESS = 150,       //已经通过了登录服
    GAME_LOGIN_SUCCESS = 201,       //已经通过了游戏服
    ENTER_MAIN_DONE = 500,
}