import { AgentConfig } from "../../AgentConfig";
import { Listener } from "../../extension/eventListener/Listener";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { UIMgr } from "../manager/UIMgr";
import { PopMgr } from "../popMessage/PopMgr";
import { MsgUtils } from "../utils/MsgUtils";
import { SDKMgr } from "../utils/SDKMgr";
import { SceenRecordMgrEvents } from "./SceenRecordMgrEvents";
import { ScreenRecordSharePanel } from "./ScreenRecordSharePanel";

export class SceenRecordMgr extends Listener<SceenRecordMgrEvents, SceenRecordMgr>
{
    private static _Ins: SceenRecordMgr;

    /**
     * static Instance:SceenRecordMgr
     */
    public static get Ins(): SceenRecordMgr {
        if (this._Ins == null) {
            this._Ins = new SceenRecordMgr();
        }

        return this._Ins;
    }

    private _isRecording: boolean = false;

    private constructor() {
        super();
    }

    public get isRecording(): boolean {
        return this._isRecording;
    }

    public set isRecording(v: boolean) {
        this._isRecording = v;
    }

    public startRecord() {
        if (this.isRecording) {
            MsgUtils.Ins.addMidMsg(i18n("录制中"));
        } else {
            this.isRecording = true;
            this.dispatchEvent(SceenRecordMgrEvents.WaitStart, SceenRecordMgrEvents.WaitStart)

            //以下是sdk 录制开始
            SDKMgr.Ins.sdk.cmd({
                type: "GameRecorder",
                subType: "start"
            })
        }
    }

    public stopRecord() {
        //调用sdk录制结束
        if (AgentConfig.Ins.AGENT_CODE == "test") {
            //直接结束
            this.onSDKRecordFinishCallBack();
        } else {
            if (this.isRecording) {
                //sdk录制
                this.dispatchEvent(SceenRecordMgrEvents.WaitEnd, SceenRecordMgrEvents.WaitEnd)
                SDKMgr.Ins.sdk.cmd({
                    type: "GameRecorder",
                    subType: "stop"
                })
            }
        }
    }

    //sdk分享
    private askShared() {
        UIMgr.Ins.open(ScreenRecordSharePanel, UILayerType.Post)
    }

    public onSDKRecordStartCallBack() {
        this.dispatchEvent(SceenRecordMgrEvents.Start, SceenRecordMgrEvents.Start)
    }

    public onSDKRecordFinishCallBack() {
        if (this.isRecording) {
            this.isRecording = false;
            this.dispatchEvent(SceenRecordMgrEvents.End, SceenRecordMgrEvents.End)
            this.askShared()
        }
    }

    public onSDKRecordErrorCallBack() {
        if (this.isRecording) {
            this.isRecording = false;
            this.dispatchEvent(SceenRecordMgrEvents.Error, SceenRecordMgrEvents.Error)
            PopMgr.Ins.show(i18n`录屏出现错误`)
        }
    }
}