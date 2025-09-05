export const enum ReportType {
    /**初始化游戏 */
    /**此枚举被sdk使用 不能随意更改*/
    InitGame = 100,
    /**开始加载登录界面 */
    LoadLoginView = 200,
    /**加载登录界面结束 */
    LoadLoginViewDone = 300,
    /**开始加载前置配置 */
    LoadPreConfig = 400,
    /**加载前置配置完成 */
    LoadPreConfigDone = 500,
    /**解析前置配置完成 */
    ParsePreConfigDone = 600,
    /**请求php登录 */
    RequirePhpLogin = 700,
    /**收到php登录回调失败 */
    PhpLoginFail = 800,
    /**收到php登录回调成功 */
    PhpLoginSucc = 900,
    /**等服务器开服 */
    WaitServerOpen = 910,
    /**请求连接账号服 */
    RequireConnectLoginServer = 1000,
    /**连接账号服成功 */
    ConnectLoginServerSucc = 1100,
    /**请求连接游戏服 */
    RequireConnectGameServer = 1200,
    /**连接游戏服成功 */
    ConnectGameServerSucc = 1300,
    /**请求登录 */
    RequireLogin = 1400,
    /**登录失败 */
    LoginFail = 1500,
    /**登录成功 */
    LoginSucc = 1600,
    /**开始加载resource.bundles */
    LoadResourceBundle = 1700,
    /**加载resource.bundles完成 */
    LoadResourceBundleSucc = 1800,
    /**开始加载配置 */
    LoadConfig = 1900,
    /**加载配置完成 */
    LoadConfigDone = 2000,
    /**配置解压完成 */
    LoadConfigZipDone = 2004,
    /** 配置解析 - 初始化 */
    LoadConfigParserInid = 2008,
    /** 配置解析 - 开始 */
    ParseConfigStart = 2010,
    /** 配置解析 - 配置表错误 */
    ParseConfigReadTabelError = 2020,
    /** 配置解析 - TS和内容不同步 */
    ParseConfigTsNotMatch = 2030,
    /** 配置解析 - 完成回调 */
    ParseConfigComplete = 2040,
    /**解析配置完成 */
    ParseConfigDone = 2100,
    /**开始执行游戏业务逻辑 此枚举被sdk使用 不能随意更改*/
    StartGameLogic = 2200,
    /**首次挑战关卡 */
    Challenge1_1 = 2300,
    /**首次点击伤害 */
    ClickAttackFirst = 2400,
    /**首次挑战关卡成功 */
    Challenge1_1Succ = 2500,
    /**挑战1-2胜利 */
    Challenge1_2Succ = 2600,
    /**挑战1-3胜利 */
    Challenge1_3Succ = 2700,
    /**主角首次升级 */
    RoleUpLevelFirst = 2800,
    /**挑战1-4胜利 */
    Challenge1_4Succ = 2900,
    /**挑战2-1胜利 */
    Challenge2_1Succ = 3000,
    /**挑战2-2胜利 */
    Challenge2_2Succ = 3100,
    /**主角第二次升级 */
    RoleUpLevelSecond = 3200,
    /**挑战2-3胜利 */
    Challenge2_3Succ = 3300,
    /**挑战3-1胜利 */
    Challenge3_1Succ = 3400,
    /**挑战3-2胜利 */
    Challenge3_2Succ = 3500,
    /**首次开启绿魂火 */
    FirstOpenGreenCrystal = 3600,
    /**挑战第4关胜利 */
    Challenge4Succ = 3700,
    /**首次开启蓝魂火 */
    FirstOpenBlueCrystal = 3800,
    /**首次进入招募界面 */
    FirstEnterGashaponView = 3900,
    /**首次招募成功 */
    FirstGashaponSucc = 4000,
    /**挑战第10关胜利，特殊枚举，递增开始，每10关上报一次，故10100、10200。。。等后续数字含义已确定 */
    ChallengeSucc = 10000,

    /**请求广告  此枚举被sdk使用 不能随意更改*/
    RequestAds = 2000000,
    /**请求广告成功  此枚举被sdk使用 不能随意更改*/
    RequestAdsSuccess = 2000100,
    /**请求广告失败  此枚举被sdk使用 不能随意更改*/
    RequestAdsFail = 2000200,
    /**加载广告  此枚举被sdk使用 不能随意更改*/
    LoadAds = 2000300,
    /**加载广告成功  此枚举被sdk使用 不能随意更改*/
    LoadAdsSuccess = 2000400,
    /**加载广告失败  此枚举被sdk使用 不能随意更改*/
    LoadAdsFail = 2000500,
    /**播放广告  此枚举被sdk使用 不能随意更改*/
    PlayAds = 2000600,
    /**播放广告完成  此枚举被sdk使用 不能随意更改*/
    PlayAdsFinish = 2000700,
    /**广告最后一个枚举 判断用 不上报*/
    AdsEnumEnd = 2999999,


    /**创建角色  此枚举被sdk使用 不能随意更改*/
    CreateRole = 10000000,
    /**角色升级  此枚举被sdk使用 不能随意更改*/
    RoleUpLevel = 10000100,
    /**角色改名  此枚举被sdk使用 不能随意更改*/
    RoleRename = 10000200,
    /**角色改名  此枚举被sdk使用 不能随意更改*/
    SelectServer = 10000300,
    /**请求支付  此枚举被sdk使用 不能随意更改*/
    Pay = 10000400,
    /**支付成功  此枚举被sdk使用 不能随意更改*/
    PaySuccess = 10000500,
    /**热更开始  此枚举被sdk使用 不能随意更改*/
    HotStart = 10000600,
    /**热更结束  此枚举被sdk使用 不能随意更改*/
    HotEnd = 10000700,
    /**首次充值  此枚举被sdk使用 不能随意更改*/
    FirstRecharge = 10000800,
    /**完成成就  此枚举被sdk使用 不能随意更改*/
    AchievementFinish = 10000900,
}

