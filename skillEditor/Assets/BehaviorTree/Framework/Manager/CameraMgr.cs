using System.Collections.Generic;
using UnityEngine;

public class CameraMgr : SingletonEventListener<CameraEventType, CameraMgr> ,IForceLateUpdate, IDrawGizmos
{
    //摄像机对象
    private Camera m_IsoCamera;
    //最小缩放范围
    private float m_MinZoom = 1f;
    //最大缩放范围
    private float m_MaxZoom = 6;
    //默认的缩放速度
    private float m_DefaultSpeed = 6;
    //移动速度
    private float m_MoveSpeed = 6;
    //缩放速度
    private float m_ZoomSpeed = 6;
    //摄像机范围
    private Rect m_ViewRect = new Rect(0f, 0f, 1280f, 800f);
    //限制范围
    private Rect m_LimitRect = new Rect();
    //屏幕宽高比
    private float m_ResolutionRate;
    //变化到的缩放目标
    private float m_ToZoom;
    //需要恢复的缩放比例
    private float m_RecoverZoom;
    //变化到的移动目标
    private Vector3 m_ToPosition;
    //跟随的对象
    private GameObject m_FollowTarget;
    //跟随目标的偏移
    private Vector2 m_FollowTargetOffset;
    //是否锁定
    private bool m_IsLock;
    //关联锁定摄像机的响应对象库
    private List<ICameraLockHandler> m_LockHandlers = new List<ICameraLockHandler>();
    //触摸开始的位置
    private Vector2 m_TouchStartPosition;
    //触摸开始的摄像机位置
    private Vector3 m_TouchStartCameraPosition;
    //是否鼠标移动
    private bool m_IsMouseMove;
    //是否正在动画中
    private bool m_IsTransition;
    //开始多手势缩放的距离
    private float m_StartPinchDistance;
    //触摸开始的缩放
    private float m_TouchStartZoom;



    /// <summary>
    /// 摄像机是否正在运动状态
    /// </summary>
    public bool IsTransition
    {
        get { return this.m_IsTransition; }
        set { this.m_IsTransition = value; }
    }

    /// <summary>
    /// 初始化摄像机控制数据
    /// </summary>
    /// <param Name="camera"></param>
    /// <param Name="minZoom"></param>
    /// <param Name="maxZoom"></param>
    /// <param Name="TimeScale"></param>
    public void Init(Camera camera, float minZoom, float maxZoom, float speed)
    {
        this.m_IsoCamera = camera;
        this.m_MinZoom = minZoom;
        this.m_MaxZoom = maxZoom;
        this.m_DefaultSpeed = speed;

        this.m_ToZoom = this.m_IsoCamera.orthographicSize;
        this.m_ToPosition = this.m_IsoCamera.transform.position;
        this.m_ResolutionRate = (float)this.m_IsoCamera.pixelWidth / this.m_IsoCamera.pixelHeight;

        InputMgr.Instance.Init();

        UpdateManager.Instance.AddHandler(this);
    }

    /// <summary>
    /// 添加锁定响应器
    /// </summary>
    /// <param Name="handler"></param>
    public void AddLockHandler(ICameraLockHandler handler)
    {
        if (this.m_LockHandlers.IndexOf(handler) < 0)
        {
            this.m_LockHandlers.Add(handler);
        }
    }

    /// <summary>
    /// 移除锁定响应器
    /// </summary>
    /// <param Name="handler"></param>
    public void RemoveLockHandler(ICameraLockHandler handler)
    {
        if (this.m_LockHandlers.IndexOf(handler) >= 0)
        {
            this.m_LockHandlers.Remove(handler);
        }
    }

    /// <summary>
    /// 检查是否有响应器锁定了摄像机
    /// </summary>
    /// <returns></returns>
    public bool IsLockCamera()
    {
        if (this.m_LockHandlers.Count > 0)
        {
            int len = this.m_LockHandlers.Count;
            for (int i = 0; i < len; i++)
            {
                if (this.m_LockHandlers[i].IsLockCamera)
                    return true;
            }
        }

        return false;
    }

