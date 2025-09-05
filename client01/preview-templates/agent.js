/*
 * @description: 
 * @author: Zeros
 */
(function () {
    'use strict';

    //渠道标识
    window.agent = {
        "AgentCode": "test",
        "AgentName": "内网-未知",
        "HttpSerever": "http://118.145.158.158:81/api/",
        "IsDebug": true,
        "RemoteResHost": "http://127.0.0.1:7070/binghu_web/oversea_latest_global",
        "JSVer": 2,
        "VersionTime": "20210720 15:31:46",
        "PtId": 1,
        "isHttps": false,
        "version": "online",
        "thirdUserSystem": 0,
        "project": "x7",
        "checkConfig": {
			"StopHomeReport": 1,
			"OpenWorldChat": 1
        }
    }
    console.log("loading agent", window.agent)

})();