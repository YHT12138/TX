'use strict';

const { BrowserWindow, ipcMain } = require('electron');

const PACKAGE_NAME = 'config';

let isInDelay = false;

let loKeys = [];

module.exports = {
    /**
     * 搜索栏实例
     * @type {BrowserWindow}
     */
    searchBar: null,

    /**
     * 搜索结果展示面板
     * @type {BrowserWindow}
     */
    searchResulePanel: null,

    /**
     * 缓存
     * @type {{ loName: string, store: any }}
     */
    cache: null,

    load() {
        // execute when package loaded
        isInDelay = false;

        ipcMain.on(`${PACKAGE_NAME}:match-keyword`, this.onMatchKeywordEvent.bind(this));
        ipcMain.on(`${PACKAGE_NAME}:show-config`, this.onShowConfig.bind(this));
        ipcMain.on(`${PACKAGE_NAME}:close-search-bar`, this.onCloseSearchBarEvent.bind(this));
        ipcMain.on(`${PACKAGE_NAME}:log`, (event, ...keyword)=>{
            Editor.log(...keyword);
            event.reply(``);
        });

        ipcMain.on(`${PACKAGE_NAME}:get-show-config-data`, this.onGetShowConfigData.bind(this));
    },

    unload() {
        // execute when package unloaded
        ipcMain.removeAllListeners(`${PACKAGE_NAME}:match-keyword`);
        ipcMain.removeAllListeners(`${PACKAGE_NAME}:show-config`);
        ipcMain.removeAllListeners(`${PACKAGE_NAME}:close`);
        ipcMain.removeAllListeners(`${PACKAGE_NAME}:log`);

        ipcMain.removeAllListeners(`${PACKAGE_NAME}:get-show-config-data`);
    },

    // register your ipc messages here
    messages: {
        'asset-db:asset-changed'(event, changeInfo) {
            // 这里监听不到编译后js文件的变化，暂时先延时10s后再加载
            // let list = ["ConfigParser.ts", "config.bin", "LO.ts"];
            // let url = Editor.assetdb.uuidToUrl(changeInfo.uuid);
            // for (let fileName of list) {
            //     if (url.endsWith(fileName)) {
            //         Editor.log("文件变动，延迟10s后重新加载配置:", url);
            //         if (!isInDelay) {
            //             isInDelay = true;
            //             setTimeout(() => {
            //                 this.reloadConfig();
            //             }, 10000);
            //         }
            //     }
            // }
        },
        'reload'() {
            this.reloadConfig();
        },
        'load-succ'() {
            isInDelay = false;
            Editor.Ipc.sendToPanel(PACKAGE_NAME, `${PACKAGE_NAME}:refresh`);
            this.getLoKeys();
        },
        'open-search-bar'() {
            this.checkLoad();
            this.openSearchBar();
        }
    },

    onCloseSearchBarEvent() {
        this.closeSearchBar();
    },

    reloadConfig() {
        Editor.Scene.callSceneScript(PACKAGE_NAME, 'load-configs');
    },

    getLoKeys() {
        Editor.Scene.callSceneScript('config', 'get-config-keys', (err, keys) => {
            if (!err) {
                loKeys = JSON.parse(keys);
            } else {
                Editor.log(err);
            }
        });
    },

    checkLoad() {
        Editor.Scene.callSceneScript('config', 'get-config-loaded', (err, loaded) => {
            if (!err) {
                let isLoaded = JSON.parse(loaded);
                if (!isLoaded) {
                    this.reloadConfig();
                } else {
                    this.getLoKeys();
                }
            } else {
                Editor.log(err);
            }
        });
    },

    openSearchBar() {
        // 已打开则关闭
        if (this.searchBar) {
            this.closeSearchBar();
            return;
        }
        // 创建窗口
        const winSize = [500, 600],
        winPos = this.getPosition(winSize),
        win = this.searchBar = new BrowserWindow({
            width: winSize[0],
            height: winSize[1],
            x: winPos[0],
            y: winPos[1],
            frame: false,
            resizable: false,
            skipTaskbar: true,
            alwaysOnTop: true,
            transparent: true,
            opacity: 0.95,
            backgroundColor: '#00000000',
            hasShadow: false,
            show: false,
            webPreferences: {
                nodeIntegration: true
            },
        });
        // 加载页面（并传递当前语言）
        const lang = Editor.lang;
        win.loadURL(`file://${__dirname}/panel/search/index.html?lang=${lang}`);
        // 调试用的 devtools（detach 模式需要将失焦自动隐藏关掉）
        // win.webContents.openDevTools({ mode: 'detach' });
        // 监听按键（ESC 关闭）
        win.webContents.on('before-input-event', (event, input) => {
            if (input.key === 'Escape') {
                this.closeSearchBar();
            }
        });
        // 就绪后展示（避免闪烁）
        win.on('ready-to-show', () => win.show());
        win.on('show', () => Editor.log("表名搜索窗口打开完毕"));
        // 失焦后（自动关闭）
        win.on('blur', () => this.closeSearchBar());
        // 关闭后（移除引用）
        win.on('closed', () => (this.searchBar = null));
    },

    closeSearchBar() {
        if (!this.searchBar) {
            return;
        }
        // 先隐藏
        // 在 2.4.5 版本中，扩展如果安装在局部，关闭搜索栏会引发编辑器闪退
        // 原因未知，修改为先隐藏再关闭就没问题了（离谱）
        this.searchBar.hide();
        // 关闭
        this.searchBar.close();
    },

    getPosition(size) {
        // 根据编辑器窗口的位置和尺寸来计算
        const editorWin = BrowserWindow.getFocusedWindow(),
        editorSize = editorWin.getSize(),
        editorPos = editorWin.getPosition(),
        // 需要注意一个问题：窗口的位置值必须是整数，否则修改不会生效
        // 毕竟像素应该是显示器上的最低单位了，合理
        x = Math.floor(editorPos[0] + (editorSize[0] / 2) - (size[0] / 2)),
        y = Math.floor(editorPos[1] + 200);
        return [x, y];
    },

    onMatchKeywordEvent(event, keyword) {
        let results = [];
        if (loKeys.length) {
            // 正则匹配（每个关键字之间可以有任意个字符，且不区分大小写）
            const pattern = keyword.split('').join('.*'),
            regExp = new RegExp(pattern, 'i');
            // 下面这行正则插入很炫酷，但是性能不好，耗时接近 split + join 的 10 倍
            // const pattern = keyword.replace(/(?<=.)(.)/g, '.*$1');
            for (let i = 0; i < loKeys.length; i++) {
                const name = loKeys[i];
                // 匹配
                if (regExp.test(name)) {
                    const similarity = name.match(regExp)[0].length;
                    results.push({ name, similarity });
                }
            }
            // 排序（similarity 越小，匹配的长度越短，匹配度越高）
            results.sort((a, b) => a.similarity - b.similarity);
        }

        event.reply(`${PACKAGE_NAME}:match-keyword-reply`, results);
    },

    onShowConfig(event, loName) {
        Editor.Scene.callSceneScript(PACKAGE_NAME, 'get-config', loName, (err, store) => {
            if (!err) {
                let allCfg = JSON.parse(store);
                this.openSearchResulePanel(loName, allCfg);
                event.reply(`${PACKAGE_NAME}:show-config-reply`);
            } else {
                Editor.log(err);
            }
        });
    },

    openSearchResulePanel(loName, store) {
        this.cache = { loName: loName, store: store };
        // 已打开则关闭
        if (this.searchResulePanel) {
            this.closeSearchResultPanel();
            return;
        }
        // 创建窗口
        const winSize = [1200, 640],
        win = this.searchResulePanel = new BrowserWindow({
            width: winSize[0],
            height: winSize[1],
            frame: false,
            resizable: true,
            skipTaskbar: true,
            alwaysOnTop: true,
            transparent: false,
            opacity: 0.95,
            backgroundColor: '#00000000',
            hasShadow: false,
            show: false,
            webPreferences: {
                nodeIntegration: true
            },
        });
        // 加载页面（并传递当前语言）
        const lang = Editor.lang;
        win.loadURL(`file://${__dirname}/panel/index.html?lang=${lang}`);
        // 调试用的 devtools（detach 模式需要将失焦自动隐藏关掉）
        // win.webContents.openDevTools({ mode: 'detach' });
        // 监听按键（ESC 关闭）
        win.webContents.on('before-input-event', (event, input) => {
            if (input.key === 'Escape') {
                this.closeSearchResultPanel();
            }
        });
        // 就绪后展示（避免闪烁）
        win.on('ready-to-show', () => {
            ipcMain.sendToPanel
            win.show();
        });
        win.on('show', () => Editor.log("数据表详情窗口打开完毕"));
        // 失焦后（自动关闭）
        win.on('blur', () => this.closeSearchResultPanel());
        // 关闭后（移除引用）
        win.on('closed', () => (this.searchResulePanel = null));
    },

    closeSearchResultPanel() {
        if (!this.searchResulePanel) {
            return;
        }
        // 先隐藏
        // 在 2.4.5 版本中，扩展如果安装在局部，关闭搜索栏会引发编辑器闪退
        // 原因未知，修改为先隐藏再关闭就没问题了（离谱）
        this.searchResulePanel.hide();
        // 关闭
        this.searchResulePanel.close();
        // 清除缓存
        this.cache = null;
    },

    onGetShowConfigData(event) {
        event.reply(`${PACKAGE_NAME}:get-show-config-data-reply`, this.cache.loName, this.cache.store);
    },
};