    /// <summary>
    /// 检查是否有响应器锁定了场景点击操作
    /// </summary>
    /// <returns></returns>
    public bool IsLockSceneClick()
    {
        if (this.m_LockHandlers.Count > 0)
        {
            int len = this.m_LockHandlers.Count;
            for (int i = 0; i < len; i++)
            {
                if (this.m_LockHandlers[i].IsLockSceneClick)
                    return true;
            }
        }

        return false;
    }

    /// <summary>
    /// 检查是否有响应器锁定了UI点击操作
    /// </summary>
    /// <returns></returns>
    public bool IsLockUiClick()
    {
        if (this.m_LockHandlers.Count > 0)
        {
            int len = this.m_LockHandlers.Count;
            for (int i = 0; i < len; i++)
            {
                if (this.m_LockHandlers[i].IsLockUiClick)
                    return true;
            }
        }

        return false;
    }

    /// <summary>
    /// 更新视野范围
    /// </summary>
    /// <param Name="rect"></param>
    public void UpdateViewRect(Rect rect)
    {
        this.m_ViewRect = rect;
    }

    public void OnDrawGizmos()
    {
        Gizmos.color = Color.blue;
        Gizmos.DrawLine(new Vector3(this.m_ViewRect.xMin, this.m_ViewRect.yMin), new Vector3(this.m_ViewRect.xMin, this.m_ViewRect.yMax));
        Gizmos.DrawLine(new Vector3(this.m_ViewRect.xMin, this.m_ViewRect.yMax), new Vector3(this.m_ViewRect.xMax, this.m_ViewRect.yMax));
        Gizmos.DrawLine(new Vector3(this.m_ViewRect.xMax, this.m_ViewRect.yMax), new Vector3(this.m_ViewRect.xMax, this.m_ViewRect.yMin));
        Gizmos.DrawLine(new Vector3(this.m_ViewRect.xMax, this.m_ViewRect.yMin), new Vector3(this.m_ViewRect.xMin, this.m_ViewRect.yMin));
    }

    /// <summary>
    /// 摄像机对象
    /// </summary>
    public Camera Camera
    {
        get { return this.m_IsoCamera; }
    }

    /// <summary>
    /// 当前世界坐标
    /// </summary>
    public Vector3 Position
    {
        get { return this.m_IsoCamera.transform.position; }
    }

    /// <summary>
    /// 当前本地坐标
    /// </summary>
    public Vector3 LocalPosition2
    {
        get { return this.m_IsoCamera.transform.localPosition; }
    }

    /// <summary>
    /// 当前的缩放尺寸
    /// </summary>
    public float Zoom
    {
        get { return this.m_IsoCamera.orthographicSize; }
    }

