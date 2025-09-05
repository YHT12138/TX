const { ipcRenderer } = require('electron');

const PACKAGE_NAME = 'config';

ipcRenderer.send(`${PACKAGE_NAME}:get-show-config-data`);

ipcRenderer.once(`${PACKAGE_NAME}:get-show-config-data-reply`, (event, loName, store) => {
    console.log("主进程回复数据：", loName, store);
    // ipcRenderer.send(`${PACKAGE_NAME}:log`, "主进程回复数据：", loName, store);

    let colData = [];
    let cfgKeys = [];
    let tips = loName;
    if (store?._length || store?._valueList?._length) {
        // 这里要区分 List 和 Dictionary 的情况
        let firstData = store?._valueList ? store._valueList[0] : store[0];
        cfgKeys = Object.keys(firstData);
        for (let key of cfgKeys) {
            let name = key.slice(1);
            if (colData.length) {
                colData.push({ key: name, text: name, align: 'center' });
            } else {
                // 这里暂时把首个key认为是主键，固定在左侧显示
                colData.push({ key: name, text: name, align: 'center', fixed: 'left', width: '100px' });
            }
        }
    } else {
        tips += "(数据为空)";
        colData.push("test");
    }

    const app = new Vue({
        el: '#app',
        data: {
            // 表格渲染回调函数
            // query为gmOptions中配置的query
            callback: function(query) {
                console.log('callback => ', query);
            },
    
            message: tips,
    
            // 表格
            gridOption: {
                // 表格唯一标识
                gridManagerName: 'test-gm',
    
                // 高度
                height: '600px',
    
                // 首次是否加载
                firstLoading: true,
    
                // 列配置
                columnData: colData,
                // 使用分页
                supportAjaxPage: false,
                // 选择框
                supportCheckbox: false,
                // 是否支持自动序号
                supportAutoOrder: false,
                // 打印
                supportPrint: false,
                // 导出
                supportExport: false,
    
                // 数据来源，类型: string url || data || function return[promise || string url || data]
                ajaxData: (settings, params) => {
                    var responseData = {
                        "data":[],
                    }
                    if (cfgKeys.length && store) {
                        // 这里要区分 List 和 Dictionary 的情况
                        let valueList = store._valueList ? store._valueList : store;
                        for (let i = 0; i < valueList._length; i++) {
                            let cfg = valueList[i];
                            let temp = {};
                            for (let cfgKey of cfgKeys) {
                                let name = cfgKey.slice(1);
                                let info = cfg[cfgKey];
                                if (typeof info === "object") {
                                    temp[name] = JSON.stringify(info);
                                } else {
                                    temp[name] = info;
                                }
                            }
                            responseData.data.push(temp);
                        }
                    }
                    console.log("表格数据:", responseData.data);
                    return responseData;
                },
    
                // 请求失败后事件
                ajaxError: err => {
                    console.log(err);
                },
    
                // checkbox选择事件
                checkedAfter: rowList => {
                    this.selectedCheck(rowList);
                },

                // 右键菜单
                menuHandler: list => {
                    list.unshift({
                        content: '复制',
                        line: true,
                        onClick: (gridName, th) => {
                            console.log(gridName, th.innerText);
                            const input = document.createElement("input"); // 直接构建input
                            input.value = th.innerText; // 设置内容
                            document.body.appendChild(input); // 添加临时实例
                            input.select(); // 选择实例内容
                            document.execCommand("Copy"); // 执行复制
                            document.body.removeChild(input); // 删除临时实例
                        }
                    });
                    return list;
                },
    
                // ...更多配置请参考API
            }
        },
        methods: {
            // 解除绑定
            delRelation: function(row) {
                // ... 解除绑定操作
                console.log(row);
            },
        },
    
        /**
         * 生命周期：挂载后
         */
        mounted() {
            // 监听事件
            // ipcRenderer.on(`${PACKAGE_NAME}:get-show-config-data-reply`, this.onShowConfigData.bind(this));
        },
    
        /**
         * 生命周期：销毁前
         */
        beforeDestroy() {
            // 取消事件监听
            // ipcRenderer.removeAllListeners(`${PACKAGE_NAME}:get-show-config-data-reply`);
        },
    });
});