import { AgentConfig } from "../../../AgentConfig";
import { Listener } from "../../../extension/eventListener/Listener";
import { LogMgr } from "../../../extension/log/LogMgr";
import { ReportType } from "../../utils/enum/ReportTypeEnum";
import { SDKMgr } from "../../utils/SDKMgr";
// import { HotUpdateErrorMsg } from "./HotUpdateErrorMsg";
import { HotUpdateEventType } from "./HotUpdateEventType";

const jsb = window.jsb;

// const HotUpdateErrorMsg = {
// 	// 为找到本地应用包内的 manifest文件
// 	[jsb.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST]: "为找到本地应用包内的manifest文件",
// 	// 下载远程服务器上的 manifest文件 失败
// 	[jsb.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST]: "下载远程manifest失败",
// 	// 解析远程服务器上的 manifest文件 失败
// 	[jsb.EventAssetsManager.ERROR_PARSE_MANIFEST]: "解析远程manifest失败",
// 	// 找到新版本
// 	[jsb.EventAssetsManager.NEW_VERSION_FOUND]: "发现新版本",
// 	// 已经是最新版本
// 	[jsb.EventAssetsManager.ALREADY_UP_TO_DATE]: "已经是最新版本",
// 	// 某个资源更新进度刷新
// 	[jsb.EventAssetsManager.UPDATE_PROGRESSION]: "资源更新",
// 	// 某个资源下载成功
// 	[jsb.EventAssetsManager.ASSET_UPDATED]: "资源下载成功",
// 	// 某个资源下载失败
// 	[jsb.EventAssetsManager.ERROR_UPDATING]: "资源下载失败",
// 	// 更新成功（资源更新成功，同时远程 manifest 替换本地 manifest）
// 	[jsb.EventAssetsManager.UPDATE_FINISHED]: "更新成功",
// 	// 更新失败（下载失败、解压失败、校验失败。。。。）
// 	[jsb.EventAssetsManager.UPDATE_FAILED]: "更新失败",
// 	// 某个资源解压失败
// 	[jsb.EventAssetsManager.ERROR_DECOMPRESS]: "资源解压失败",
// };

export class HotUpdateMgr extends Listener<HotUpdateEventType, HotUpdateMgr> {
	// 最大重试次数
	private static MAX_RETRY_NUM: number = 3;

	private static _ins: HotUpdateMgr;

	public static get Ins() {
		// 只有原生平台需要热更
		if (null == this._ins && jsb) {
			this._ins = new HotUpdateMgr();
			this._ins._init();
		}
		return this._ins;
	}

	// 热更新资源管理器
	private _am: jsb.AssetsManager = null!;
	// 热更资源写入目录
	private _storagePath = "";
	// md5校验相关
	private _crypto: any = undefined;
	private _nodeJsBufferTool: any = undefined;
	// 是否检测过更新了
	private _isCheckedUpdate: boolean = false;
	// 热更目录缓存project.manifest文件地址
	private _hotDirProjectManifestPath: string = "";
	// 包内 project.manifest 文件目录
	private localProjectManifestPath: string = `src/project.manifest`;
	//是否在更新或检查更新中
	private _updating = false;
	// 当前代码版本
	private _curJsVer: string = "";
	// 当前重试次数
	private _cur_retry_num: number = 0;

	private _init() {
		this._storagePath = (jsb.fileUtils ? jsb.fileUtils.getWritablePath() : "/") + "hotUpdateDir";
		console.log("热更资源写入目录 : " + this._storagePath);
		this._hotDirProjectManifestPath = this._storagePath + "/project.manifest";

		this._isCheckedUpdate = false;
		this._cur_retry_num = 0;
		// 使用空manifest文件路径初始化，等服务端返回热更新资源地址
		this._am = new jsb.AssetsManager("", this._storagePath, this._versionCompare);
		// 设置文件核查函数，排除下载文件异常
		this._am.setVerifyCallback(this._fileVerify.bind(this));
		// 引入md5校验相关的库
		this._crypto = require("crypto");
		this._nodeJsBufferTool = require("buffer").Buffer;
		// 当前代码版本
		if (jsb.fileUtils.isFileExist(this._hotDirProjectManifestPath)) {
			let cacheManifest = jsb.fileUtils.getStringFromFile(this._hotDirProjectManifestPath);
			let cacheManifestObject = JSON.parse(cacheManifest);
			this._curJsVer = cacheManifestObject.version;
		} else {
			let localManifest = jsb.fileUtils.getStringFromFile(this.localProjectManifestPath);
			let localManifestObject = JSON.parse(localManifest);
			this._curJsVer = localManifestObject.version;
		}
	}