    public void OnLateUpdate(float deltaTime)
    {
        if (Input.GetMouseButtonUp(0))
        {
            //LogMgr.Instance.LogWarning("set IsMouseMove false", Duration.frameCount);
            this.m_IsMouseMove = false;
        }

        InputMgr.Instance.OnUpdate(deltaTime);

        if (this.m_IsTransition)
        {
            if (this.m_FollowTarget != null)
            {
                this.m_ToPosition = new Vector3(this.m_FollowTarget.transform.position.x + this.m_FollowTargetOffset.x, this.m_FollowTarget.transform.position.y + this.m_FollowTargetOffset.y, this.Position.z);
            }

            float moveSpeed = deltaTime * this.m_MoveSpeed;
            float zoomSpeed = deltaTime * this.m_ZoomSpeed;
            bool isMoveDone = Vector3.Distance(this.Position, this.m_ToPosition) > 0.01f ? false : true;
            //bool isMoveDone = this.Position.Equals(this.m_ToPosition);
            if (!isMoveDone)
            {
                Vector3 nextPosition = Vector3.Lerp(this.Position, this.m_ToPosition, moveSpeed);
                //Vector3 nextPosition = Vector3.MoveTowards(this.Position, this.m_ToPosition, moveSpeed);
                //LogMgr.Instance.Log("NextPosition:", nextPosition, "  ToPosition:", this.m_ToPosition);
                this.m_IsoCamera.transform.position = nextPosition;
            }
            else
            {
                //this.m_IsoCamera.transform.position = this.m_ToPosition;
                //LogMgr.Instance.Log("MoveDone");
            }

            bool isZoomDone = Mathf.Abs(this.m_ToZoom - this.Zoom) > 0.01f ? false : true;
            //bool isZoomDone = this.Zoom.Equals(this.m_ToZoom);
            if (!isZoomDone)
            {
                
                float nextZoom = Mathf.Lerp(this.Zoom, this.m_ToZoom, zoomSpeed);
                //float nextZoom = Mathf.MoveTowards(this.Zoom, this.m_ToZoom, zoomSpeed);
                //LogMgr.Instance.Log("NextZoom:", nextZoom, "  ToZoom:", this.m_ToZoom);
                this.m_IsoCamera.orthographicSize = nextZoom;
            }
            else
            {
                //this.m_IsoCamera.orthographicSize = this.m_ToZoom;
                //LogMgr.Instance.Log("ZoomDone");
            }

            if (isMoveDone && isZoomDone)
            {
                //this.m_IsoCamera.orthographicSize = this.m_ToZoom;
                //this.m_IsoCamera.transform.position = this.m_ToPosition;

                if (this.m_FollowTarget == null)
                {
                    this.IsTransition = false;
                    this.m_IsLock = false;

                    this.DispatchEvent(CameraEventType.TransitionComplete);
                }
            }
        }

        if (this.m_IsLock)
            return;


        //这部分控制滚轮缩放
        float axis = Input.GetAxis("Mouse ScrollWheel");
        if (!axis.Equals(0) && this.m_IsoCamera.pixelRect.Contains(Input.mousePosition))
        {
            float zoom = axis * -2 + this.m_IsoCamera.orthographicSize;
            zoom = Mathf.Clamp(zoom, this.m_MinZoom, this.m_MaxZoom);
            this.SetZoom(zoom);
        }

        //这部分控制摄像机拖动
        float x = this.m_IsoCamera.transform.position.x;
        float y = this.m_IsoCamera.transform.position.y;
        if (Input.GetMouseButtonDown(0))
        {
            if (!this.m_IsMouseMove && !UIManager.Instance.IsRaycastUI())
            {
                this.m_TouchStartPosition = Input.mousePosition;
                this.m_TouchStartCameraPosition = this.m_IsoCamera.transform.position;
                //LogMgr.Instance.LogWarning("set IsMouseMove true", Duration.frameCount);
                this.m_IsMouseMove = true;

                InputMgr.Instance.OnMouseLeftDown();
            }
        }

        int num = Input.touchCount;
        if (num > 0 && this.m_IsMouseMove)
        {
            if (num == 1)
            {
                Touch touch = Input.GetTouch(0);
                if (touch.phase == TouchPhase.Began)
                {
                    this.m_TouchStartPosition = touch.position;
                    this.m_TouchStartCameraPosition = this.m_IsoCamera.transform.position;
                }
                else if (touch.phase == TouchPhase.Moved)
                {
                    StopFollow();

                    if (!InputMgr.Instance.OnMouseLeftKeepDown())
                    {
                        Ray ray = this.m_IsoCamera.ScreenPointToRay(this.m_TouchStartPosition);
                        Vector3 vector = this.m_IsoCamera.ScreenPointToRay(touch.position).origin - ray.origin;
                        float num2 = vector.x * -1f;
                        float num3 = vector.y * -1f;
                        x = this.m_TouchStartCameraPosition.x + num2;
                        y = this.m_TouchStartCameraPosition.y + num3;
                        this.SetPosition(x, y);
                    }
                }
            }
            else if (num == 2)
            {
                Touch touch2 = Input.GetTouch(0);
                Touch touch3 = Input.GetTouch(1);
                if (touch2.phase == TouchPhase.Ended || touch2.phase == TouchPhase.Canceled)
                {
                    this.m_TouchStartPosition = touch3.position;
                    this.m_TouchStartCameraPosition = this.m_IsoCamera.transform.position;
                    return;
                }
                if (touch3.phase == TouchPhase.Ended || touch3.phase == TouchPhase.Canceled)
                {
                    this.m_TouchStartPosition = touch2.position;
                    this.m_TouchStartCameraPosition = this.m_IsoCamera.transform.position;
                    return;
                }
                if (touch3.phase == TouchPhase.Began)
                {
                    this.m_StartPinchDistance = (touch2.position - touch3.position).magnitude;
                    this.m_TouchStartZoom = this.m_IsoCamera.orthographicSize;
                }
                float magnitude = (touch2.position - touch3.position).magnitude;
                float num4 = this.m_StartPinchDistance / magnitude;
                num4 *= num4;
                num4 = (num4 - 1f) * 0.5f + 1f;
                float zoom2 = Mathf.Clamp(this.m_TouchStartZoom * num4, this.m_MinZoom, this.m_MaxZoom);
                this.SetZoom(zoom2);
                this.SetPosition(this.m_IsoCamera.transform.position.x, this.m_IsoCamera.transform.position.y, false);
            }
        }
        else if (Input.GetMouseButton(0) && this.m_IsMouseMove)
        {
            StopFollow();

            if (!InputMgr.Instance.OnMouseLeftKeepDown())
            {
                Ray ray2 = this.m_IsoCamera.ScreenPointToRay(this.m_TouchStartPosition);
                Vector3 vector2 = this.m_IsoCamera.ScreenPointToRay(Input.mousePosition).origin - ray2.origin;
                float offsetX = vector2.x * -1f;
                float offsetY = vector2.y * -1f;
                x = this.m_TouchStartCameraPosition.x + offsetX;
                y = this.m_TouchStartCameraPosition.y + offsetY;
                this.SetPosition(x, y);
            }
        }

        if (!this.m_IsMouseMove)
        {
            if (Input.GetMouseButtonUp(0))
            {
                InputMgr.Instance.OnMouseLeftUpAnyWhere();

                if (Vector3.Distance(Input.mousePosition, this.m_TouchStartPosition) < 5f)
                    InputMgr.Instance.OnMouseLeftUp();
            }

            if (Input.GetMouseButtonUp(1))
            {
                InputMgr.Instance.OnMouseRightUp();
            }
        }
    }

