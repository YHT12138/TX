export enum ChatModuleEventType {
	UpdateMessageList,
	UpdateChatList,
	NewMsg,
	RemovePrivateTalk,
	SendMessageRResponse, // 发送消息成功
	BroadcastPopComplete,
	// 播广播
	ShowBroadcastMsg,
	// 选中表情
	SelectEmoji,


	// 改变当前选中聊天类型
	CurChatTypeChanged,
}