	/**
	 * 热更版本对比函数
	 * @param localVersion 本地版本字符串
	 * @param remoteVersion 远程版本字符串
	 * @returns 返回小于0即为需要热更
	 */
	private _versionCompare(localVersion: string, remoteVersion: string): number {
		console.log("自定义版本对比函数: 当前版本： " + localVersion + ", 远程版本： " + remoteVersion);
		if (localVersion != remoteVersion) {
			return -1;
		}

		return 0;
	}

	/**
	 * 文件核查函数，检查下载过程中是否有错误
	 * @param path
	 * @param asset
	 * @returns 返回true代表文件正确，返回false则需要重新下载该资源
	 */
	private _fileVerify(path: string, asset: any): boolean {
		if (asset.compressed) {
			return true;
		} else {
			console.log("对比文件路径：", path);
			console.log("asset.path路径：", asset.path);
			console.log("--------------------------------");
			// @ts-ignore
			let dataBinary = jsb.fileUtils.getDataFromFile(path);
			if (dataBinary) {
				let strData = this._nodeJsBufferTool.from(dataBinary);
				let fileMd5 = this._crypto.createHash("md5").update(strData).digest("hex");
				if (fileMd5 == asset.md5) {
					return true;
				} else {
					console.log("md5对比失败：", fileMd5, "，正确md5：", asset.md5);
					return false;
				}
			} else {
				console.log("getDataFromFile 读取文件失败");
				return true;
			}
		}
	}

	// cocos官方检测是否需要热更新流程
	// private checkUpdate(): void {
	// 	if (this._updating) {
	// 		return;
	// 	}

	// 	// 动态热更，从服务端拉取最新版本号以修改热更路径
	// 	this._loadCustomManifest("1.0.0");

	// 	if (!this._am.getLocalManifest() || !this._am.getLocalManifest().isLoaded()) {
	// 		this._updateInfo.string = "加载动态热更manifest文件失败";
	// 		return;
	// 	}

	// 	console.log("动态热更地址：", this._am.getLocalManifest().getManifestFileUrl());

	// 	this._am.setEventCallback(this.checkCb.bind(this));

	// 	this._am.checkUpdate();
	// 	this._updating = true;

	// 	this._updateInfo.string = "检查更新中，请稍候...";
	// }

	// private checkCb(event: jsb.EventAssetsManager): void {
	// 	console.log("Code: " + event.getEventCode());
	// 	this._updating = false;
	// 	switch (event.getEventCode()) {
	// 		case jsb.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST:
	// 			this._updateInfo.string = "没有找到本地manifest文件";
	// 			break;
	// 		case jsb.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST:
	// 		case jsb.EventAssetsManager.ERROR_PARSE_MANIFEST:
	// 			this._updateInfo.string = "下载远程manifest version文件失败";
	// 			break;
	// 		case jsb.EventAssetsManager.ALREADY_UP_TO_DATE:
	// 			this._updateInfo.string = "已经是最新版本";
	// 			break;
	// 		case jsb.EventAssetsManager.NEW_VERSION_FOUND:
	// 			this._updateInfo.string = "发现新版本 (" + Math.ceil(this._am.getTotalBytes() / 1024 / 1024) + "M)";
	// 			// this._updateBtn.node.active = true;
	// 			break;
	// 		default:
	// 			return;
	// 	}

	// 	this._am.setEventCallback(null!);
	// }

	public checkUpdate(JSVer: string) {
		if (!JSVer) {
			this.logError("版本号不能为空");
			return;
		}

		if (this._isCheckedUpdate) {
			console.log("已经检测过热更");
			return;
		}

		SDKMgr.Ins.nodeRecord(ReportType.HotStart)

		this._isCheckedUpdate = true;

		// 检测是否需要更新
		let localVersion: string = this._curJsVer;
		let remoteVersion: string = JSVer;
		if (this._versionCompare(localVersion, remoteVersion) < 0) {
			return true;
		} else {
			console.log("已经是最新版本");
			SDKMgr.Ins.nodeRecord(ReportType.HotEnd)
			return false;
		}
	}