    public void Destroy()
    {
        this.m_IsoCamera = null;
        UpdateManager.Instance.RemoveHandler(this);
    }

    /// <summary>
    /// 动画结束
    /// </summary>
    private void TransitionComplete()
    {
        if (this.m_IsoCamera != null)
        {
            this.m_IsoCamera.orthographicSize = this.m_ToZoom;
            this.m_IsoCamera.transform.position = this.m_ToPosition;
            return;
        }

        this.IsTransition = false;
        this.m_IsLock = false;
    }

    /// <summary>
    /// 设置跟随
    /// </summary>
    /// <param Name="go"></param>
    /// <param Name="Offset"></param>
    public void StartFollow(GameObject go, Vector2 offset)
    {
        if (go != null)
        {
            this.m_FollowTarget = go;
            this.m_FollowTargetOffset = offset;

            //this.m_IsLock = true;
            this.m_IsTransition = true;
            this.m_ToPosition = new Vector3(go.transform.position.x, go.transform.position.y, this.Position.z);

            this.m_ZoomSpeed = this.m_DefaultSpeed;
            this.m_MoveSpeed = this.m_DefaultSpeed;
            this.m_RecoverZoom = this.Zoom;
        }
    }

    /// <summary>
    /// 停止跟随
    /// </summary>
    public void StopFollow()
    {
        if (this.m_FollowTarget != null)
        {
            this.m_FollowTarget = null;
            TransitionComplete();
        }
    }

