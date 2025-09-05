const PACKAGE_NAME = 'config';

let loKeys = [];
let configLoaded = false;
let lastTaskId = 0;

module.exports = {
    'load-configs': function (event) {
        configLoaded = false;
        let path = "config/config";
        Editor.log("开始加载config，路径：", path);
        let loadId = ++lastTaskId;
        cc.resources.load(path, cc.BufferAsset, (error, asset) => {
            if (loadId == lastTaskId) {
                this.startParseConfig(error, asset);
            }
        });
        if (event.reply) {
            event.reply(null);
        }
    },

    'get-config': function (event, loName) {
        if (configLoaded) {
            if (loKeys.indexOf(loName) != -1) {
                let loClass = cc.require(loName)[loName];
                if (loClass?._store && event.reply) {
                    let store = JSON.stringify(loClass._store);
                    event.reply(null, store);
                }
            } else {
                if (event.reply) {
                    event.reply(`找不到对应配置表：${loName}`);
                }
            }
        } else {
            if (event.reply) {
                event.reply("config未加载完成");
            }
        }
    },

    'get-config-keys': function (event) {
        if (event.reply) {
            if (configLoaded) {
                event.reply(null, JSON.stringify(loKeys));
            } else {
                event.reply("config未加载完成");
            }
        }
    },

    'get-config-loaded': function (event) {
        if (event.reply) {
            event.reply(null, JSON.stringify(configLoaded));
        }
    },

    startParseConfig(error, asset) {
        if (!error) {
            Editor.log("config加载完成，开始解析");

            let resource = cc.require("ResourceManager").resource;
            let AssetUtils = resource.AssetUtils;
            let QuickLZ = cc.require("QuickLZ").QuickLZ;
            let BinaryReader = cc.require("BinaryReader").BinaryReader;
            let ConfigParser = cc.require('ConfigParser').ConfigParser;
            let buffer = AssetUtils.getBytes(asset);
            buffer = QuickLZ.decompress(buffer);
            let reader = new BinaryReader();
            reader.init(buffer);

            let parser = new ConfigParser();
            parser.writeBinaryData(reader, this.parserConfigDoneHandler.bind(this, asset), 99999999999999);
            loKeys = parser._dic.getKeys().getArray();
            for (let lo of loKeys) {
                let loClass = cc.require(lo)[lo];
                loClass._store._isReadonly = false;
            }
            parser.onLateUpdate(0.01);
        } else {
            Editor.log("config加载失败，", error);
        }
    },

    parserConfigDoneHandler(asset) {
        Editor.log("config解析完成");
        configLoaded = true;
        Editor.Ipc.sendToMain(`${PACKAGE_NAME}:load-succ`);
    }
};