	public startUpdate(JSVer: string): void {
		if (this._updating) {
			LogMgr.logError("正在更新中。。。");
			return;
		}
		this._updating = true;

		// 加载本地manifest文件
		if (this._am.getState() === jsb.AssetsManager.State.UNINITED) {
			let remoteVersion: string = JSVer;
			let customManifestStr = this._getDynamicManifest(remoteVersion);
			let manifest = new jsb.Manifest(customManifestStr, this._storagePath);
			this._am.loadLocalManifest(manifest, this._storagePath);
			console.log("动态热更地址：", this._am.getLocalManifest().getManifestFileUrl());
		}
		// 开始更新
		this._am.setEventCallback(this.updateCb.bind(this));
		this._am.update();
	}

	/**获取动态热更文件字符串 */
	private _getDynamicManifest(version: string): string {
		// manifest文件目录。热更目录中有，则使用热更目录中的，没有则使用包内的。
		let localManifestPath: string;
		if (jsb.fileUtils.isFileExist(this._hotDirProjectManifestPath)) {
			// 热更目录
			localManifestPath = this._hotDirProjectManifestPath;
			console.log("存在缓存manifest文件：", localManifestPath);
		} else {
			// 包内
			localManifestPath = this.localProjectManifestPath;
			console.log("不存在缓存manifest文件，使用包内文件：", localManifestPath);

			if (AgentConfig.Ins.agent.isSmallPkg) {
				localManifestPath = localManifestPath.replace("project.manifest", "project_small.manifest");
				console.log("小包存在缓存manifest文件：", localManifestPath);
			}
		}

		let manifestObject = null;
		if (AgentConfig.Ins.agent.isSmallPkg) {
			// 修改 manifest内容。指定远程 manifest文件地址。
			let loadManifest = jsb.fileUtils.getStringFromFile(localManifestPath);
			manifestObject = JSON.parse(loadManifest);
			manifestObject.remoteManifestUrl = manifestObject.packageUrl + `project_small_${version}.manifest`;
			manifestObject.remoteVersionUrl = manifestObject.packageUrl + `version_small_${version}.manifest`;
		} else {
			// 修改 manifest内容。指定远程 manifest文件地址。
			let loadManifest = jsb.fileUtils.getStringFromFile(localManifestPath);
			manifestObject = JSON.parse(loadManifest);
			manifestObject.remoteManifestUrl = manifestObject.packageUrl + `project_${version}.manifest`;
			manifestObject.remoteVersionUrl = manifestObject.packageUrl + `version_${version}.manifest`;
		}

		let afterString = JSON.stringify(manifestObject);
		///////////不将 manifest文件 写入热更目录的话，在第一次热更之后，本地与远程版本号总是相同而导致无法正常热更////////////
		if (!jsb.fileUtils.isDirectoryExist(this._storagePath)) {
			jsb.fileUtils.createDirectory(this._storagePath);
		}
		let isWritten = jsb.fileUtils.writeStringToFile(afterString, this._hotDirProjectManifestPath);
		console.log("storagePath:", this._storagePath, "，写入文件：", isWritten);
		/////////////////////////////////////////////////////////////////////////////////////////////////////////
		return afterString;
	}