    /// <summary>
    /// 跟随的对象
    /// </summary>
    public GameObject FollowTarget
    {
        get { return this.m_FollowTarget; }
    }

    /// <summary>
    /// 动画缩放摄像机
    /// </summary>
    /// <param Name="zoom"></param>
    public void SetZoomTo(float zoom)
    {
        TransitionTo(zoom, this.m_ToPosition.x, this.m_ToPosition.y, this.m_DefaultSpeed);
    }

    /// <summary>
    /// 动画缩放摄像机
    /// </summary>
    /// <param Name="zoom"></param>
    /// <param Name="time"></param>
    public void SetZoomTo(float zoom, float time)
    {
        TransitionTo(zoom, this.m_ToPosition.x, this.m_ToPosition.y, time);
    }

    /// <summary>
    /// 动画设置摄像机位置
    /// </summary>
    /// <param Name="x"></param>
    /// <param Name="y"></param>
    public void SetPositionTo(float x, float y)
    {
        TransitionTo(this.Zoom, x, y, this.m_DefaultSpeed);
    }

    /// <summary>
    /// 动画设置摄像机位置
    /// </summary>
    /// <param Name="x"></param>
    /// <param Name="y"></param>
    /// <param Name="time"></param>
    public void SetPositionTo(float x, float y, float time)
    {
        TransitionTo(this.Zoom, this.Position.x, this.Position.y, time);
    }

    /// <summary>
    /// 直接设置摄像机缩放
    /// </summary>
    /// <param Name="zoom"></param>
    /// <param Name="isReset"></param>
    public void SetZoom(float zoom, bool isReset = true)
    {
        if (IsLockSceneClick())
            return;

        if (IsLockCamera())
            return;

        if (this.m_IsTransition && this.m_FollowTarget == null)
            return;

        if (isReset)
            this.m_ToZoom = zoom;

        this.m_IsoCamera.orthographicSize = zoom;

        float height = this.Zoom * 2;
        float width = height * this.m_ResolutionRate;

        float halfHeight = height * 0.5f;
        float halfWidth = width * 0.5f;

        this.m_LimitRect.xMin = this.m_ViewRect.xMin + halfWidth;
        this.m_LimitRect.xMax = this.m_ViewRect.xMax - halfWidth;
        this.m_LimitRect.yMin = this.m_ViewRect.yMin + halfHeight;
        this.m_LimitRect.yMax = this.m_ViewRect.yMax - halfHeight;

        Vector3 toPosition = this.Position;

        if (toPosition.x <= this.m_LimitRect.xMin)
            toPosition.x = this.m_LimitRect.xMin;

        if (toPosition.x >= this.m_LimitRect.xMax)
            toPosition.x = this.m_LimitRect.xMax;

        if (toPosition.y <= this.m_LimitRect.yMin)
            toPosition.y = this.m_LimitRect.yMin;

        if (toPosition.y >= this.m_LimitRect.yMax)
            toPosition.y = this.m_LimitRect.yMax;

        if (toPosition.x <= this.m_LimitRect.xMin && toPosition.x >= this.m_LimitRect.xMax)
            toPosition.x = this.m_LimitRect.center.x;

        if (toPosition.y <= this.m_LimitRect.yMin && toPosition.y >= this.m_LimitRect.yMax)
            toPosition.y = this.m_LimitRect.center.y;

        if (isReset)
            this.m_ToPosition = toPosition;

        this.m_IsoCamera.transform.localPosition = toPosition;
    }