export const enum ReportLimit {
    /**仅SDK上报 */
    OnlySdk,
    /**仅自家上报 */
    OnlyHome,
    /**都上报 */
    Both,
}

export const GameReportConfig: { [type: string]: { reportLimit: ReportLimit, desc: string } } = {
    [ReportType.InitGame]: {
        reportLimit: ReportLimit.Both,
        desc: "初始化游戏"
    },
    [ReportType.LoadLoginView]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "开始加载登录界面"
    },
    [ReportType.LoadLoginViewDone]: {
        reportLimit: ReportLimit.Both,
        desc: "加载登录界面结束"
    },
    [ReportType.LoadPreConfig]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "开始加载前置配置"
    },
    [ReportType.LoadPreConfigDone]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "加载前置配置完成"
    },
    [ReportType.ParsePreConfigDone]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "解析前置配置完成"
    },
    [ReportType.RequirePhpLogin]: {
        reportLimit: ReportLimit.Both,
        desc: "请求php登录"
    },
    [ReportType.PhpLoginFail]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "收到php登录回调失败"
    },
    [ReportType.PhpLoginSucc]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "收到php登录回调成功"
    },
    [ReportType.RequireConnectLoginServer]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "请求连接账号服"
    },
    [ReportType.ConnectLoginServerSucc]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "连接账号服成功"
    },
    [ReportType.RequireConnectGameServer]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "请求连接游戏服"
    },
    [ReportType.ConnectGameServerSucc]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "连接游戏服成功"
    },
    [ReportType.RequireLogin]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "请求登录"
    },
    [ReportType.WaitServerOpen]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "等待服务器开服"
    },
    [ReportType.LoginFail]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "登录失败"
    },
    [ReportType.LoginSucc]: {
        reportLimit: ReportLimit.Both,
        desc: "登录成功"
    },
    [ReportType.LoadConfig]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "开始加载配置"
    },
    [ReportType.LoadConfigDone]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "加载配置完成"
    },
    [ReportType.LoadConfigZipDone]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "配置解压完成"
    },
    [ReportType.LoadConfigParserInid]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "配置解析 - 初始化"
    },
    [ReportType.ParseConfigStart]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "配置解析 - 开始"
    },
    [ReportType.ParseConfigReadTabelError]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "配置解析 - 配置表错误"
    },
    [ReportType.ParseConfigTsNotMatch]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "配置解析 - TS和内容不同步"
    },
    [ReportType.ParseConfigComplete]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "配置解析 - 完成回调"
    },
    [ReportType.ParseConfigDone]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "解析配置完成"
    },
    [ReportType.LoadResourceBundle]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "开始加载resource.bundles"
    },
    [ReportType.LoadResourceBundleSucc]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "加载resource.bundles完成"
    },
    [ReportType.StartGameLogic]: {
        reportLimit: ReportLimit.Both,
        desc: "开始执行游戏业务逻辑"
    },
    [ReportType.Challenge1_1]: {
        reportLimit: ReportLimit.Both,
        desc: "首次挑战关卡"
    },
    [ReportType.ClickAttackFirst]: {
        reportLimit: ReportLimit.Both,
        desc: "首次点击伤害"
    },
    [ReportType.Challenge1_1Succ]: {
        reportLimit: ReportLimit.Both,
        desc: "首次挑战关卡成功"
    },
    [ReportType.Challenge1_2Succ]: {
        reportLimit: ReportLimit.Both,
        desc: "挑战1-2胜利"
    },
    [ReportType.Challenge1_3Succ]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "挑战1-3胜利"
    },
    [ReportType.RoleUpLevelFirst]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "主角首次升级"
    },
    [ReportType.Challenge1_4Succ]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "挑战1-4胜利"
    },
    [ReportType.Challenge2_1Succ]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "挑战2-1胜利"
    },
    [ReportType.Challenge2_2Succ]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "挑战2-2胜利"
    },
    [ReportType.RoleUpLevelSecond]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "主角第二次升级"
    },
    [ReportType.Challenge2_3Succ]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "挑战2-3胜利"
    },
    [ReportType.Challenge3_1Succ]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "挑战3-1胜利"
    },
    [ReportType.Challenge3_2Succ]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "挑战3-2胜利"
    },
    [ReportType.FirstOpenGreenCrystal]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "首次开启绿魂火"
    },
    [ReportType.Challenge4Succ]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "挑战第4关胜利"
    },
    [ReportType.FirstOpenBlueCrystal]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "首次开启蓝魂火"
    },
    [ReportType.FirstEnterGashaponView]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "首次进入招募界面"
    },
    [ReportType.FirstGashaponSucc]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "首次招募成功"
    },
    [ReportType.ChallengeSucc]: {
        reportLimit: ReportLimit.Both,
        desc: "挑战第10关胜利"
    },

    [ReportType.CreateRole]: {
        reportLimit: ReportLimit.OnlySdk,
        desc: ""
    },
    [ReportType.RoleUpLevel]: {
        reportLimit: ReportLimit.OnlySdk,
        desc: ""
    },
    [ReportType.RoleRename]: {
        reportLimit: ReportLimit.OnlySdk,
        desc: ""
    },
    [ReportType.SelectServer]: {
        reportLimit: ReportLimit.OnlySdk,
        desc: ""
    },
    [ReportType.Pay]: {
        reportLimit: ReportLimit.OnlySdk,
        desc: ""
    },
    [ReportType.PaySuccess]: {
        reportLimit: ReportLimit.OnlySdk,
        desc: ""
    },
    [ReportType.HotStart]: {
        reportLimit: ReportLimit.OnlySdk,
        desc: ""
    },
    [ReportType.HotEnd]: {
        reportLimit: ReportLimit.OnlySdk,
        desc: ""
    },
    [ReportType.FirstRecharge]: {
        reportLimit: ReportLimit.OnlySdk,
        desc: ""
    },
    [ReportType.AchievementFinish]: {
        reportLimit: ReportLimit.OnlySdk,
        desc: ""
    },

    [ReportType.RequestAds]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "请求广告"
    },
    [ReportType.RequestAdsSuccess]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "请求广告成功"
    },
    [ReportType.RequestAdsFail]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "请求广告失败"
    },
    [ReportType.LoadAds]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "加载广告"
    },
    [ReportType.LoadAdsSuccess]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "加载广告成功"
    },
    [ReportType.LoadAdsFail]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "加载广告失败"
    },
    [ReportType.PlayAds]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "播放广告"
    },
    [ReportType.PlayAdsFinish]: {
        reportLimit: ReportLimit.OnlyHome,
        desc: "播放广告完成"
    },
}