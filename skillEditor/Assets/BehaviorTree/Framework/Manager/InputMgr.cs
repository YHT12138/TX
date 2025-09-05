using System.Collections.Generic;

public class InputMgr : SingletonEventListener<InputEventType, InputMgr>
{ 
    private InputType m_Type = InputType.Common;

    private Dictionary<InputType, IInputHandler> m_HandlerStore = new Dictionary<InputType, IInputHandler>();

    private IInputHandler m_CurInputHandler;

    public void Init(InputType defaultType = InputType.Common)
    {
        ChangeModel(defaultType);
    }

    /// <summary>
    /// 添加响应
    /// </summary>
    /// <param Name="type"></param>
    /// <param Name="handler"></param>
    private void AddHandler(InputType type, IInputHandler handler)
    {
        if (!this.m_HandlerStore.ContainsKey(type))
            this.m_HandlerStore.Add(type, handler);
    }

    /// <summary>
    /// 帧更新
    /// </summary>
    /// <param Name="deltaTime"></param>
    public void OnUpdate(float deltaTime)
    {
        if (this.m_CurInputHandler != null)
            this.m_CurInputHandler.OnUpdate(deltaTime);
    }

    /// <summary>
    /// 鼠标左键放开
    /// </summary>
    public void OnMouseLeftUp()
    {
        if (UIManager.Instance.IsRaycastUI())
            return;

        if (this.m_CurInputHandler != null)
            this.m_CurInputHandler.OnMouseLeftUp();
    }

    /// <summary>
    /// 鼠标左键在任意位置放开
    /// </summary>
    public void OnMouseLeftUpAnyWhere()
    {
        if (this.m_CurInputHandler != null)
            this.m_CurInputHandler.OnMouseLeftUpAnyWhere();
    }

    /// <summary>
    /// 鼠标左键按下
    /// </summary>
    public void OnMouseLeftDown()
    {
        if (UIManager.Instance.IsRaycastUI())
            return;

        if (this.m_CurInputHandler != null)
            this.m_CurInputHandler.OnMouseLeftDown();
    }

    /// <summary>
    /// 鼠标左键持续按下
    /// </summary>
    public bool OnMouseLeftKeepDown()
    {
        if (UIManager.Instance.IsRaycastUI())
            return true;

        if (this.m_CurInputHandler != null)
            return this.m_CurInputHandler.OnMouseLeftKeepDown();

        return false;
    }

    /// <summary>
    /// 鼠标右键放开
    /// </summary>
    public void OnMouseRightUp()
    {
        if (this.m_CurInputHandler != null)
            this.m_CurInputHandler.OnMouseRightUpAnyWhere();

        if (UIManager.Instance.IsRaycastUI())
            return;

        if (this.m_CurInputHandler != null)
            this.m_CurInputHandler.OnMouseRightUp();
    }

    /// <summary>
    /// 鼠标右键按下
    /// </summary>
    public void OnMouseRightDown()
    {
        if (UIManager.Instance.IsRaycastUI())
            return;

        if (this.m_CurInputHandler != null)
            this.m_CurInputHandler.OnMouseRightDown();
    }

    /// <summary>
    /// 鼠标右键持续按下
    /// </summary>
    public void OnMouseRightKeepDown()
    {
        if (UIManager.Instance.IsRaycastUI())
            return;

        if (this.m_CurInputHandler != null)
            this.m_CurInputHandler.OnMouseRightKeepDown();
    }


    /// <summary>
    /// 改变输入模式
    /// </summary>
    /// <param Name="type"></param>
    public void ChangeModel(InputType type)
    {
        this.m_Type = type;
        if (this.m_CurInputHandler != null)
        {
            this.m_CurInputHandler.ExitHandler();
            this.m_CurInputHandler = null;
        }

        if (this.m_HandlerStore.ContainsKey(type))
        {
            this.m_CurInputHandler = this.m_HandlerStore[type];
            this.m_CurInputHandler.StartHandler();
        }
        
        this.DispatchEvent(InputEventType.Update);
    }

    public void Exit()
    {
        if (this.m_CurInputHandler != null)
            this.m_CurInputHandler.ExitHandler();
    }

    public InputType Type
    {
        get { return this.m_Type;}
    }
}