    /// <summary>
    /// 直接设置摄像机位置
    /// </summary>
    /// <param Name="x"></param>
    /// <param Name="y"></param>
    /// <param Name="isReset"></param>
    public void SetPosition(float x, float y, bool isReset = true)
    {
        if (IsLockSceneClick())
            return;

        if (this.m_IsTransition)
            return;

        float height = this.Zoom * 2;
        float width = height * this.m_ResolutionRate;

        float halfHeight = height * 0.5f;
        float halfWidth = width * 0.5f;

        this.m_LimitRect.xMin = this.m_ViewRect.xMin + halfWidth;
        this.m_LimitRect.xMax = this.m_ViewRect.xMax - halfWidth;
        this.m_LimitRect.yMin = this.m_ViewRect.yMin + halfHeight;
        this.m_LimitRect.yMax = this.m_ViewRect.yMax - halfHeight;

        Vector3 toPosition = new Vector3(x, y, -100);

        if (toPosition.x <= this.m_LimitRect.xMin)
            toPosition.x = this.m_LimitRect.xMin;

        if (toPosition.x >= this.m_LimitRect.xMax)
            toPosition.x = this.m_LimitRect.xMax;

        if (toPosition.y <= this.m_LimitRect.yMin)
            toPosition.y = this.m_LimitRect.yMin;

        if (toPosition.y >= this.m_LimitRect.yMax)
            toPosition.y = this.m_LimitRect.yMax;

        if (toPosition.x <= this.m_LimitRect.xMin && toPosition.x >= this.m_LimitRect.xMax)
            toPosition.x = this.m_LimitRect.center.x;

        if (toPosition.y <= this.m_LimitRect.yMin && toPosition.y >= this.m_LimitRect.yMax)
            toPosition.y = this.m_LimitRect.center.y;

        if (isReset)
            this.m_ToPosition = toPosition;

        this.m_IsoCamera.transform.localPosition = toPosition;
    }

    /// <summary>
    /// 动画设置摄像机的缩放和位置
    /// </summary>
    /// <param Name="zoom"></param>
    /// <param Name="x"></param>
    /// <param Name="y"></param>
    public void TransitionTo(float zoom, float x, float y)
    {
        TransitionTo(zoom, x, y, this.m_DefaultSpeed);
    }

    /// <summary>
    /// 动画设置摄像机的缩放和位置
    /// </summary>
    /// <param Name="zoom"></param>
    /// <param Name="x"></param>
    /// <param Name="y"></param>
    /// <param Name="TimeScale"></param>
    public void TransitionTo(float zoom, float x, float y, float speed)
    {
        this.m_IsLock = true;
        this.m_IsTransition = true;
        this.m_ToZoom = Mathf.Clamp(zoom, this.m_MinZoom, this.m_MaxZoom);
        this.m_ToPosition = new Vector3(x, y, this.Position.z);


        this.m_ZoomSpeed = speed;
        this.m_MoveSpeed = speed;

        this.DispatchEvent(CameraEventType.TransitionStart);
        //LogMgr.Instance.LogWarning("缩放速度", this.m_ZoomSpeed);
        //LogMgr.Instance.LogWarning("移动速度", this.m_MoveSpeed);
    }

    /// <summary>
    /// 检查摄像机是否在指定位置，忽略Z轴
    /// </summary>
    /// <param Name="position"></param>
    /// <returns></returns>
    public bool IsPosition(Vector3 position)
    {
        position.z = this.Position.z;
        return Vector3.Distance(this.Position, position) <= 0.01f;
    }

    /// <summary>
    /// 检查摄像机是否在指定的释放值
    /// </summary>
    /// <param Name="zoom"></param>
    /// <returns></returns>
    public bool IsZoom(float zoom)
    {
        return Mathf.Abs(zoom - this.Zoom) <= 0.01f;
    }

    public float MinZoom
    {
        get { return this.m_MinZoom; }
    }

    public float MaxZoom
    {
        get { return this.m_MaxZoom; }
    }
}