	/**
	 * 更新过程中的回调
	 * @param event
	 */
	private updateCb(event: jsb.EventAssetsManager): void {
		let needRestart = false;
		let failed = false;
		switch (event.getEventCode()) {
			case jsb.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST: {
				// let tipMsg = HotUpdateErrorMsg[jsb.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST];
				let tipMsg = i18n("为找到本地应用包内的manifest文件");
				this.dispatchEvent(HotUpdateEventType.HotUpdateFail, tipMsg);
				failed = true;
				console.log(tipMsg, event.getMessage());
				break;
			}
			case jsb.EventAssetsManager.UPDATE_PROGRESSION: {
				// this._updateProgressBar.progress = event.getPercent();
				// this._percentText.string = event.getDownloadedBytes() + " / " + event.getTotalBytes();
				// let msg = event.getMessage();
				// if (msg) {
				// 	this._updateInfo.string = "更新文件: " + msg;
				// }

				// let tipMsg = HotUpdateErrorMsg[jsb.EventAssetsManager.UPDATE_PROGRESSION];
				let tipMsg = i18n("资源更新");
				let downloadByte = Math.floor((event.getDownloadedBytes() / (1024 * 1024)) * 100) / 100;
				let totalByte = Math.floor((event.getTotalBytes() / (1024 * 1024)) * 100) / 100;
				console.log(tipMsg, event.getMessage(), event.getDownloadedBytes(), event.getTotalBytes(), `${downloadByte}/${totalByte}M`);
				this.dispatchEvent(HotUpdateEventType.UpdateProgression, event.getPercent(), `${downloadByte}/${totalByte}M`);
				break;
			}
			case jsb.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST:
			case jsb.EventAssetsManager.ERROR_PARSE_MANIFEST: {
				// let tipMsg = HotUpdateErrorMsg[jsb.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST];
				// tipMsg += "或" + HotUpdateErrorMsg[jsb.EventAssetsManager.ERROR_PARSE_MANIFEST];
				let tipMsg = i18n("下载远程manifest失败");
				tipMsg += i18n("或解析远程manifest失败");
				this.dispatchEvent(HotUpdateEventType.HotUpdateFail, tipMsg);
				failed = true;
				console.log(tipMsg, event.getMessage());
				break;
			}
			case jsb.EventAssetsManager.ALREADY_UP_TO_DATE: {
				// let tipMsg = HotUpdateErrorMsg[jsb.EventAssetsManager.ALREADY_UP_TO_DATE];
				let tipMsg = i18n("已经是最新版本");
				this.dispatchEvent(HotUpdateEventType.HotUpdateSuccess, tipMsg + i18n("，请重新启动游戏"));
				console.log(tipMsg, event.getMessage());
				SDKMgr.Ins.nodeRecord(ReportType.HotEnd)
				break;
			}
			case jsb.EventAssetsManager.UPDATE_FINISHED: {
				needRestart = true;
				// let tipMsg = HotUpdateErrorMsg[jsb.EventAssetsManager.UPDATE_FINISHED];
				let tipMsg = i18n("更新成功");
				this.dispatchEvent(HotUpdateEventType.HotUpdateSuccess, tipMsg);
				this._cur_retry_num = 0;
				console.log(tipMsg, event.getMessage());
				SDKMgr.Ins.nodeRecord(ReportType.HotEnd)
				break;
			}
			case jsb.EventAssetsManager.UPDATE_FAILED: {
				// let tipMsg = HotUpdateErrorMsg[jsb.EventAssetsManager.UPDATE_FAILED];
				let tipMsg = i18n("更新失败");
				console.log(tipMsg, event.getMessage());
				this._retry();
				this.dispatchEvent(HotUpdateEventType.HotUpdateFail, tipMsg + i18n("，正常重新尝试更新中..."));
				break;
			}
			case jsb.EventAssetsManager.ERROR_UPDATING: {
				// let tipMsg = HotUpdateErrorMsg[jsb.EventAssetsManager.ERROR_UPDATING];
				let tipMsg = i18n("资源下载失败");
				console.log(tipMsg, event.getAssetId() + ", " + event.getMessage());
				break;
			}
			case jsb.EventAssetsManager.ERROR_DECOMPRESS: {
				// let tipMsg = HotUpdateErrorMsg[jsb.EventAssetsManager.ERROR_DECOMPRESS];
				let tipMsg = i18n("资源解压失败");
				console.log(tipMsg, event.getMessage());
				break;
			}
			default:
				break;
		}

		if (failed) {
			this._am.setEventCallback(null!);
			this._updating = false;
		}

		if (needRestart) {
			this._am.setEventCallback(null!);
			// Prepend the manifest's search path
			let searchPaths = jsb.fileUtils.getSearchPaths();
			let newPaths = this._am.getLocalManifest().getSearchPaths();
			console.log(JSON.stringify(newPaths));
			Array.prototype.unshift.apply(searchPaths, newPaths);
			// This value will be retrieved and appended to the default search path during game startup,
			// please refer to samples/js-tests/main.js for detailed usage.
			// !!! Re-add the search paths in main.js is very important, otherwise, new scripts won't take effect.
			localStorage.setItem("HotUpdateSearchPaths", JSON.stringify(searchPaths));
			jsb.fileUtils.setSearchPaths(searchPaths);

			// restart game.
			setTimeout(() => {
				this.dispatchEvent(HotUpdateEventType.HotUpdateSuccess, i18n("重新启动游戏中..."));
				cc.game.restart();
			}, 1000);
		}
	}

	/**重试热更 */
	public _retry(): void {
		// this._updating = false;
		if (this._cur_retry_num >= HotUpdateMgr.MAX_RETRY_NUM) {
			this.dispatchEvent(HotUpdateEventType.HotUpdateFail, i18n("更新失败"));
			this._cur_retry_num = 0;
			return;
		}
		this._cur_retry_num++;
		let tipMsg = i18n("正在尝试重新下载失败的资源，请稍候. . .");
		this.dispatchEvent(HotUpdateEventType.HotUpdateFail, tipMsg);
		this._am.downloadFailedAssets();
	}

	// 获取当前代码版本
	public get curJsVer(): string {
		return this._curJsVer;
	}
}
