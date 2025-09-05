using UnityEngine;
using System.Collections;
using UnityEngine.EventSystems;

public class UIEventListener : MonoBehaviour, IPointerClickHandler, IPointerDownHandler, IPointerEnterHandler, IPointerExitHandler, IPointerUpHandler
{
    public delegate void VoidDelegate(PointerEventData eventData);
    public VoidDelegate onClick;
    public VoidDelegate onRightClick;
    public VoidDelegate onDown;
    public VoidDelegate onRightDown;
    public VoidDelegate onEnter;
    public VoidDelegate onExit;
    public VoidDelegate onUp;
    public VoidDelegate onRightUp;
    //public VoidDelegate onSelect;
    //public VoidDelegate onUpdateSelect;
    public string Sound;


    public static UIEventListener Get(GameObject go, string sound = null)
    {
        UIEventListener listener = go.GetComponent<UIEventListener>();
        if (listener == null) listener = go.AddComponent<UIEventListener>();

        listener.Sound = sound;

        return listener;
    }

    public void OnPointerClick(PointerEventData eventData)
    {
        if (!eventData.dragging && !CameraMgr.Instance.IsLockUiClick())
        {
            switch (eventData.button)
            {
                case PointerEventData.InputButton.Left:
                    if (onClick != null)
                    {
                        onClick(eventData);
                    }

                    break;

                case PointerEventData.InputButton.Right:
                    if (onRightClick != null)
                        onRightClick(eventData);

                    break;
            }
        }
    }

    public void OnPointerDown(PointerEventData eventData)
    {
        if (!CameraMgr.Instance.IsLockUiClick())
        {
            switch (eventData.button)
            {
                case PointerEventData.InputButton.Left:
                    if (onDown != null)
                        onDown(eventData);


                    if (onClick != null && !string.IsNullOrEmpty(this.Sound))
                        AudioManager.Instance.PlaySound(this.Sound);

                    break;

                case PointerEventData.InputButton.Right:
                    if (onRightDown != null)
                        onRightDown(eventData);

                    break;
            }
        }
    }

    public void OnPointerEnter(PointerEventData eventData)
    {
        if (onEnter != null && !CameraMgr.Instance.IsLockUiClick()) onEnter(eventData);
    }

    public void OnPointerExit(PointerEventData eventData)
    {
        if (onExit != null && !CameraMgr.Instance.IsLockUiClick()) onExit(eventData);
    }

    public void OnPointerUp(PointerEventData eventData)
    {
        if (!CameraMgr.Instance.IsLockUiClick())
        {
            switch (eventData.button)
            {
                case PointerEventData.InputButton.Left:
                    if (onUp != null)
                        onUp(eventData);

                    break;

                case PointerEventData.InputButton.Right:
                    if (onRightUp != null)
                        onRightUp(eventData);

                    break;
            }
        }
    }

    //public void OnSelect(BaseEventData eventData)
    //{
    //    if (onSelect != null) onSelect(eventData);
    //}

    //public void OnUpdateSelected(BaseEventData eventData)
    //{
    //    if (onUpdateSelect != null) onUpdateSelect(eventData);
    //}

    public void SetEventNil()
    {
        onClick = null;
    }

    public void Coroutine(IEnumerator routine)
    {
        StartCoroutine(routine);
    }
}
